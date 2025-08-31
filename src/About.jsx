// src/About.jsx
import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

function About() {
  return (
    <>
      {/* Hero Banner */}
      <section
        style={{
          backgroundImage: "url('/images/about-hero.jpg')", // ✅ put your own image inside public/images
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "50vh",
          color: "white",
        }}
        className="d-flex align-items-center text-center"
      >
        <Container>
          <h1 className="fw-bold">About Eco & Cultural Tourism</h1>
          <p className="lead">
            Preserving nature, celebrating culture, and creating unforgettable
            experiences.
          </p>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="py-5 bg-light">
        <Container>
          <h2 className="text-center text-success fw-bold mb-4">
            Our Mission & Vision
          </h2>
          <Row>
            <Col md={6}>
              <Card className="p-4 shadow-sm">
                <Card.Body>
                  <h4 className="fw-bold text-success">🌱 Mission</h4>
                  <p>
                    To promote sustainable tourism that protects the
                    environment, empowers local communities, and offers
                    eco-friendly travel experiences.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="p-4 shadow-sm">
                <Card.Body>
                  <h4 className="fw-bold text-success">🌍 Vision</h4>
                  <p>
                    To make our city/state a leading eco & cultural tourism
                    destination, where heritage and biodiversity thrive in
                    harmony.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* About Eco & Cultural Tourism */}
      <section className="py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <img
                src="/images/eco-culture.jpg" // ✅ your own image
                alt="Eco & Cultural Tourism"
                className="img-fluid rounded shadow"
              />
            </Col>
            <Col md={6}>
              <h3 className="fw-bold text-success mb-3">
                Why Eco & Cultural Tourism?
              </h3>
              <p>
                Eco & cultural tourism brings travelers closer to nature while
                preserving cultural heritage. Visitors can explore eco-parks,
                participate in traditional festivals, and support local artisans.
              </p>
              <p>
                By choosing sustainable tourism, you contribute to protecting
                biodiversity, reducing carbon footprints, and keeping our
                traditions alive for future generations.
              </p>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

export default About;
