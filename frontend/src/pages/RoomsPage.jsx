import { useEffect, useState } from 'react';
import { roomApi } from '../api';

export default function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({ number: '', type: 'single', price: '' });
  const [editingId, setEditingId] = useState('');
  const [error, setError] = useState('');

  const loadRooms = async () => {
    try {
      const res = await roomApi.get('/api/rooms');
      setRooms(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error loading rooms');
    }
  };

  useEffect(() => {
    loadRooms();
  }, []);

  const resetForm = () => {
    setForm({ number: '', type: 'single', price: '' });
    setEditingId('');
  };

  const saveRoom = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const payload = { ...form, price: Number(form.price) };

      if (editingId) {
        await roomApi.put(`/api/rooms/${editingId}`, payload);
      } else {
        await roomApi.post('/api/rooms', payload);
      }

      resetForm();
      loadRooms();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving room');
    }
  };

  const onEdit = (room) => {
    setEditingId(room._id);
    setForm({ number: room.number, type: room.type, price: String(room.price) });
  };

  const onDelete = async (id) => {
    if (!window.confirm('Delete this room?')) {
      return;
    }

    setError('');
    try {
      await roomApi.delete(`/api/rooms/${id}`);
      if (editingId === id) {
        resetForm();
      }
      loadRooms();
    } catch (err) {
      setError(err.response?.data?.message || 'Error deleting room');
    }
  };

  return (
    <div className="card">
      <h2>Rooms</h2>
      <form onSubmit={saveRoom}>
        <input
          placeholder="Room number"
          value={form.number}
          onChange={(e) => setForm({ ...form, number: e.target.value })}
        />
        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option value="single">Single</option>
          <option value="double">Double</option>
          <option value="suite">Suite</option>
          <option value="family">Family</option>
        </select>
        <input
          placeholder="Price"
          type="number"
          min="0"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <button type="submit">{editingId ? 'Update Room' : 'Add Room'}</button>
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
            <th>Number</th>
            <th>Type</th>
            <th>Price</th>
            <th>Available</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rooms.map((room) => (
            <tr key={room._id}>
              <td>{room.number}</td>
              <td>{room.type}</td>
              <td>{room.price}</td>
              <td>{room.isAvailable ? 'Yes' : 'No'}</td>
              <td className="actions-cell">
                <button type="button" onClick={() => onEdit(room)}>
                  Edit
                </button>
                <button type="button" onClick={() => onDelete(room._id)}>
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
