import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Button, Table, Modal, Form, Spinner } from 'react-bootstrap';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import { BASE_URL, API_ROUTE, apiKey } from '../config/apiConfig';

const CREATE_URL = `${BASE_URL}${API_ROUTE}createArticle`;

const ArticlePage = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '', image: null, id: '' });

  const resetForm = () => {
    setFormData({ title: '', description: '', image: null, id: '' });
    setEditMode(false);
    setShowModal(false);
  };

  const fetchArticles = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${BASE_URL}${API_ROUTE}getArticle`, {
        headers: { Authorization: `Bearer ${apiKey}` },
      });
      setArticles(res.data?.data || []);
    } catch (err) {
      console.error('Error fetching articles:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editMode) {
        await axios.put(
          `${BASE_URL}${API_ROUTE}updateArticle/${formData.id}`,
          {
            title: formData.title,
            description: formData.description,
          },
          {
            headers: { Authorization: `Bearer ${apiKey}` },
          }
        );
      } else {
        const form = new FormData();
        form.append('title', formData.title);
        form.append('description', formData.description);
        if (formData.image) {
          form.append('image', formData.image);
        }

        await axios.post(CREATE_URL, form, {
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'multipart/form-data',
          },
        });
      }

      fetchArticles();
      resetForm();
    } catch (error) {
      console.error('Error submitting article:', error);
    }
  };

  const handleEdit = (article) => {
    setFormData({
      title: article.title,
      description: article.description,
      image: null,
      id: article._id,
    });
    setEditMode(true);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this article?')) return;

    try {
      await axios.delete(`${BASE_URL}${API_ROUTE}deleteArticle/${id}`, {
        headers: { Authorization: `Bearer ${apiKey}` },
      });
      fetchArticles();
    } catch (error) {
      console.error('Error deleting article:', error);
    }
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold">Article Management</h4>
        <Button onClick={() => { resetForm(); setShowModal(true); }}>
          <FaPlus className="me-2" /> Add Article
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
              <th>Image</th>
              <th>Title</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {articles.map((item, idx) => (
              <tr key={item._id}>
                <td>{idx + 1}</td>
                <td>{item._id}</td>
                <td>
                  {item.image && (
                    <img
                      src={item.image}
                      alt="article"
                      style={{ width: '60px', height: 'auto' }}
                    />
                  )}
                </td>
                <td>{item.title}</td>
                <td>{item.description}</td>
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

      {/* Add/Edit Modal */}
      <Modal show={showModal} onHide={resetForm} centered>
        <Modal.Header closeButton>
          <Modal.Title>{editMode ? 'Edit Article' : 'Add Article'}</Modal.Title>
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
                rows={4}
                value={formData.description}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            {!editMode && (
              <Form.Group className="mb-3">
                <Form.Label>Image</Form.Label>
                <Form.Control
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleInputChange}
                />
              </Form.Group>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={resetForm}>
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

export default ArticlePage;