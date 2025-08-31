// src/Home.jsx
import React from "react";
import { Container, Row, Col, Card, Carousel } from "react-bootstrap";

function Home() {
  return (
    <>
      {/* ✅ Hero / Tourism Overview */}
      <section
        style={{
          backgroundImage: "url('/images/1.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "70vh",
        }}
      >
        <div className="overlay text-white d-flex align-items-center text-center">
          <Container>
            <h2 className="fw-bold mb-3">Welcome to Eco & Cultural Tourism</h2>
            <p className="lead">
              Discover the perfect blend of nature and heritage. Explore
              eco-parks, enjoy cultural festivals, and experience the traditions
              of our city/state.
            </p>
          </Container>
        </div>
      </section>

      {/* ✅ Eco Parks */}
      <section className="py-5">
        <Container>
          <h3 className="fw-bold text-center text-success mb-4">Eco Parks</h3>
          <Row>
            <Col md={4}>
              <Card>
                <Card.Img variant="top" src="/images/1.jpg" alt="Eco Park" />
                <Card.Body>
                  <Card.Title>Green Valley Park</Card.Title>
                  <Card.Text>
                    A peaceful eco-park with lush greenery, walking trails, and
                    bird watching.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card>
                <Card.Img
                  variant="top"
                  src="/images/3.jpg"
                  alt="Blue Lake eco reserve"
                />
                <Card.Body>
                  <Card.Title>Blue Lake Eco-Reserve</Card.Title>
                  <Card.Text>
                    Known for its crystal-clear lake, boating, and nature
                    photography.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card>
                <Card.Img
                  variant="top"
                  src="/images/2.jpg"
                  alt="Mountain nature park"
                />
                <Card.Body>
                  <Card.Title>Mountain Nature Park</Card.Title>
                  <Card.Text>
                    A scenic eco-destination offering trekking, camping, and
                    panoramic views.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ✅ Cultural Events */}
      <section id="events" className="bg-light py-5">
        <Container>
          <h3 className="fw-bold text-center text-success mb-4">
            Cultural Events
          </h3>
          <Carousel>
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="https://source.unsplash.com/1200x400/?festival"
                alt="Festival"
              />
              <Carousel.Caption>
                <h5>Spring Festival</h5>
                <p>
                  A colorful celebration with dance, music, and traditional
                  food.
                </p>
              </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="https://source.unsplash.com/1200x400/?concert"
                alt="Music Event"
              />
              <Carousel.Caption>
                <h5>Folk Music Night</h5>
                <p>
                  Enjoy traditional music performances by local artists.
                </p>
              </Carousel.Caption>
            </Carousel.Item>
          </Carousel>
        </Container>
      </section>

      {/* ✅ Gallery */}
      <section className="py-5">
        <Container>
          <h3 className="fw-bold text-center text-success mb-4">Gallery</h3>
          <Row>
            <Col md={3}>
              <img
                src="/images/gallery1.jpg"
                className="img-fluid rounded mb-3"
                alt="gallery1"
              />
            </Col>
            <Col md={3}>
              <img
                src="/images/gallery2.jpg"
                className="img-fluid rounded mb-3"
                alt="gallery2"
              />
            </Col>
            <Col md={3}>
              <img
                src="/images/gallery3.jpg"
                className="img-fluid rounded mb-3"
                alt="gallery3"
              />
            </Col>
            <Col md={3}>
              <img
                src="/images/gallery4.jpg"
                className="img-fluid rounded mb-3"
                alt="gallery4"
              />
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

export default Home;
