const express = require('express');
const router = express.Router();
const dataStore = require('../models/dataStore');

// Get all deals
router.get('/', (req, res) => {
  try {
    const deals = dataStore.getAllDeals();
    res.json(deals);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get deal by ID
router.get('/:id', (req, res) => {
  try {
    const deal = dataStore.getDealById(req.params.id);
    if (!deal) {
      return res.status(404).json({ error: 'Deal not found' });
    }
    res.json(deal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create deal
router.post('/', (req, res) => {
  try {
    const { title, contactId, amount, stage, probability, expectedCloseDate } = req.body;

    if (!title || !amount || !stage) {
      return res.status(400).json({ error: 'Title, amount, and stage are required' });
    }

    const deal = dataStore.createDeal({
      title,
      contactId,
      amount,
      stage,
      probability,
      expectedCloseDate
    });

    res.status(201).json(deal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update deal
router.put('/:id', (req, res) => {
  try {
    const { title, contactId, amount, stage, probability, expectedCloseDate } = req.body;
    const deal = dataStore.updateDeal(req.params.id, {
      title,
      contactId,
      amount,
      stage,
      probability,
      expectedCloseDate
    });

    if (!deal) {
      return res.status(404).json({ error: 'Deal not found' });
    }

    res.json(deal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete deal
router.delete('/:id', (req, res) => {
  try {
    const deleted = dataStore.deleteDeal(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Deal not found' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
