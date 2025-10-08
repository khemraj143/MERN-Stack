import React, { useState, useEffect } from 'react';
import './App.css';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/employees';

function App() {
    const [employees, setEmployees] = useState([]);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            const response = await axios.get(API_URL);
            setEmployees(response.data.employees);
        } catch (error) {
            console.error('Error fetching employees:', error);
        }
    };

    const handleAdd = () => {
        setSelectedEmployee(null);
        setIsFormVisible(true);
    };

    const handleEdit = (employee) => {
        setSelectedEmployee(employee);
        setIsFormVisible(true);
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`${API_URL}/${id}`);
            fetchEmployees();
        } catch (error) {
            console.error('Error deleting employee:', error);
        }
    };

    const handleSave = async (employeeData) => {
        try {
            if (selectedEmployee) {
                await axios.put(`${API_URL}/${selectedEmployee.id}`, employeeData);
            } else {
                await axios.post(API_URL, employeeData);
            }
            fetchEmployees();
            setIsFormVisible(false);
        } catch (error) {
            console.error('Error saving employee:', error);
        }
    };

    const handleCancel = () => {
        setIsFormVisible(false);
    };

    const filteredEmployees = employees.filter(employee =>
        employee.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="App">
            <h1>Employee Data Management</h1>
            <div className="toolbar">
                <input
                    type="text"
                    placeholder="Search by name..."
                    className="search-input"
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button className="add-btn" onClick={handleAdd}>Add Employee</button>
            </div>
            <EmployeeList employees={filteredEmployees} onEdit={handleEdit} onDelete={handleDelete} />
            {isFormVisible && <EmployeeForm employee={selectedEmployee} onSave={handleSave} onCancel={handleCancel} />}
        </div>
    );
}

export default App;
