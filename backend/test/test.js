const request = require('supertest');
const assert = require('assert');
const express = require('express');
const app = require('../server'); // Adjust this path if your server setup is different

describe('Employee API', function() {
    let employeeId;

    it('should get all employees', function(done) {
        request(app)
            .get('/api/employees')
            .expect(200)
            .end(function(err, res) {
                if (err) return done(err);
                assert(Array.isArray(res.body.employees));
                done();
            });
    });

    it('should create a new employee', function(done) {
        request(app)
            .post('/api/employees')
            .send({ name: 'Test Employee', email: 'test@example.com', position: 'Tester' })
            .expect(200)
            .end(function(err, res) {
                if (err) return done(err);
                assert(res.body.id);
                employeeId = res.body.id;
                done();
            });
    });

    it('should update an employee', function(done) {
        request(app)
            .put(`/api/employees/${employeeId}`)
            .send({ name: 'Updated Test Employee', email: 'updated@example.com', position: 'Senior Tester' })
            .expect(200)
            .end(function(err, res) {
                if (err) return done(err);
                assert.strictEqual(res.body.changes, 1);
                done();
            });
    });

    it('should delete an employee', function(done) {
        request(app)
            .delete(`/api/employees/${employeeId}`)
            .expect(200)
            .end(function(err, res) {
                if (err) return done(err);
                assert.strictEqual(res.body.changes, 1);
                done();
            });
    });
});
