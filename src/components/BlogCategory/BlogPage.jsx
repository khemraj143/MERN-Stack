import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Button, Table } from 'react-bootstrap';
import { FaPlus, FaTrash } from 'react-icons/fa';
import { BASE_URL, API_ROUTE, apiKey } from '../../config/apiConfig';

const BlogPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch the list of blogs
  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(`${BASE_URL}${API_ROUTE}getBlogPage`, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      });
      setBlogs(data?.data || []);
    } catch (error) {
      console.error('Error fetching blog pages:', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle the deletion of a blog
  const deleteBlog = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog?')) return;
    try {
      await axios.delete(`${BASE_URL}${API_ROUTE}deleteBlogPage/${id}`, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      });
      fetchBlogs(); // Refresh the list after deletion
    } catch (error) {
      console.error('Error deleting blog:', error);
    }
  };

  // Fetch the blogs when the component mounts
  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold">Blog Page</h4>
        <Button variant="primary" onClick={() => navigate('/create-blog-page')}>
          <FaPlus className="me-2" />
          Add new Blog
        </Button>
      </div>

      {/* Loading state or No blogs found */}
      {loading ? (
        <p>Loading...</p>
      ) : blogs.length === 0 ? (
        <p>No blogs found.</p>
      ) : (
        <Table bordered hover responsive>
          <thead style={{ backgroundColor: '#f87171', color: '#fff' }}>
            <tr>
              <th>#</th>
              <th>Image</th>
              <th>Title</th>
              <th>Description</th>
              <th>Operations</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map((blog, index) => (
              <tr key={blog._id}>
                <td>{index + 1}</td>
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
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => deleteBlog(blog._id)}
                  >
                    <FaTrash />
                    &nbsp;Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
};

export default BlogPage;