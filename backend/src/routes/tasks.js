const express = require('express');
const router = express.Router();
const dataStore = require('../models/dataStore');

// Get all tasks
router.get('/', (req, res) => {
  try {
    const tasks = dataStore.getAllTasks();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get task by ID
router.get('/:id', (req, res) => {
  try {
    const task = dataStore.getTaskById(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create task
router.post('/', (req, res) => {
  try {
    const { title, description, contactId, dueDate, priority, status } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const task = dataStore.createTask({
      title,
      description,
      contactId,
      dueDate,
      priority: priority || 'medium',
      status: status || 'pending'
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update task
router.put('/:id', (req, res) => {
  try {
    const { title, description, contactId, dueDate, priority, status } = req.body;
    const task = dataStore.updateTask(req.params.id, {
      title,
      description,
      contactId,
      dueDate,
      priority,
      status
    });

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete task
router.delete('/:id', (req, res) => {
  try {
    const deleted = dataStore.deleteTask(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
