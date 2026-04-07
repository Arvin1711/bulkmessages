import { useState } from 'react';
import { Filter, Download } from 'lucide-react';

const MOCK_LEADS = [
  { id: 1, name: 'Alex Johnson', phone: '+1 234 567 8900', source: 'Facebook', status: 'Pending' },
  { id: 2, name: 'Sarah Lee', phone: '+1 987 654 3210', source: 'Instagram', status: 'Messaged' },
  { id: 3, name: 'Michael Chen', phone: '+44 7911 123456', source: 'Website', status: 'Replied' },
  { id: 4, name: 'Emma Davis', phone: '+61 412 345 678', source: 'Facebook', status: 'Pending' },
  { id: 5, name: 'David Smith', phone: '+1 555 123 4567', source: 'Instagram', status: 'Pending' },
];

const Leads = () => {
  const [leads] = useState(MOCK_LEADS);

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Pending': return 'badge-warning';
      case 'Messaged': return 'badge-info';
      case 'Replied': return 'badge-success';
      default: return '';
    }
  };

  return (
    <div style={{ padding: '0 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
        <div>
          <h1>Leads Management</h1>
          <p className="subtitle">View and manage incoming leads from your connected social channels.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn-secondary">
            <Filter size={18} /> Filter
          </button>
          <button className="btn-secondary">
            <Download size={18} /> Export
          </button>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone Number</th>
                <th>Source</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leads.map(lead => (
                <tr key={lead.id}>
                  <td style={{ fontWeight: 500 }}>{lead.name}</td>
                  <td>{lead.phone}</td>
                  <td>
                    <span style={{ 
                      color: lead.source === 'Facebook' ? '#3b82f6' : lead.source === 'Instagram' ? '#ec4899' : '#10b981',
                      fontWeight: 500
                    }}>
                      {lead.source}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${getStatusBadgeClass(lead.status)}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
                      Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Leads;
