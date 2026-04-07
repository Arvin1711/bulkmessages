import { useState } from 'react';
import { Send, Image as ImageIcon, FileText } from 'lucide-react';

const Campaigns = () => {
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleSend = () => {
    if (!message) return;
    setSending(true);
    setProgress(0);
    
    // Simulate sending progress
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setSending(false);
            setMessage('');
          }, 1000);
          return 100;
        }
        return p + 5;
      });
    }, 200);
  };

  return (
    <div style={{ padding: '0 1rem' }}>
      <h1>Campaign Sender</h1>
      <p className="subtitle">Compose your WhatsApp message and securely dispatch it to your selected leads.</p>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Compose Message</h2>
          
          <div className="form-group">
            <label>Target Audience</label>
            <select>
              <option>All Pending Leads (1,054)</option>
              <option>Facebook Leads Only (602)</option>
              <option>Instagram Leads Only (452)</option>
            </select>
          </div>

          <div className="form-group">
            <label>Message Content</label>
            <textarea 
              placeholder="Hi {{name}}, thanks for showing interest in our product..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={{ minHeight: '200px', fontSize: '1rem' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
            <button className="btn-secondary" title="Add Image">
              <ImageIcon size={18} />
            </button>
            <button className="btn-secondary" title="Add Document">
              <FileText size={18} />
            </button>
          </div>

          {sending ? (
            <div style={{ marginTop: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                <span>Sending messages...</span>
                <span>{progress}%</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: `${progress}%`, height: '100%', background: 'var(--accent-primary)', transition: 'width 0.2s linear' }} />
              </div>
            </div>
          ) : (
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={handleSend} disabled={!message}>
              <Send size={20} />
              Start Bulk Campaign
            </button>
          )}
        </div>

        <div className="glass-panel" style={{ padding: '2rem', height: 'fit-content' }}>
          <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Preview</h2>
          <div style={{ 
            background: '#ece5dd', 
            borderRadius: '12px', 
            padding: '1rem', 
            minHeight: '300px',
            position: 'relative'
          }}>
            {/* Fake WhatsApp Header */}
            <div style={{ 
              background: '#075e54', 
              margin: '-1rem -1rem 1rem -1rem', 
              padding: '1rem', 
              borderTopLeftRadius: '12px', 
              borderTopRightRadius: '12px',
              color: 'white',
              fontWeight: 500
            }}>
              Customer Preview
            </div>

            {/* Fake Message Bubble */}
            {message ? (
              <div style={{
                background: '#dcf8c6',
                padding: '0.75rem',
                borderRadius: '8px',
                borderTopRightRadius: 0,
                color: '#303030',
                fontSize: '0.9rem',
                whiteSpace: 'pre-wrap',
                marginLeft: 'auto',
                maxWidth: '85%',
                width: 'fit-content',
                boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
              }}>
                {message.replace('{{name}}', 'Alex')}
              </div>
            ) : (
              <div style={{ textAlign: 'center', color: '#888', marginTop: '3rem', fontSize: '0.875rem' }}>
                Type a message to see preview
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Campaigns;
