import { useState } from 'react';
import { Save, Key, Globe } from 'lucide-react';

const Settings = () => {
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ padding: '0 1rem', maxWidth: '800px' }}>
      <h1>Settings & Integrations</h1>
      <p className="subtitle">Configure your API keys to connect WhatsApp Business and Social channels.</p>

      <form onSubmit={handleSave}>
        <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <Key size={24} style={{ color: 'var(--accent-primary)' }} />
            <h2 style={{ fontSize: '1.25rem' }}>WhatsApp Business API</h2>
          </div>
          
          <div className="form-group">
            <label>Phone Number ID</label>
            <input type="text" placeholder="e.g. 104593849583" defaultValue="1045938392019" />
          </div>
          <div className="form-group">
            <label>WhatsApp Business Account ID</label>
            <input type="text" placeholder="e.g. 1092837465" defaultValue="1092837465839" />
          </div>
          <div className="form-group">
            <label>Permanent Access Token</label>
            <input type="password" placeholder="EAAG..." defaultValue="EAAG..." />
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <Globe size={24} style={{ color: '#3b82f6' }} />
            <h2 style={{ fontSize: '1.25rem' }}>Social Media Webhooks</h2>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
            To receive leads automatically, configure these webhooks in your Meta App Dashboard.
          </p>
          
          <div className="form-group">
            <label>Webhook Callback URL</label>
            <input type="text" readOnly value="https://api.bulksync.io/webhooks/meta/v1" />
          </div>
          <div className="form-group">
            <label>Verify Token</label>
            <input type="text" readOnly value="blksync_v1_0a9b8c7d6e5" />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button type="submit" className="btn-primary">
            <Save size={20} />
            Save Configurations
          </button>
          {saved && <span style={{ color: 'var(--accent-primary)', fontWeight: 500 }}>Settings saved successfully!</span>}
        </div>
      </form>
    </div>
  );
};

export default Settings;
