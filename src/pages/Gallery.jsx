import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function Gallery() {
  return (
    <section id="gallery" className="py-5">
      <Container>
        <h3 className="fw-bold text-center text-success mb-4">Jharkhand Tourism Gallery</h3>
        <Row>
          <Col md={3}><img src="/images/g1.jpg" className="img-fluid rounded mb-3" alt="gallery1" /></Col>
          <Col md={3}><img src="/images/g2.jpg" className="img-fluid rounded mb-3" alt="gallery2" /></Col>
          <Col md={3}><img src="/images/g3.jpg" className="img-fluid rounded mb-3" alt="gallery3" /></Col>
          <Col md={3}><img src="/images/g4.jpg" className="img-fluid rounded mb-3" alt="gallery4" /></Col>
          <Col md={3}><img src="/images/g5.jpg" className="img-fluid rounded mb-3" alt="gallery5" /></Col>
        </Row>
      </Container>
    </section>
  );
}

export default Gallery;
