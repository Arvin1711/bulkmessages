import { useState, useEffect } from 'react';
import { Users, Send, CheckCircle, Radio, TrendingUp, TrendingDown, Minus } from 'lucide-react';

const Dashboard = () => {
  const [metrics, setMetrics] = useState({ totalContacts: 0, totalSent: 0, totalBroadcasts: 0 });

  useEffect(() => {
    fetch('http://localhost:3001/api/metrics')
      .then(res => res.json())
      .then(data => setMetrics({
        totalContacts: data.totalContacts || 0,
        totalSent: data.metrics?.totalSent || 0,
        totalBroadcasts: data.metrics?.totalBroadcasts || 0
      }))
      .catch(console.error);
  }, []);

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1>Dashboard Analytics</h1>
          <p className="subtitle">Overview of your WhatsApp campaign performance and lead generation.</p>
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-card content-card">
          <div className="metric-body">
            <div className="metric-icon blue">
              <Users size={20} />
            </div>
            <div className="metric-content">
              <h3>Total Contacts</h3>
              <div className="metric-value">{metrics.totalContacts}</div>
            </div>
          </div>
          <div className="metric-footer success">
            <TrendingUp size={14} /> <span>+12.5% from last week</span>
          </div>
        </div>

        <div className="metric-card content-card">
          <div className="metric-body">
            <div className="metric-icon">
              <Send size={20} />
            </div>
            <div className="metric-content">
              <h3>Messages Sent</h3>
              <div className="metric-value">{metrics.totalSent}</div>
            </div>
          </div>
          <div className="metric-footer success">
            <TrendingUp size={14} /> <span>+8.2% from last week</span>
          </div>
        </div>

        <div className="metric-card content-card">
          <div className="metric-body">
            <div className="metric-icon">
              <CheckCircle size={20} />
            </div>
            <div className="metric-content">
              <h3>Delivery Rate</h3>
              <div className="metric-value">98.2%</div>
            </div>
          </div>
          <div className="metric-footer neutral">
            <Minus size={14} /> <span>0.0% from last week</span>
          </div>
        </div>

        <div className="metric-card content-card">
          <div className="metric-body">
            <div className="metric-icon red">
              <Radio size={20} />
            </div>
            <div className="metric-content">
              <h3>Total Broadcasts</h3>
              <div className="metric-value">{metrics.totalBroadcasts}</div>
            </div>
          </div>
          <div className="metric-footer danger">
            <TrendingDown size={14} /> <span>-2.4% from last week</span>
          </div>
        </div>
      </div>

      <div className="content-card" style={{ marginTop: '0.5rem' }}>
        <h2 style={{ marginBottom: '0.25rem', fontSize: '1.1rem' }}>Recent Activity</h2>
        <p className="subtitle" style={{ marginBottom: '1.5rem' }}>Last messages sent via automation.</p>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Campaign Name</th>
                <th>Target Audience</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: 500 }}>Summer Promo 2026</td>
                <td>Instagram Leads</td>
                <td><span className="status-badge badge-success">Completed</span></td>
                <td>Apr 06, 2026</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 500 }}>Welcome Flow</td>
                <td>Facebook Leads</td>
                <td><span className="status-badge badge-info">Active</span></td>
                <td>Apr 05, 2026</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 500 }}>Re-engagement</td>
                <td>Website Forms</td>
                <td><span className="status-badge badge-warning">Draft</span></td>
                <td>Apr 03, 2026</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
