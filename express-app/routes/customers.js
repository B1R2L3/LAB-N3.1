const express = require('express');
const { showNewForm, createCustomer, listCustomers } = require('../controllers/customerController');

const router = express.Router();

router.get('/', listCustomers);   // GET /customers
router.get('/new', showNewForm);  // GET /customers/new
router.post('/', createCustomer); // POST /customers

module.exports = router;
