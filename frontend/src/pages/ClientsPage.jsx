import { useEffect, useState } from 'react';
import { clientApi } from '../api';

export default function ClientsPage() {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '' });
  const [editingId, setEditingId] = useState('');
  const [error, setError] = useState('');

  const loadClients = async () => {
    try {
      const res = await clientApi.get('/api/clients');
      setClients(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error loading clients');
    }
  };

  useEffect(() => {
    loadClients();
  }, []);

  const resetForm = () => {
    setForm({ firstName: '', lastName: '', email: '', phone: '' });
    setEditingId('');
  };

  const saveClient = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (editingId) {
        await clientApi.put(`/api/clients/${editingId}`, form);
      } else {
        await clientApi.post('/api/clients', form);
      }

      resetForm();
      loadClients();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving client');
    }
  };

  const onEdit = (client) => {
    setEditingId(client._id);
    setForm({
      firstName: client.firstName,
      lastName: client.lastName,
      email: client.email,
      phone: client.phone
    });
  };

  const onDelete = async (id) => {
    if (!window.confirm('Delete this client?')) {
      return;
    }

    setError('');
    try {
      await clientApi.delete(`/api/clients/${id}`);
      if (editingId === id) {
        resetForm();
      }
      loadClients();
    } catch (err) {
      setError(err.response?.data?.message || 'Error deleting client');
    }
  };

  return (
    <div className="card">
      <h2>Clients</h2>
      <form onSubmit={saveClient}>
        <input
          placeholder="First name"
          value={form.firstName}
          onChange={(e) => setForm({ ...form, firstName: e.target.value })}
        />
        <input
          placeholder="Last name"
          value={form.lastName}
          onChange={(e) => setForm({ ...form, lastName: e.target.value })}
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <button type="submit">{editingId ? 'Update Client' : 'Add Client'}</button>
        {editingId && (
          <button type="button" onClick={resetForm}>
            Cancel Edit
          </button>
        )}
      </form>

      {error && <p className="error">{error}</p>}

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client) => (
            <tr key={client._id}>
              <td>{client.firstName} {client.lastName}</td>
              <td>{client.email}</td>
              <td>{client.phone}</td>
              <td className="actions-cell">
                <button type="button" onClick={() => onEdit(client)}>
                  Edit
                </button>
                <button type="button" onClick={() => onDelete(client._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
