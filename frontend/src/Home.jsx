import React, { useState, useEffect } from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { motion } from "framer-motion";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { Link } from "react-router-dom";

// Images
import Heroimg from "./assets/images/Heroimg.jfif";
import Community from "./assets/images/Heroimg.jfif";

export default function Home() {
  // ---------------- STATE FOR REAL DATA ----------------
  const [featuredCampaigns, setFeaturedCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  // Initialize particles
  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  // ---------------- FETCH TOP 3 CAMPAIGNS ----------------
  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/campaigns");
        const data = await res.json();

        if (res.ok) {
          const approved = data
            .filter((c) => c.status === "approved")
            .slice(0, 3);
          setFeaturedCampaigns(approved);
        }
      } catch (err) {
        console.error("Error fetching featured campaigns:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div>
      {/* ================= HERO SECTION ================= */}
      <section
        className="text-center text-white d-flex align-items-center justify-content-center"
        style={{
          height: "90vh",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Particles
          id="tsparticles"
          init={particlesInit}
          options={{
            fpsLimit: 60,
            interactivity: {
              events: {
                onHover: { enable: true, mode: "repulse" },
                onClick: { enable: true, mode: "push" },
              },
            },
            particles: {
              color: { value: "#ffffff" },
              links: { enable: true, color: "#ffffff", distance: 150 },
              move: { enable: true, speed: 1 },
              number: { value: 60 },
              size: { value: { min: 1, max: 3 } },
            },
          }}
          style={{ position: "absolute", top: 0, left: 0 }}
        />

        <motion.img
          src={Heroimg}
          alt="Community Support"
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.6)",
            zIndex: 1,
          }}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5 }}
        />

        <motion.div
          style={{ position: "relative", zIndex: 2, maxWidth: "900px" }}
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="display-4 fw-bold">Empower Your Community</h1>
          <p className="lead mb-4">
            Fund local projects and create real impact together.
          </p>

          <Button
            as={Link}
            to="/campaigns?create=true"
            variant="success"
            size="lg"
            className="me-3 px-4 shadow"
            style={{ borderRadius: "50px", fontWeight: "bold" }}
          >
            Start a Campaign
          </Button>

          <Button
            as={Link}
            to="/campaigns"
            variant="outline-light"
            size="lg"
            className="px-4 shadow"
            style={{ borderRadius: "50px", fontWeight: "bold" }}
          >
            Explore Projects
          </Button>
        </motion.div>
      </section>

      {/* ================= ABOUT SECTION ================= */}
      <motion.section
        className="py-5 bg-light"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <Container>
          <Row className="align-items-center">
            <Col md={6} className="mb-4 mb-md-0">
              <motion.img
                src={Community}
                alt="Community"
                className="img-fluid rounded-4 shadow"
                whileHover={{ scale: 1.05 }}
              />
            </Col>

            <Col md={6}>
              <motion.div
                initial={{ x: 80, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
              >
                <h2 className="fw-bold mb-3 text-success">
                  What is Community Crowdfunding?
                </h2>
                <div
                  style={{
                    width: "100%",
                    height: "5px",
                    backgroundColor: "#28a745",
                    borderRadius: "9px",
                    marginBottom: "10px",
                  }}
                />

                <p className="text-muted">
                  A platform connecting donors directly with local projects such
                  as schools, parks, and small businesses. Make a lasting impact
                  today.
                </p>
                <Button as={Link} to="/about" variant="success">
                  Learn More
                </Button>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </motion.section>

      {/* ================= FEATURED CAMPAIGNS (DYNAMIC) ================= */}
      <Container className="py-5">
        <h2 className="text-center fw-bold mb-5 text-success">
          Featured Campaigns
        </h2>
        <div
          style={{
            width: "100%",
            height: "5px",
            backgroundColor: "#28a745",
            borderRadius: "9px",
            marginBottom: "16px",
          }}
        />

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-success" role="status"></div>
            <p className="mt-2 text-muted">Loading latest projects...</p>
          </div>
        ) : (
          <Row>
            {featuredCampaigns.length > 0 ? (
              featuredCampaigns.map((c) => (
                <Col md={4} key={c._id} className="mb-4">
                  <motion.div
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="shadow-lg border-0 h-100">
                      <Card.Img
                        variant="top"
                        src={c.images?.[0] || "https://via.placeholder.com/300"}
                        style={{ height: "220px", objectFit: "cover" }}
                      />
                      <Card.Body>
                        <Card.Title className="fw-bold text-truncate">
                          {c.title}
                        </Card.Title>
                        <Card.Text
                          className="text-muted small"
                          style={{
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                          }}
                        >
                          {c.description}
                        </Card.Text>

                        <div className="mb-3">
                          <small className="text-success fw-bold">
                            Goal: PKR {Number(c.goalAmount).toLocaleString()}
                          </small>
                        </div>

                        <Button
                          as={Link}
                          to={`/donate/${c._id}`}
                          variant="success"
                          className="me-2 fw-bold"
                        >
                          Donate
                        </Button>

                        <Button
                          as={Link}
                          to={`/campaigns?highlight=${c._id}`}
                          variant="outline-success"
                          className="fw-bold"
                        >
                          Details
                        </Button>
                      </Card.Body>
                    </Card>
                  </motion.div>
                </Col>
              ))
            ) : (
              <Col className="text-center">
                <p className="text-muted">No campaigns available right now.</p>
              </Col>
            )}
          </Row>
        )}
      </Container>

      {/* ================= IMPACT STATS ================= */}
      <motion.section
        className="py-5 bg-success text-white text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <Container>
          <Row>
            <Col md={3}>
              <h2>120+</h2>
              <p>Campaigns</p>
            </Col>
            <Col md={3}>
              <h2>₨ 5M+</h2>
              <p>Funds Raised</p>
            </Col>
            <Col md={3}>
              <h2>3K+</h2>
              <p>Donors</p>
            </Col>
            <Col md={3}>
              <h2>45+</h2>
              <p>Communities Helped</p>
            </Col>
          </Row>
        </Container>
      </motion.section>

      {/* ================= CALL TO ACTION ================= */}
      <motion.section
        className="py-5 text-center bg-light"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <Container>
          <h2 className="fw-bold mb-3 text-success">
            Ready to Make a Difference?
          </h2>
          <p className="text-muted mb-4">
            Start your own campaign or support one today.
          </p>
          <Button
            as={Link}
            to="/campaigns?create=true"
            variant="success"
            size="lg"
            className="px-5 shadow"
            style={{ borderRadius: "50px", fontWeight: "bold" }}
          >
            Get Started
          </Button>
        </Container>
      </motion.section>
    </div>
  );
}