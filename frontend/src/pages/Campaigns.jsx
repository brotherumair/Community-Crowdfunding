import React, { useState, useEffect } from "react";
import { Button, Form, Card, Row, Col, Container } from "react-bootstrap";
import { motion } from "framer-motion";
import { Link, useSearchParams, useLocation } from "react-router-dom";

// Helper for status badge colors
const statusMap = {
  pending: "warning",
  approved: "success",
  rejected: "danger",
};

export default function Campaigns() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const highlightId = searchParams.get("highlight");

  // ---------------- STATE ----------------
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(searchParams.get("create") === "true");
  const [activeId, setActiveId] = useState(highlightId);

  // Form States
  const [title, setTitle] = useState("");
  const [goalAmount, setGoalAmount] = useState("");
  const [countryCode, setCountryCode] = useState("+92");
  const [whatsapp, setWhatsapp] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);
  const [errors, setErrors] = useState({});
  const [city, setCity] = useState("");
  const [province, setProvince] = useState("");

  // ---------------- FETCH CAMPAIGNS ----------------
  const fetchCampaigns = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/campaigns");
      const data = await res.json();

      if (res.ok) {
        const approvedCampaigns = data.filter(c => c.status === "approved");
        setCampaigns(approvedCampaigns);
      } else {
        console.error("Failed to fetch campaigns");
      }
    } catch (err) {
      console.error("Error fetching campaigns:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  // ---------------- SCROLL & HIGHLIGHT EFFECTS ----------------
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.search]);

  useEffect(() => {
    if (highlightId && campaigns.length > 0) {
      setActiveId(highlightId);
      setTimeout(() => {
        const el = document.getElementById(`campaign-${highlightId}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 500);
    }
  }, [highlightId, campaigns]);

  useEffect(() => {
    if (activeId) {
      const timer = setTimeout(() => setActiveId(null), 2000);
      return () => clearTimeout(timer);
    }
  }, [activeId]);

  // ---------------- HANDLERS ----------------
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const previews = files.map((file) => URL.createObjectURL(file));
    setImages((prev) => [...prev, ...files]);
    setPreviewImages((prev) => [...prev, ...previews]);
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
    setPreviewImages(previewImages.filter((_, i) => i !== index));
  };

  const handleWhatsappChange = (e) => {
    const digits = e.target.value.replace(/\D/g, "");
    let formatted = digits.slice(0, 10);
    if (formatted.length > 3) {
      formatted = formatted.slice(0, 3) + "-" + formatted.slice(3);
    }
    setWhatsapp(formatted);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!title) newErrors.title = "Title is required";
    if (!goalAmount) newErrors.goalAmount = "Goal amount is required";
    if (!description) newErrors.description = "Description is required";
    if (!whatsapp) newErrors.whatsapp = "WhatsApp is required";
    if (images.length === 0) newErrors.images = "At least one image is required";
    if (!city) newErrors.city = "City is required";
    if (!province) newErrors.province = "Province is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("goalAmount", goalAmount);
    formData.append("whatsapp[countryCode]", countryCode);
    formData.append("whatsapp[number]", whatsapp);
    formData.append("location[city]", city);
    formData.append("location[province]", province);

    images.forEach((img) => {
      formData.append("images", img);
    });

    try {
      const res = await fetch("http://localhost:5000/api/campaigns", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Error creating campaign");
        return;
      }

      alert("Campaign Created! It will be visible once approved by Admin.");
      setShowForm(false);

      // reset form
      setTitle("");
      setGoalAmount("");
      setWhatsapp("");
      setDescription("");
      setImages([]);
      setPreviewImages([]);
      setCity("");
      setProvince("");

    } catch (err) {
      console.error(err);
      alert("Server Error");
    }
  };

  return (
    <Container className="py-5" style={{ minHeight: "90vh" }}>
      {!showForm && (
        <>
          <h2 className="fw-bold text-success text-center mb-5">
            Community Campaigns
          </h2>

          <div
            style={{
              width: "100%",
              height: "5px",
              backgroundColor: "#28a745",
              borderRadius: "9px",
              marginBottom: "30px",
            }}
          />

          {loading ? (
            <h4 className="text-center text-muted">Loading campaigns...</h4>
          ) : campaigns.length === 0 ? (
            <h4 className="text-center text-muted">No approved campaigns found.</h4>
          ) : (
            <Row>
              {campaigns.map((c) => (
                <Col md={4} className="mb-4" key={c._id} id={`campaign-${c._id}`}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    animate={activeId === c._id ? { scale: 1.08 } : { scale: 1 }}
                  >
                    <Card
                      className="shadow-lg rounded-4 h-100"
                      style={{
                        cursor: "pointer",
                        backgroundColor: activeId === c._id ? "#e6f4ea" : "#ffffff",
                        border: activeId === c._id ? "3px solid #28a745" : "none",
                        transition: "0.4s",
                      }}
                    >

                      <Card.Img
                        src={c.images?.[0] || "https://via.placeholder.com/400x220?text=No+Image"}
                        style={{ height: "220px", objectFit: "cover" }}
                      />

                      <Card.Body>
                        <h4 className="fw-bold mb-3 text-dark">{c.title}</h4>

                        <p className="text-muted small mb-2">
                          📍 {c.location?.city}, {c.location?.province}
                        </p>

                        <p className="fw-bold text-success mb-2">
                          Goal: PKR {c.goalAmount ? Number(c.goalAmount).toLocaleString() : 0}
                        </p>

                        <p
                          className="text-muted"
                          style={{
                            display: "-webkit-box",
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                          }}
                        >
                          {c.description}
                        </p>

                        <Button
                          as={Link}
                          to={`/donate/${c._id}`}
                          variant="success"
                          className="w-100 fw-bold mt-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Donate Now
                        </Button>
                      </Card.Body>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>
          )}
        </>
      )}

      {/* FLOATING BUTTON */}
      <div className="position-fixed" style={{ bottom: "90px", right: "40px", zIndex: 1000 }}>
        <Button
          variant={showForm ? "danger" : "success"}
          size="lg"
          className="shadow-lg px-4 py-2 fw-bold"
          style={{ borderRadius: "50px" }}
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "← Back" : "+ Create Campaign"}
        </Button>
      </div>

      {/* Campaign Form */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="shadow-lg p-4 rounded bg-white mt-4"
        >
          <h2 className="fw-bold text-success text-center mb-4">
            Create New Campaign
          </h2>

          <Form onSubmit={handleSubmit}>

            {/* TITLE */}

            <Form.Group className="mb-3">
              <Form.Label className="fw-bold">
                Campaign Title
              </Form.Label>

              <Form.Control
                type="text"
                placeholder="Enter campaign title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                isInvalid={!!errors.title}
              />

              <Form.Control.Feedback type="invalid">
                {errors.title}
              </Form.Control.Feedback>
            </Form.Group>

            {/* GOAL AMOUNT */}

            <Form.Group className="mb-3">
              <Form.Label className="fw-bold">
                Goal Amount (PKR)
              </Form.Label>

              <Form.Control
                type="number"
                placeholder="Enter amount in PKR"
                value={goalAmount}
                onChange={(e) => setGoalAmount(e.target.value)}
                isInvalid={!!errors.goalAmount}
              />

              <Form.Control.Feedback type="invalid">
                {errors.goalAmount}
              </Form.Control.Feedback>
            </Form.Group>

            {/* IMAGES */}

            <Form.Group className="mb-3">
              <Form.Label className="fw-bold">
                Upload Images
              </Form.Label>

              <Form.Control
                type="file"
                multiple
                onChange={handleImageUpload}
                isInvalid={!!errors.images}
              />

              <Form.Control.Feedback type="invalid">
                {errors.images}
              </Form.Control.Feedback>

              <div className="d-flex gap-3 mt-3 flex-wrap">
                {previewImages.map((img, i) => (
                  <div
                    key={i}
                    style={{
                      position: "relative",
                    }}
                  >
                    <img
                      src={img}
                      alt=""
                      style={{
                        width: "110px",
                        height: "110px",
                        borderRadius: "10px",
                        objectFit: "cover",
                      }}
                    />

                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      style={{
                        position: "absolute",
                        top: "-8px",
                        right: "-8px",
                        background: "red",
                        color: "white",
                        border: "none",
                        borderRadius: "50%",
                        width: "24px",
                        height: "24px",
                        cursor: "pointer",
                      }}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </Form.Group>

            {/* WHATSAPP */}

            <Form.Group className="mb-3">
              <Form.Label className="fw-bold">
                WhatsApp Number +92
              </Form.Label>

              <Form.Control
                type="text"
                placeholder="3001234567"
                value={whatsapp}
                onChange={handleWhatsappChange}
                isInvalid={!!errors.whatsapp}
              />

              <Form.Control.Feedback type="invalid">
                {errors.whatsapp}
              </Form.Control.Feedback>
            </Form.Group>

            {/* CITY */}

            <Form.Group className="mb-3">
              <Form.Label className="fw-bold">
                City
              </Form.Label>

              <Form.Control
                type="text"
                placeholder="Karachi"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                isInvalid={!!errors.city}
              />

              <Form.Control.Feedback type="invalid">
                {errors.city}
              </Form.Control.Feedback>
            </Form.Group>

            {/* PROVINCE */}

            <Form.Group className="mb-3">
              <Form.Label className="fw-bold">
                Province
              </Form.Label>

              <Form.Select
                value={province}
                onChange={(e) => setProvince(e.target.value)}
                isInvalid={!!errors.province}
              >
                <option value="">Select Province</option>

                <option value="Punjab">Punjab</option>

                <option value="Sindh">Sindh</option>

                <option value="Khyber Pakhtunkhwa">
                  Khyber Pakhtunkhwa
                </option>

                <option value="Balochistan">
                  Balochistan
                </option>

                <option value="Gilgit-Baltistan">
                  Gilgit-Baltistan
                </option>
              </Form.Select>
            </Form.Group>

            {/* DESCRIPTION */}

            <Form.Group className="mb-4">
              <Form.Label className="fw-bold">
                Description
              </Form.Label>

              <Form.Control
                as="textarea"
                rows={4}
                placeholder="Explain why help is needed"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                isInvalid={!!errors.description}
              />

              <Form.Control.Feedback type="invalid">
                {errors.description}
              </Form.Control.Feedback>
            </Form.Group>

            {/* SUBMIT BUTTON */}

            <div className="text-center">
              <Button type="submit" variant="success">
                Submit Campaign
              </Button>
            </div>

          </Form>
        </motion.div>
      )}
    </Container>
  );
}
