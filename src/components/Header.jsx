import { useState, useRef, useEffect } from 'react';
import { Box, User, LogOut, ChevronDown, Wallet } from 'lucide-react';

const Header = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [orgOpen, setOrgOpen] = useState(false);
  
  const dropdownRef = useRef(null);
  const orgRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
      if (orgRef.current && !orgRef.current.contains(event.target)) {
        setOrgOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="app-header">
      <div className="header-left">
        <div className="brand" style={{ marginRight: '2rem' }}>
          <Box size={24} className="brand-icon" style={{ color: '#21c063' }} />
          <h2>AiSync</h2>
        </div>
        
        <div className="org-selector" ref={orgRef}>
          <div className="org-trigger" onClick={() => setOrgOpen(!orgOpen)}>
            <div className="org-avatar">AC</div>
            <div className="org-info">
              <span className="org-name">Acme Corp</span>
              <span className="org-plan">Pro Plan</span>
            </div>
            <ChevronDown size={14} className="dropdown-icon" />
          </div>
          
          {orgOpen && (
            <div className="dropdown-menu org-menu">
              <button className="dropdown-item active">
                Acme Corp (Pro)
              </button>
              <button className="dropdown-item">
                Global Sales (Trial)
              </button>
              <div className="dropdown-divider"></div>
              <button className="dropdown-item text-primary" style={{ color: '#21c063', fontWeight: 500 }}>
                + Add New Project
              </button>
            </div>
          )}
        </div>
      </div>
      
      <div className="header-right">
        <div className="wallet-pill">
          <Wallet size={16} />
          <span>Balance: ₹ 14,500</span>
          <button className="btn-recharge">Recharge</button>
        </div>
      
        <div className="user-profile" ref={dropdownRef}>
          <div 
            className="profile-trigger" 
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <div className="avatar">
              <User size={16} />
            </div>
            <span className="user-name">Alex Admin</span>
            <ChevronDown size={14} className="dropdown-icon" />
          </div>
          
          {dropdownOpen && (
            <div className="dropdown-menu">
              <div className="dropdown-header">
                <span className="name">Alex Admin</span>
                <span className="email">admin@aisync.io</span>
              </div>
              <div className="dropdown-divider"></div>
              <button className="dropdown-item">
                <User size={14} /> Profile Settings
              </button>
              <button className="dropdown-item danger">
                <LogOut size={14} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
