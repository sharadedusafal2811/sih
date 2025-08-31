import React from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Carousel,
  Navbar,
  Nav,
  Button,
} from "react-bootstrap";
import { Link as ScrollLink } from "react-scroll"; // ✅ smooth scroll


import Home from "./pages/Home";
import EcoParks from "./pages/EcoParks";
import Events from "./pages/Events";
import Gallery from "./pages/Gallery";



function App() {
  return (
    <>
      {/* ✅ Navbar with Smooth Scroll */}
      <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
        <Container>
          <Navbar.Brand href="#">🌿 Eco & Cultural Tourism</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link as={ScrollLink} to="home" smooth duration={500}>
                Home
              </Nav.Link>
              <Nav.Link as={ScrollLink} to="eco" smooth duration={500}>
                Eco Parks
              </Nav.Link>
              <Nav.Link as={ScrollLink} to="events" smooth duration={500}>
                Cultural Events
              </Nav.Link>
              <Nav.Link as={ScrollLink} to="gallery" smooth duration={500}>
                Gallery
              </Nav.Link>
              <Button variant="success" className="ms-3">
                Book Now
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* ✅ Hero / Overview Section */}
      <section
        id="home"
        style={{
          backgroundImage: "url('/images/1.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "70vh",
          position: "relative",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(0,0,0,0.5)",
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          }}
        ></div>

        <div
          className="text-white d-flex align-items-center text-center"
          style={{ minHeight: "70vh", position: "relative", zIndex: 2 }}
        >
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
      <section id="eco" className="py-5">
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
                  alt="Blue lake eco reserve"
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
                src="/images/events/c1.jpg"
                alt="Event 1"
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
                src="/images/events/11.jpg"
                alt="Event 2"
              />
              <Carousel.Caption>
                <h5>Folk Music Night</h5>
                <p>Enjoy traditional music performances by local artists.</p>
              </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="/images/events/c3.jpg"
                alt="Event 3"
              />
              <Carousel.Caption>
                <h5>Handicraft Fair</h5>
                <p>Local artisans showcase their traditional crafts.</p>
              </Carousel.Caption>
            </Carousel.Item>
          </Carousel>
        </Container>
      </section>

      {/* ✅ Gallery */}
      <section id="gallery" className="py-5">
        <Container>
          <h3 className="fw-bold text-center text-success mb-4">Gallery</h3>
          <Row>
            <Col md={3}>
              <img
                src="/images/g1.jpg"
                className="img-fluid rounded mb-3"
                alt="gallery1"
              />
            </Col>
            <Col md={3}>
              <img
                src="/images/g2.jpg"
                className="img-fluid rounded mb-3"
                alt="gallery2"
              />
            </Col>
            <Col md={3}>
              <img
                src="/images/g3.jpg"
                className="img-fluid rounded mb-3"
                alt="gallery3"
              />
            </Col>
            <Col md={3}>
              <img
                src="/images/g4.jpg"
                className="img-fluid rounded mb-3"
                alt="gallery4"
              />
            </Col>
            <Col md={3}>
              <img
                src="/images/g5.jpg"
                className="img-fluid rounded mb-3"
                alt="gallery5"
              />
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

export default App;
