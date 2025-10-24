const express = require('express');
const router = express.Router();
const dataStore = require('../models/dataStore');

// Get all contacts
router.get('/', (req, res) => {
  try {
    const contacts = dataStore.getAllContacts();
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get contact by ID
router.get('/:id', (req, res) => {
  try {
    const contact = dataStore.getContactById(req.params.id);
    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }
    res.json(contact);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create contact
router.post('/', (req, res) => {
  try {
    const { firstName, lastName, email, phone, company, position } = req.body;

    if (!firstName || !lastName || !email) {
      return res.status(400).json({ error: 'First name, last name, and email are required' });
    }

    const contact = dataStore.createContact({
      firstName,
      lastName,
      email,
      phone,
      company,
      position
    });

    res.status(201).json(contact);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update contact
router.put('/:id', (req, res) => {
  try {
    const { firstName, lastName, email, phone, company, position } = req.body;
    const contact = dataStore.updateContact(req.params.id, {
      firstName,
      lastName,
      email,
      phone,
      company,
      position
    });

    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    res.json(contact);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete contact
router.delete('/:id', (req, res) => {
  try {
    const deleted = dataStore.deleteContact(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Contact not found' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
