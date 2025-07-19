import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import constructionGif from '../assets/images/site-construction.gif';

const ComingSoonPage = () => {
  return (
    <div
      className="d-flex align-items-center justify-content-center vh-100 bg-light"
      style={{ textAlign: 'center' }}
    >
      <Container>
        <Row className="justify-content-center">
          <Col md={12}>
            <h1 className="display-4 fw-bold text-primary">Coming Soon</h1>
            <p className="lead mb-4">We're working hard to bring something amazing!</p>
            <img
              src={constructionGif}
              alt="Under Construction"
              style={{ width: '50%', height: 'auto' }}
              className="img-fluid animate__animated animate__pulse animate__infinite"
            />
            <p className="mt-4 text-muted">Stay tuned for updates!</p>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ComingSoonPage;