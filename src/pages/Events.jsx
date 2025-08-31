import React from "react";
import { Container, Carousel } from "react-bootstrap";

function Events() {
  return (
    <section id="events" className="bg-light py-5">
      <Container>
        <h3 className="fw-bold text-center text-success mb-4">Cultural Events of Jharkhand</h3>
        <Carousel>
          <Carousel.Item>
            <img className="d-block w-100" src="/images/events/c1.jpg" alt="Event 1" />
            <Carousel.Caption>
              <h5>Spring Festival</h5>
              <p>A colorful celebration with dance, music, and traditional food.</p>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img className="d-block w-100" src="/images/events/11.jpg" alt="Event 2" />
            <Carousel.Caption>
              <h5>Folk Music Night</h5>
              <p>Enjoy traditional music performances by local artists.</p>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img className="d-block w-100" src="/images/events/c3.jpg" alt="Event 3" />
            <Carousel.Caption>
              <h5>Handicraft Fair</h5>
              <p>Local artisans showcase their traditional crafts.</p>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </Container>
    </section>
  );
}

export default Events;
