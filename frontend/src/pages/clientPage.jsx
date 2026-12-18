import "./clients.css";
import { useState, useEffect } from "react";
import { getClients, deleteClient } from "../api/clients";
import { Mail, Phone, Trash2 } from "lucide-react";
import CreateClient from "./CreateClient";


export default function Clients() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadClients() {
      try {
        const response = await getClients();
        setClients(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    }
    loadClients();
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete?")) //clicking cancel exits early
      return;
    try{
      await deleteClient(id); //sends DELETE /api/clients/:id
      setClients((prev) => prev.filter((c) => id !== c._id)); // compares id that was passed w/ current. keeps what doesnt match
    } catch (err) {
      setError(err.response?.data?.message || err.message); // ?- optional chaining; shows backend 409 message
    }
  }

  return (
    <div className="app">
      <header className="page-header">
        <h1>Clients</h1>
        <p className="page-subtitle">Browse all clients</p>
        <button type="submit">Add New Client</button>
      </header>

      <main className="clients-container">
        <CreateClient/>
        {/* {error && } */}
        {clients.map((client) => (
          <div key={client._id} className="client-card">
            <div className="client-avatar">
              {client.firstName[0]}
              {client.lastName[0]}
            </div>
            <div>
              <p className="client-name">
                {client.firstName} {client.lastName}
              </p>
              <p className="client-detail">
                <Mail size={14} /> {client.email}
              </p>
              <p className="client-detail">
                <Phone size={14} /> {client.phone}
              </p>

              <button className="delete-bttn" 
              onClick={() => handleDelete(client._id)}> 
                <Trash2 size={16} /> Delete
              </button>
              
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
