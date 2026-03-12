import { useEffect, useState } from 'react';
import { clientApi, reservationApi, roomApi } from '../api';

export default function ReservationsPage() {
  const [reservations, setReservations] = useState([]);
  const [clients, setClients] = useState([]);
  const [allRooms, setAllRooms] = useState([]);
  const [availableRooms, setAvailableRooms] = useState([]);
  const [form, setForm] = useState({ clientId: '', roomId: '', startDate: '', endDate: '' });
  const [error, setError] = useState('');

  const loadClientsAndRooms = async () => {
    try {
      const [clientsRes, allRoomsRes, availableRoomsRes] = await Promise.all([
        clientApi.get('/api/clients'),
        roomApi.get('/api/rooms'),
        roomApi.get('/api/rooms/available')
      ]);
      setClients(clientsRes.data || []);
      setAllRooms(allRoomsRes.data || []);
      setAvailableRooms(availableRoomsRes.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Error loading clients/rooms');
    }
  };

  const loadReservations = async () => {
    try {
      const res = await reservationApi.get('/api/reservations');
      setReservations(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error loading reservations');
    }
  };

  useEffect(() => {
    loadReservations();
    loadClientsAndRooms();
  }, []);

  const addReservation = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await reservationApi.post('/api/reservations', form);
      setForm({ clientId: '', roomId: '', startDate: '', endDate: '' });
      loadReservations();
      loadClientsAndRooms();
    } catch (err) {
      setError(err.response?.data?.message || 'Error creating reservation');
    }
  };

  const action = async (id, endpoint) => {
    try {
      await reservationApi.patch(`/api/reservations/${id}/${endpoint}`);
      loadReservations();
      loadClientsAndRooms();
    } catch (err) {
      setError(err.response?.data?.message || 'Action failed');
    }
  };

  const getClientLabel = (id) => {
    const client = clients.find((item) => item._id === id);
    return client ? `${client.firstName} ${client.lastName}` : id;
  };

  const getRoomLabel = (id) => {
    const room = allRooms.find((item) => item._id === id);
    return room ? `${room.number} - ${room.type}` : id;
  };

  return (
    <div className="card">
      <h2>Reservations</h2>
      <form onSubmit={addReservation}>
        <select
          value={form.clientId}
          onChange={(e) => setForm({ ...form, clientId: e.target.value })}
        >
          <option value="">Select client</option>
          {clients.map((client) => (
            <option key={client._id} value={client._id}>
              {client.firstName} {client.lastName} ({client.email})
            </option>
          ))}
        </select>
        <select
          value={form.roomId}
          onChange={(e) => setForm({ ...form, roomId: e.target.value })}
        >
          <option value="">Select available room</option>
          {availableRooms.map((room) => (
            <option key={room._id} value={room._id}>
              {room.number} - {room.type} - {room.price} MAD
            </option>
          ))}
        </select>
        <input
          type="date"
          value={form.startDate}
          onChange={(e) => setForm({ ...form, startDate: e.target.value })}
        />
        <input
          type="date"
          value={form.endDate}
          onChange={(e) => setForm({ ...form, endDate: e.target.value })}
        />
        <button type="submit">Reserve Room</button>
      </form>

      {error && <p className="error">{error}</p>}

      <table>
        <thead>
          <tr>
            <th>Client</th>
            <th>Room</th>
            <th>Start</th>
            <th>End</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {reservations.map((item) => (
            <tr key={item._id}>
              <td>{getClientLabel(item.clientId)}</td>
              <td>{getRoomLabel(item.roomId)}</td>
              <td>{new Date(item.startDate).toLocaleDateString()}</td>
              <td>{new Date(item.endDate).toLocaleDateString()}</td>
              <td>{item.status}</td>
              <td className="actions-cell">
                <button onClick={() => action(item._id, 'check-in')}>Check-in</button>
                <button onClick={() => action(item._id, 'check-out')}>Check-out</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
