import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button, Form, Container, Row, Col } from 'react-bootstrap';
import { BASE_URL, API_ROUTE, apiKey } from '../../config/apiConfig';

const CreateBlogPage = () => {
  const [formData, setFormData] = useState({
    title: '',
    heading: '',
    description: '',
    newsTitle: '',
    newsDescription: '',
    image: null,
    newsImage: null,
  });

  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  // Handles changes in form input fields (text or file)
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  // Handles form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const form = new FormData();
      // Append form data dynamically
      Object.entries(formData).forEach(([key, value]) => {
        if (value) form.append(key, value);
      });

      // Submit the form data to the API
      await axios.post(`${BASE_URL}${API_ROUTE}createBlogPage`, form, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'multipart/form-data',
        },
      });

      alert('Blog created successfully!');
      navigate('/blog-page'); // Redirect after successful creation
    } catch (error) {
      console.error('Error creating blog:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container className="mt-4">
      <h4 className="fw-bold mb-4">Add New Blog</h4>
      <Form onSubmit={handleSubmit}>
        <Row>
          <Col md={6}>
            <Form.Group controlId="title" className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="heading" className="mb-3">
              <Form.Label>Heading</Form.Label>
              <Form.Control
                type="text"
                name="heading"
                value={formData.heading}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>
        </Row>

        <Form.Group controlId="description" className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            name="description"
            value={formData.description}
            onChange={handleChange}
          />
        </Form.Group>

        <Row>
          <Col md={6}>
            <Form.Group controlId="newsTitle" className="mb-3">
              <Form.Label>News Title</Form.Label>
              <Form.Control
                type="text"
                name="newsTitle"
                value={formData.newsTitle}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="newsDescription" className="mb-3">
              <Form.Label>News Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="newsDescription"
                value={formData.newsDescription}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col md={6}>
            <Form.Group controlId="image" className="mb-3">
              <Form.Label>Image</Form.Label>
              <Form.Control type="file" name="image" onChange={handleChange} />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="newsImage" className="mb-3">
              <Form.Label>News Image</Form.Label>
              <Form.Control type="file" name="newsImage" onChange={handleChange} />
            </Form.Group>
          </Col>
        </Row>

        <div className="d-flex justify-content-between mt-4">
          <Button variant="secondary" onClick={() => navigate('/blog-page')}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" disabled={submitting}>
            {submitting ? 'Creating...' : 'Create Blog'}
          </Button>
        </div>
      </Form>
    </Container>
  );
};

export default CreateBlogPage;