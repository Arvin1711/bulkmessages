import { useState, useEffect } from 'react';
import { Filter, Download, Plus, Search } from 'lucide-react';

const Contacts = () => {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001/api/contacts')
      .then(res => res.json())
      .then(data => setContacts(data))
      .catch(console.error);
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Opted-In': return 'badge-success';
      case 'Pending': return 'badge-warning';
      case 'Opted-Out': return 'badge-danger';
      default: return '';
    }
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1>Contacts</h1>
          <p className="subtitle">Manage and segment your WhatsApp contacts.</p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            <Download size={16} /> Export
          </button>
          <button className="btn-primary">
            <Plus size={16} /> Add Contact
          </button>
        </div>
      </div>

      <div className="content-card">
        <div className="table-toolbar">
          <div className="search-bar">
            <Search size={16} className="search-icon" />
            <input type="text" placeholder="Search by name, number..." />
          </div>
          <button className="btn-secondary">
            <Filter size={16} /> Filters
          </button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th><input type="checkbox" /></th>
                <th>Name</th>
                <th>Phone Number</th>
                <th>Tags</th>
                <th>Opt-in Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map(contact => (
                <tr key={contact.id}>
                  <td><input type="checkbox" /></td>
                  <td style={{ fontWeight: 500, color: '#1e293b' }}>{contact.name}</td>
                  <td style={{ color: '#64748b' }}>{contact.phone}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {contact.tags.map(tag => (
                        <span key={tag} className="tag-badge">{tag}</span>
                      ))}
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge ${getStatusBadge(contact.status)}`}>
                      {contact.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn-text">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="pagination">
          <span>Showing 1 to 5 of 1,248 contacts</span>
          <div className="page-controls">
            <button disabled>Previous</button>
            <button>Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contacts;
