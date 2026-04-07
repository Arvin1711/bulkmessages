import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, MessageSquare, Users, Radio, FileText, Blocks, ChevronLeft, ChevronRight } from 'lucide-react';

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <nav className="nav-links">
        <NavLink to="/" end title="Dashboard">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/live-chat" title="Live Chat">
          <MessageSquare size={20} />
          <span>Live Chat</span>
        </NavLink>
        <NavLink to="/contacts" title="Contacts">
          <Users size={20} />
          <span>Contacts</span>
        </NavLink>
        <NavLink to="/broadcasts" title="Broadcasts">
          <Radio size={20} />
          <span>Broadcasts</span>
        </NavLink>
        <NavLink to="/templates" title="Template Messages">
          <FileText size={20} />
          <span>Template Messages</span>
        </NavLink>
        <NavLink to="/integrations" title="Integrations">
          <Blocks size={20} />
          <span>Integrations</span>
        </NavLink>
      </nav>
      
      <div className="sidebar-footer">
        <div className="whatsapp-status" title="API Connected">
          <div className="status-dot online"></div>
          <span className="status-text">API Connected</span>
        </div>
        <button 
          className="collapse-toggle" 
          onClick={() => setIsCollapsed(!isCollapsed)}
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
