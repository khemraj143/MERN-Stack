import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Button, Table, Modal, Form, Spinner } from 'react-bootstrap';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import { BASE_URL, API_ROUTE, apiKey } from '../config/apiConfig';

const LocationPage = () => {
  const [locations, setLocations] = useState([]);
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    country: '',
    state: '',
    city: '',
    id: '',
  });

  const fetchLocations = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${BASE_URL}${API_ROUTE}getall`, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      });
      setLocations(res.data?.data || []);
    } catch (err) {
      console.error('Error fetching locations:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCountries = async () => {
    try {
      const res = await axios.get(`${BASE_URL}${API_ROUTE}getCountry`, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      });
      setCountries(res.data?.data || []);
    } catch (err) {
      console.error('Error fetching countries:', err);
    }
  };

  const fetchStates = async (countryId) => {
    try {
      const res = await axios.get(`${BASE_URL}${API_ROUTE}getState?country=${countryId}`, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      });
      setStates(res.data?.data || []);
    } catch (err) {
      console.error('Error fetching states:', err);
    }
  };

  const fetchCities = async (stateId) => {
    try {
      const res = await axios.get(`${BASE_URL}${API_ROUTE}getCityForDelhiNcr`, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      });
      setCities(res.data?.data || []);
    } catch (err) {
      console.error('Error fetching cities:', err);
    }
  };

  useEffect(() => {
    fetchLocations();
    fetchCountries();
  }, []);

  const handleCountryChange = (e) => {
    const selectedCountry = e.target.value;
    setFormData({ ...formData, country: selectedCountry, state: '', city: '' });
    fetchStates(selectedCountry);
  };

  const handleStateChange = (e) => {
    const selectedState = e.target.value;
    setFormData({ ...formData, state: selectedState, city: '' });
    fetchCities(selectedState);
  };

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
      const { country, state, city } = formData;

      const url = editMode
        ? `${BASE_URL}${API_ROUTE}update/${formData.id}`
        : `${BASE_URL}${API_ROUTE}create`;

      const method = editMode ? 'put' : 'post';

      await axios[method](url, { country, state, city }, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      });

      fetchLocations();
      setShowModal(false);
      setFormData({ country: '', state: '', city: '', id: '' });
      setEditMode(false);
    } catch (error) {
      console.error('Error submitting location:', error);
    }
  };

  const handleEdit = (location) => {
    setFormData({
      country: location.country,
      state: location.state,
      city: location.city,
      id: location._id,
    });
    setEditMode(true);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this location?')) return;
    try {
      await axios.delete(`${BASE_URL}${API_ROUTE}delete/${id}`, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      });
      fetchLocations();
    } catch (error) {
      console.error('Error deleting location:', error);
    }
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold">Location Management</h4>
        <Button onClick={() => { setEditMode(false); setShowModal(true); }}>
          <FaPlus className="me-2" />
          Add Location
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
              <th>Country</th>
              <th>State</th>
              <th>City</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {locations.map((item, idx) => (
              <tr key={item._id || idx}>
                <td>{idx + 1}</td>
                <td>{item.country}</td>
                <td>{item.state}</td>
                <td>{item.city}</td>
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
          <Modal.Title>{editMode ? 'Edit Location' : 'Add Location'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Country</Form.Label>
              <Form.Control
                as="select"
                name="country"
                value={formData.country}
                onChange={handleCountryChange}
                required
              >
                <option value="">Select Country</option>
                {countries.map((country) => (
                  <option key={country._id} value={country._id}>
                    {country.name}
                  </option>
                ))}
              </Form.Control>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>State</Form.Label>
              <Form.Control
                as="select"
                name="state"
                value={formData.state}
                onChange={handleStateChange}
                required
              >
                <option value="">Select State</option>
                {states.map((state) => (
                  <option key={state._id} value={state._id}>
                    {state.name}
                  </option>
                ))}
              </Form.Control>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>City</Form.Label>
              <Form.Control
                as="select"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                required
              >
                <option value="">Select City</option>
                {cities.map((city) => (
                  <option key={city._id} value={city._id}>
                    {city.name}
                  </option>
                ))}
              </Form.Control>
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

export default LocationPage;