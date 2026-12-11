import { useNavigate } from "react-router-dom";
import { PanelRightClose, X } from "lucide-react";

import "../styles/sidebar.scss";
import { useState } from "react";

const Sidebar = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleOpenLink = (route) => {
    navigate(route);
    setOpen(false);
  };

  return (
    <>
      <div className={`panel ${open ? "show_panel" : ""}`} onClick={() => setOpen(false)}>
        <div className={`sidebar ${open ? "open_sidebar" : ""}`} onClick={(e) => e.stopPropagation()}>
          <X className="close_sidebar" onClick={() => setOpen(false)} />

          <div className="header">
            <h1>TaskFlow</h1>
            <input type="text" placeholder="Search task" />
          </div>

          <div className="nav_links">
            <NavLink label="Home" href="/" onClose={handleOpenLink} />
            <NavLink label="Tasks" href="/tasks" onClose={handleOpenLink} />
            <NavLink label="Docs" href="/docs" onClose={handleOpenLink} />
            <NavLink label="Students" href="/students" onClose={handleOpenLink} />
          </div>
        </div>
      </div>

      <div className={`hook ${open ? "close_hook" : ""}`} onClick={() => setOpen(true)}>
        <PanelRightClose />
      </div>
    </>
  );
};

const NavLink = ({ label, href, onClose }) => {
  return (
    <div className="nav_link" onClick={() => onClose(href)}>
      {label}
    </div>
  );
};

export default Sidebar;
