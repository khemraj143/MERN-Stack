import React, { useState, useEffect } from 'react';

const EmployeeForm = ({ employee, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        position: ''
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (employee) {
            setFormData(employee);
        } else {
            setFormData({
                name: '',
                email: '',
                position: ''
            });
        }
        setErrors({}); // Clear errors when form opens
    }, [employee]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.name) newErrors.name = 'Name is required';
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email address is invalid';
        }
        if (!formData.position) newErrors.position = 'Position is required';
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
        } else {
            onSave(formData);
        }
    };

    return (
        <div className="modal">
            <div className="modal-content">
                <h2>{employee ? 'Edit Employee' : 'Add Employee'}</h2>
                <form onSubmit={handleSubmit} noValidate>
                    <div className="form-group">
                        <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Name" />
                        {errors.name && <span className="error-message">{errors.name}</span>}
                    </div>
                    <div className="form-group">
                        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" />
                        {errors.email && <span className="error-message">{errors.email}</span>}
                    </div>
                    <div className="form-group">
                        <input type="text" name="position" value={formData.position} onChange={handleChange} placeholder="Position" />
                        {errors.position && <span className="error-message">{errors.position}</span>}
                    </div>
                    <div className="modal-buttons">
                        <button className="save-btn" type="submit">Save</button>
                        <button className="cancel-btn" type="button" onClick={onCancel}>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EmployeeForm;
