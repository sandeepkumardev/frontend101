import { Link } from "react-router-dom";
import { PanelRightClose, X } from "lucide-react";

import "../styles/sidebar.scss";
import { useState } from "react";

const Sidebar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className={`sidebar ${open ? "open_sidebar" : ""}`}>
        <X className="close_sidebar" onClick={() => setOpen(false)} />

        <div className="header">
          <h1>TaskFlow</h1>
          <input type="text" placeholder="Search task" />
        </div>

        <div className="nav_links">
          <Link to="/">
            <div className="nav_link">Home</div>
          </Link>
          <Link to="/tasks">
            <div className="nav_link">Tasks</div>
          </Link>
          <Link to="/docs">
            <div className="nav_link">Docs</div>
          </Link>
          <Link to="/students">
            <div className="nav_link">Students</div>
          </Link>
        </div>
      </div>

      <div className={`hook ${open ? "close_hook" : ""}`} onClick={() => setOpen(true)}>
        <PanelRightClose />
      </div>
    </>
  );
};

export default Sidebar;
