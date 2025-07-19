import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Button, Table, Modal, Form, Spinner } from 'react-bootstrap';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import { BASE_URL, API_ROUTE, apiKey } from '../config/apiConfig';

const AutoDealershipPage = () => {
  const [dealers, setDealers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    everyThingHeading: '',
    promotedPlacementHeading: '',
    id: ''
  });

  const fetchDealers = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${BASE_URL}${API_ROUTE}allAutoDealerShip`, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      });
      setDealers(res.data?.data || []);
    } catch (err) {
      console.error('Error fetching dealerships:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDealers();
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
      const body = {
        title: formData.title,
        description: formData.description,
        everyThingHeading: formData.everyThingHeading,
        promotedPlacementHeading: formData.promotedPlacementHeading,
      };

      await axios.post(`${BASE_URL}${API_ROUTE}addAutoDealerShip`, body, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      });

      fetchDealers();
      setShowModal(false);
      setFormData({
        title: '',
        description: '',
        everyThingHeading: '',
        promotedPlacementHeading: '',
        id: '',
      });
      setEditMode(false);
    } catch (error) {
      console.error('Error submitting dealership:', error);
    }
  };

  const handleEdit = (dealer) => {
    setFormData({
      title: dealer.title,
      description: dealer.description,
      everyThingHeading: dealer.everyThingHeading,
      promotedPlacementHeading: dealer.promotedPlacementHeading,
      id: dealer._id,
    });
    setEditMode(true);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this dealership?')) return;
    try {
      await axios.delete(`${BASE_URL}${API_ROUTE}deleteAutoDealerShip`, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
        data: { id }
      });
      fetchDealers();
    } catch (error) {
      console.error('Error deleting dealership:', error);
    }
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold">Auto Dealership Management</h4>
        <Button onClick={() => { setEditMode(false); setShowModal(true); }}>
          <FaPlus className="me-2" />
          Add Dealership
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
              <th>Title</th>
              <th>Description</th>
              <th>Everything Heading</th>
              <th>Promoted Placement Heading</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {dealers.map((item, idx) => (
              <tr key={item._id || idx}>
                <td>{idx + 1}</td>
                <td>{item.title}</td>
                <td>{item.description}</td>
                <td>{item.everyThingHeading}</td>
                <td>{item.promotedPlacementHeading}</td>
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

      {/* Modal for Add/Edit */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>{editMode ? 'Edit Dealership' : 'Add Dealership'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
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
              <Form.Label>Everything Heading</Form.Label>
              <Form.Control
                type="text"
                name="everyThingHeading"
                value={formData.everyThingHeading}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Promoted Placement Heading</Form.Label>
              <Form.Control
                type="text"
                name="promotedPlacementHeading"
                value={formData.promotedPlacementHeading}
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

export default AutoDealershipPage;