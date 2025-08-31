import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

function EcoParks() {
  return (
    <section id="eco" className="py-5">
      <Container>
        <h3 className="fw-bold text-center text-success mb-4">Eco Parks of Jharkhand</h3>
        <Row>
          <Col md={4}>
            <Card>
              <Card.Img variant="top" src="/images/1.jpg" alt="Eco Park" />
              <Card.Body>
                <Card.Title>Green Valley Park</Card.Title>
                <Card.Text>
                  A peaceful eco-park with lush greenery, walking trails, and bird watching.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card>
              <Card.Img variant="top" src="/images/3.jpg" alt="Blue Lake" />
              <Card.Body>
                <Card.Title>Blue Lake Eco-Reserve</Card.Title>
                <Card.Text>
                  Known for its crystal-clear lake, boating, and nature photography.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card>
              <Card.Img variant="top" src="/images/2.jpg" alt="Mountain Park" />
              <Card.Body>
                <Card.Title>Mountain Nature Park</Card.Title>
                <Card.Text>
                  A scenic eco-destination offering trekking, camping, and panoramic views.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default EcoParks;
