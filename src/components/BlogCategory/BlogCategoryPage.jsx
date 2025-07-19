import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Button, Table, Modal, Form } from 'react-bootstrap';
import { BASE_URL, API_ROUTE, apiKey } from '../../config/apiConfig';

const BlogCategoryPage = () => {
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '', id: '' });

  // Fetch categories from API
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data } = await axios.get(`${BASE_URL}${API_ROUTE}BlogCategory/allBlogCategory`, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      });
      setCategories(data?.data || []); // Handle possible null response
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  // Handle category deletion
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category?')) return;
    try {
      await axios.delete(`${BASE_URL}${API_ROUTE}BlogCategory/deleteBlogCategory/${id}`, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      });
      fetchCategories(); // Reload categories after deletion
    } catch (err) {
      console.error('Error deleting category:', err);
    }
  };

  // Handle editing of category
  const handleEdit = (category) => {
    setFormData({ title: category.title, description: category.description, id: category._id });
    setEditMode(true);
    setShowModal(true);
  };

  // Handle adding new category
  const handleAddNew = () => {
    setFormData({ title: '', description: '', id: '' });
    setEditMode(false);
    setShowModal(true);
  };

  // Submit form data (Add/Edit)
  const handleSubmit = async () => {
    try {
      const categoryData = { title: formData.title, description: formData.description };
      if (editMode) {
        await axios.put(`${BASE_URL}${API_ROUTE}BlogCategory/updateBlogCategory/${formData.id}`, categoryData, {
          headers: { Authorization: `Bearer ${apiKey}` },
        });
      } else {
        await axios.post(`${BASE_URL}${API_ROUTE}BlogCategory/addBlogCategory`, categoryData, {
          headers: { Authorization: `Bearer ${apiKey}` },
        });
      }
      setShowModal(false);
      fetchCategories(); // Reload categories after submit
    } catch (err) {
      console.error('Error submitting category:', err);
    }
  };

  return (
    <div className="container-fluid p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4>Blog Categories</h4>
        <Button variant="primary" onClick={handleAddNew}>
          + Add New Category
        </Button>
      </div>

      <Table striped bordered hover responsive>
        <thead className="thead-dark">
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Description</th>
            <th>Operations</th>
          </tr>
        </thead>
        <tbody>
          {categories.length > 0 ? (
            categories.map((cat, index) => (
              <tr key={cat._id}>
                <td>{index + 1}</td>
                <td>{cat.title}</td>
                <td>{cat.description}</td>
                <td>
                  <Button variant="success" size="sm" onClick={() => handleEdit(cat)} className="me-2">
                    Edit
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => handleDelete(cat._id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="4">No categories found.</td></tr>
          )}
        </tbody>
      </Table>

      {/* Modal for Add/Edit Category */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editMode ? 'Edit Blog Category' : 'Add New Blog Category'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            {editMode ? 'Update' : 'Create'}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default BlogCategoryPage;