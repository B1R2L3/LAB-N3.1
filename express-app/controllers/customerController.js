// controllers/customerController.js
const customers = [];

function showNewForm(_req, res) {
    res.render('customers/new', { errors: [], values: {} });
}

function createCustomer(req, res) {
    const { firstName = '', lastName = '', email = '' } = req.body;
    const errors = [];
    if (!firstName.trim()) errors.push('First name is required.');
    if (!lastName.trim())  errors.push('Last name is required.');
    if (!email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))
        errors.push('Valid email is required.');

    if (errors.length) {
        return res.status(400).render('customers/new', { errors, values: { firstName, lastName, email } });
    }

    customers.push({
        id: String(customers.length + 1),
        firstName, lastName, email,
        createdAt: new Date().toISOString()
    });

    res.redirect('/customers');
}

function listCustomers(_req, res) {
    const viewCustomers = customers.map(c => ({ ...c, createdAtFmt: new Date(c.createdAt).toLocaleString() }));
    res.render('customers/list', { customers: viewCustomers });
}

module.exports = { showNewForm, createCustomer, listCustomers };
