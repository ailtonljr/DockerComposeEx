import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

function App() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await axios.get(API_URL);
      setContacts(response.data);
    } catch (error) {
      console.error('Error fetching contacts:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email) {
      alert('Name and email are required');
      return;
    }
    try {
      const response = await axios.post(API_URL, { name, email, phone });
      setContacts([...contacts, response.data]);
      // Clear form
      setName('');
      setEmail('');
      setPhone('');
    } catch (error) {
      console.error('Error creating contact:', error);
    }
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', margin: '0 auto', maxWidth: '600px', padding: '20px' }}>
      <h1 style={{ textAlign: 'center' }}>Contact List</h1>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '30px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input 
          type="text" 
          placeholder="Name" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required 
          style={{ padding: '10px', fontSize: '16px' }}
        />
        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
          style={{ padding: '10px', fontSize: '16px' }}
        />
        <input 
          type="text" 
          placeholder="Phone" 
          value={phone} 
          onChange={(e) => setPhone(e.target.value)} 
          style={{ padding: '10px', fontSize: '16px' }}
        />
        <button type="submit" style={{ padding: '10px 15px', fontSize: '16px', cursor: 'pointer', backgroundColor: '#007BFF', color: 'white', border: 'none' }}>
          Add Contact
        </button>
      </form>

      <div>
        <h2 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px' }}>Contacts</h2>
        {contacts.length > 0 ? (
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {contacts.map(contact => (
              <li key={contact.id} style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>
                <strong style={{ display: 'block', fontSize: '18px' }}>{contact.name}</strong>
                <span>{contact.email}</span>
                <br />
                <span>{contact.phone}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p>No contacts found.</p>
        )}
      </div>
    </div>
  );
}

export default App;
