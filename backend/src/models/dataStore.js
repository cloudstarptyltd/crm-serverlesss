// In-memory data store for development
// In production, this would be replaced with DynamoDB or another database

const { v4: uuidv4 } = require('uuid');

class DataStore {
  constructor() {
    this.contacts = [];
    this.deals = [];
    this.tasks = [];
    this.initializeSampleData();
  }

  initializeSampleData() {
    // Sample contacts
    this.contacts = [
      {
        id: uuidv4(),
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '+1-555-0101',
        company: 'Acme Corp',
        position: 'CEO',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: uuidv4(),
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane.smith@example.com',
        phone: '+1-555-0102',
        company: 'TechStart Inc',
        position: 'CTO',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];

    // Sample deals
    this.deals = [
      {
        id: uuidv4(),
        title: 'Enterprise License - Acme Corp',
        contactId: this.contacts[0].id,
        amount: 50000,
        stage: 'Negotiation',
        probability: 75,
        expectedCloseDate: '2025-12-31',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];

    // Sample tasks
    this.tasks = [
      {
        id: uuidv4(),
        title: 'Follow up with John Doe',
        description: 'Discuss contract terms and pricing',
        contactId: this.contacts[0].id,
        dueDate: '2025-11-01',
        priority: 'high',
        status: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
  }

  // Contacts methods
  getAllContacts() {
    return this.contacts;
  }

  getContactById(id) {
    return this.contacts.find(c => c.id === id);
  }

  createContact(contactData) {
    const contact = {
      id: uuidv4(),
      ...contactData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.contacts.push(contact);
    return contact;
  }

  updateContact(id, contactData) {
    const index = this.contacts.findIndex(c => c.id === id);
    if (index === -1) return null;

    this.contacts[index] = {
      ...this.contacts[index],
      ...contactData,
      id,
      updatedAt: new Date().toISOString()
    };
    return this.contacts[index];
  }

  deleteContact(id) {
    const index = this.contacts.findIndex(c => c.id === id);
    if (index === -1) return false;

    this.contacts.splice(index, 1);
    return true;
  }

  // Deals methods
  getAllDeals() {
    return this.deals;
  }

  getDealById(id) {
    return this.deals.find(d => d.id === id);
  }

  createDeal(dealData) {
    const deal = {
      id: uuidv4(),
      ...dealData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.deals.push(deal);
    return deal;
  }

  updateDeal(id, dealData) {
    const index = this.deals.findIndex(d => d.id === id);
    if (index === -1) return null;

    this.deals[index] = {
      ...this.deals[index],
      ...dealData,
      id,
      updatedAt: new Date().toISOString()
    };
    return this.deals[index];
  }

  deleteDeal(id) {
    const index = this.deals.findIndex(d => d.id === id);
    if (index === -1) return false;

    this.deals.splice(index, 1);
    return true;
  }

  // Tasks methods
  getAllTasks() {
    return this.tasks;
  }

  getTaskById(id) {
    return this.tasks.find(t => t.id === id);
  }

  createTask(taskData) {
    const task = {
      id: uuidv4(),
      ...taskData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.tasks.push(task);
    return task;
  }

  updateTask(id, taskData) {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) return null;

    this.tasks[index] = {
      ...this.tasks[index],
      ...taskData,
      id,
      updatedAt: new Date().toISOString()
    };
    return this.tasks[index];
  }

  deleteTask(id) {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) return false;

    this.tasks.splice(index, 1);
    return true;
  }
}

// Singleton instance
const dataStore = new DataStore();

module.exports = dataStore;
