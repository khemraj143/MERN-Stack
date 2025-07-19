import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Button, Table, Modal, Form } from 'react-bootstrap';
import { FaPlus, FaTrash, FaEdit } from 'react-icons/fa';
import { BASE_URL, API_ROUTE, apiKey } from '../../config/apiConfig';

const BLOG_CATEGORY_ID = '67a0bd786908104ca2e71bd4';

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: null,
    id: '',
  });

  // Fetch blogs from the API
  const fetchBlogs = async () => {
    try {
      const response = await axios.get(`${BASE_URL}${API_ROUTE}allBlog?blogCategoryId=${BLOG_CATEGORY_ID}`, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      });
      setBlogs(response.data?.data || []);
    } catch (error) {
      console.error('Error fetching blogs:', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle form input change (for both text and file inputs)
  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  // Handle form submission for both adding and editing
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append('blogCategoryId', BLOG_CATEGORY_ID);
    data.append('title', formData.title);
    data.append('description', formData.description);
    if (formData.image) data.append('image', formData.image);

    try {
      const url = editMode
        ? `${BASE_URL}${API_ROUTE}updateBlog/${formData.id}`
        : `${BASE_URL}${API_ROUTE}addBlog`;

      const method = editMode ? 'put' : 'post';

      await axios[method](url, data, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      });

      fetchBlogs();
      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error('Error submitting blog:', error);
    }
  };

  // Handle edit action
  const handleEdit = (blog) => {
    setFormData({
      title: blog.title,
      description: blog.description,
      image: null,
      id: blog._id,
    });
    setEditMode(true);
    setShowModal(true);
  };

  // Handle blog deletion
  const deleteBlog = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog?')) return;
    try {
      await axios.delete(`${BASE_URL}${API_ROUTE}deleteBlog/${id}`, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      });
      fetchBlogs();
    } catch (error) {
      console.error('Error deleting blog:', error);
    }
  };

  // Reset form data after submission
  const resetForm = () => {
    setFormData({ title: '', description: '', image: null, id: '' });
    setEditMode(false);
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold">Blog Management</h4>
        <Button variant="primary" onClick={() => { setEditMode(false); setShowModal(true); }}>
          <FaPlus className="me-2" />
          Add New Blog
        </Button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <Table bordered hover responsive>
          <thead style={{ background: '#f87171', color: '#fff' }}>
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
            {blogs.map((blog, index) => (
              <tr key={blog._id}>
                <td>{index + 1}</td>
                <td>{blog._id}</td>
                <td>
                  <img
                    src={blog.image || blog.newsImage}
                    alt="Blog"
                    style={{ width: '60px', height: 'auto' }}
                  />
                </td>
                <td>{blog.title || blog.newsTitle}</td>
                <td>{blog.description || blog.newsDescription}</td>
                <td>
                  <Button variant="warning" size="sm" onClick={() => handleEdit(blog)}>
                    <FaEdit /> Edit
                  </Button>{' '}
                  <Button variant="danger" size="sm" onClick={() => deleteBlog(blog._id)}>
                    <FaTrash /> Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      {/* Add/Edit Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editMode ? 'Edit Blog' : 'Add Blog'}</Modal.Title>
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
            <Form.Group className="mb-3">
              <Form.Label>Image</Form.Label>
              <Form.Control
                type="file"
                name="image"
                onChange={handleInputChange}
                accept="image/*"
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

export default Blogs;