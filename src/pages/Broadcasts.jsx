import { useState } from 'react';
import { Send, FileText, CheckCircle } from 'lucide-react';
import CustomSelect from '../components/CustomSelect';

const SEGMENT_OPTIONS = [
  { value: '', label: 'All Opted-in Contacts (~1.2k)' },
  { value: 'VIP', label: 'Tag: VIP (~240)' }
];

const TEMPLATE_OPTIONS = [
  { value: 'summer_promo', label: 'summer_promo_v1 (Marketing)' },
  { value: 'welcome_msg', label: 'welcome_msg (Utility)' }
];

const Broadcasts = () => {
  const [template, setTemplate] = useState('');
  const [targetSegment, setTargetSegment] = useState('');
  const [sending, setSending] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleSend = async () => {
    if (!template) return;
    setSending(true);
    setProgress(15);

    try {
      const response = await fetch('http://localhost:3001/api/broadcast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ template, targetSegment })
      });

      const data = await response.json();

      setProgress(100);
      setTimeout(() => {
        setSending(false);
        setTemplate('');
        alert(data.message || data.error);
      }, 500);

    } catch (err) {
      console.error(err);
      setSending(false);
      alert('Failed to send broadcast. Server might be down.');
    }
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1>Create Broadcast</h1>
          <p className="subtitle">Trigger a WhatsApp template message campaign to your filtered contacts.</p>
        </div>
      </div>

      <div className="split-layout">
        <div className="content-card fill-height">
          <div className="setup-steps">

            <div className="step-block">
              <div className="step-header">
                <div className="step-number">1</div>
                <h3>Broadcast Details</h3>
              </div>
              <div className="form-group row-layout">
                <div className="input-block">
                  <label>Campaign Name *</label>
                  <input type="text" placeholder="e.g., Summer Sale 2026 Promo" />
                </div>
                <div className="input-block">
                  <label>Target Segment</label>
                  <CustomSelect
                    value={targetSegment}
                    onChange={(val) => setTargetSegment(val)}
                    options={SEGMENT_OPTIONS}
                    placeholder="Select Audience Segment"
                  />
                </div>
              </div>
            </div>

            <div className="step-divider"></div>

            <div className="step-block">
              <div className="step-header">
                <div className="step-number">2</div>
                <h3>Select Template Message</h3>
              </div>
              <div className="form-group">
                <label>Approved Templates</label>
                <CustomSelect
                  value={template}
                  onChange={(val) => setTemplate(val)}
                  options={TEMPLATE_OPTIONS}
                  placeholder="Select a template..."
                />
                <small className="help-text">Only pre-approved WhatsApp templates can be used for broadcasts.</small>
              </div>
            </div>

          </div>

          <div className="actions-footer">
            {sending ? (
              <div className="progress-container">
                <div className="progress-info">
                  <span>Launching Broadcast...</span>
                  <span>{progress}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                </div>
              </div>
            ) : (
              <button
                className="btn-primary large"
                onClick={handleSend}
                disabled={!template}
              >
                <Send size={18} /> Send Broadcast Now
              </button>
            )}
          </div>
        </div>

        {/* Live Preview Panel */}
        <div className="content-card preview-panel">
          <h3>Message Preview</h3>
          <div className="whatsapp-mockup">
            <div className="wa-header">
              <div className="wa-avatar">AC</div>
              <div className="wa-info">
                <strong>Acme Corp</strong>
                <span>Official Business Account</span>
              </div>
            </div>
            <div className="wa-body">
              {template === 'summer_promo' ? (
                <div className="wa-msg blob">
                  Hello {"{{1}}"}! 🌟<br /><br />
                  Our massive Summer Promo is finally here! Get up to 50% OFF on all premium subscriptions. Limited time offer.<br /><br />
                  Click the button below to claim your discount.
                  <div className="wa-button">Claim Offer</div>
                </div>
              ) : template === 'welcome_msg' ? (
                <div className="wa-msg blob">
                  Welcome {"{{1}}"}! 🎉<br /><br />
                  Thanks for subscribing to Acme Corp updates. We will send you important announcements here.
                  <span className="wa-time">10:42 AM</span>
                  <div className="wa-button">Visit Website</div>
                  <div className="wa-button">Opt Out</div>
                </div>
              ) : (
                <div className="wa-empty">Select a template to preview.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Broadcasts;
