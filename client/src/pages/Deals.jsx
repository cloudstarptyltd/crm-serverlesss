import { useEffect, useState } from 'react';
import { dealsAPI, contactsAPI } from '../services/api';
import './Deals.css';

function Deals() {
  const [deals, setDeals] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingDeal, setEditingDeal] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    contactId: '',
    amount: '',
    stage: 'Prospecting',
    probability: '',
    expectedCloseDate: '',
  });

  const stages = ['Prospecting', 'Qualification', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost'];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [dealsRes, contactsRes] = await Promise.all([
        dealsAPI.getAll(),
        contactsAPI.getAll(),
      ]);
      setDeals(dealsRes.data);
      setContacts(contactsRes.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to load deals');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const dealData = {
        ...formData,
        amount: parseFloat(formData.amount),
        probability: formData.probability ? parseInt(formData.probability) : undefined,
      };

      if (editingDeal) {
        await dealsAPI.update(editingDeal.id, dealData);
      } else {
        await dealsAPI.create(dealData);
      }
      setShowForm(false);
      setEditingDeal(null);
      resetForm();
      fetchData();
    } catch (err) {
      console.error('Error saving deal:', err);
      alert('Failed to save deal');
    }
  };

  const handleEdit = (deal) => {
    setEditingDeal(deal);
    setFormData({
      title: deal.title,
      contactId: deal.contactId || '',
      amount: deal.amount.toString(),
      stage: deal.stage,
      probability: deal.probability?.toString() || '',
      expectedCloseDate: deal.expectedCloseDate || '',
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this deal?')) {
      try {
        await dealsAPI.delete(id);
        fetchData();
      } catch (err) {
        console.error('Error deleting deal:', err);
        alert('Failed to delete deal');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      contactId: '',
      amount: '',
      stage: 'Prospecting',
      probability: '',
      expectedCloseDate: '',
    });
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingDeal(null);
    resetForm();
  };

  const getContactName = (contactId) => {
    const contact = contacts.find((c) => c.id === contactId);
    return contact ? `${contact.firstName} ${contact.lastName}` : 'N/A';
  };

  if (loading) return <div className="loading">Loading deals...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="deals-page">
      <div className="page-header">
        <h1>Deals</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          + Add Deal
        </button>
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={handleCancel}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editingDeal ? 'Edit Deal' : 'New Deal'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Contact</label>
                <select
                  value={formData.contactId}
                  onChange={(e) =>
                    setFormData({ ...formData, contactId: e.target.value })
                  }
                >
                  <option value="">Select a contact</option>
                  {contacts.map((contact) => (
                    <option key={contact.id} value={contact.id}>
                      {contact.firstName} {contact.lastName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Amount *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.amount}
                    onChange={(e) =>
                      setFormData({ ...formData, amount: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Probability (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={formData.probability}
                    onChange={(e) =>
                      setFormData({ ...formData, probability: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Stage *</label>
                  <select
                    value={formData.stage}
                    onChange={(e) =>
                      setFormData({ ...formData, stage: e.target.value })
                    }
                    required
                  >
                    {stages.map((stage) => (
                      <option key={stage} value={stage}>
                        {stage}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Expected Close Date</label>
                  <input
                    type="date"
                    value={formData.expectedCloseDate}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        expectedCloseDate: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingDeal ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="deals-list">
        {deals.length === 0 ? (
          <p className="no-data">No deals yet. Add your first deal!</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Contact</th>
                <th>Amount</th>
                <th>Stage</th>
                <th>Probability</th>
                <th>Close Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {deals.map((deal) => (
                <tr key={deal.id}>
                  <td>{deal.title}</td>
                  <td>{getContactName(deal.contactId)}</td>
                  <td>${deal.amount.toLocaleString()}</td>
                  <td>
                    <span className={`badge badge-${deal.stage.toLowerCase().replace(' ', '-')}`}>
                      {deal.stage}
                    </span>
                  </td>
                  <td>{deal.probability ? `${deal.probability}%` : '-'}</td>
                  <td>{deal.expectedCloseDate || '-'}</td>
                  <td>
                    <button
                      className="btn-icon"
                      onClick={() => handleEdit(deal)}
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button
                      className="btn-icon"
                      onClick={() => handleDelete(deal.id)}
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Deals;
