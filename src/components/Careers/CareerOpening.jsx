import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Button, Table, Modal, Form, Spinner } from 'react-bootstrap';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import { BASE_URL, API_ROUTE, apiKey } from '../../config/apiConfig';

const CareerOpeningPage = () => {
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    careerOpeningCategoryId: '',
    title: '',
    description: '',
    location: '',
    id: '',
  });

  const fetchCareers = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${BASE_URL}${API_ROUTE}allCareerOpeningForAdmin`, {
        headers: {
            Authorization: `Bearer ${apiKey}`,
        },
      });
      setCareers(res.data?.data || []);
    } catch (err) {
      console.error('Error fetching career openings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCareers();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        careerOpeningCategoryId: formData.careerOpeningCategoryId,
        title: formData.title,
        description: formData.description,
        location: formData.location,
      };

      const url = editMode
        ? `${BASE_URL}${API_ROUTE}updateCareerOpening/${formData.id}`
        : `${BASE_URL}${API_ROUTE}addCareerOpening`;
      const method = editMode ? 'put' : 'post';

      await axios[method](url, payload, {
        headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
        },
      });

      fetchCareers();
      setShowModal(false);
      setFormData({
        careerOpeningCategoryId: '',
        title: '',
        description: '',
        location: '',
        id: '',
      });
      setEditMode(false);
    } catch (error) {
      console.error('Error submitting career opening:', error);
    }
  };

  const handleEdit = (career) => {
    setFormData({
      careerOpeningCategoryId: career.careerOpeningCategoryId || '',
      title: career.title || '',
      description: career.description || '',
      location: career.location || '',
      id: career._id,
    });
    setEditMode(true);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this career opening?')) return;
    try {
      await axios.delete(`${BASE_URL}${API_ROUTE}deleteCareerOpening/${id}`, {
        headers: {
          Authorization: apiKey,
        },
      });
      fetchCareers();
    } catch (error) {
      console.error('Error deleting career opening:', error);
    }
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold">Career Opening Management</h4>
        <Button onClick={() => { setEditMode(false); setShowModal(true); }}>
          <FaPlus className="me-2" />
          Add Career Opening
        </Button>
      </div>

      {loading ? (
        <div className="text-center">
          <Spinner animation="border" variant="primary" />
        </div>
      ) : (
        <Table bordered hover responsive>
          <thead style={{ backgroundColor: '#0d6efd', color: '#fff' }}>
            <tr>
              <th>#</th>
              <th>ID</th>
              <th>Category ID</th>
              <th>Title</th>
              <th>Description</th>
              <th>Location</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {careers.map((item, idx) => (
              <tr key={item._id || idx}>
                <td>{idx + 1}</td>
                <td>{item._id}</td>
                <td>{item.careerOpeningCategoryId}</td>
                <td>{item.title}</td>
                <td>{item.description}</td>
                <td>{item.location}</td>
                <td>
                  <Button variant="warning" size="sm" onClick={() => handleEdit(item)}>
                    <FaEdit /> Edit
                  </Button>{' '}
                  <Button variant="danger" size="sm" onClick={() => handleDelete(item._id)}>
                    <FaTrash /> Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      {/* Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>{editMode ? 'Edit Career Opening' : 'Add Career Opening'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Career Category ID</Form.Label>
              <Form.Control
                type="text"
                name="careerOpeningCategoryId"
                value={formData.careerOpeningCategoryId}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                name="description"
                rows={3}
                value={formData.description}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Location</Form.Label>
              <Form.Control
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              {editMode ? 'Update' : 'Add'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default CareerOpeningPage;