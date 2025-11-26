import React, { useState } from "react";
import styles from "./sidebarcomp.module.css";

function SideBarComp() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button className={styles.openButton} onClick={() => setOpen(true)}>
        ☰ Open Sidebar
      </button>
      {open && (
        <div className={styles.overlay} onClick={() => setOpen(false)}>
          <div
            className={styles.sidebar}
            onClick={(e) => e.stopPropagation()} 
          >
            <h3>My Sidebar</h3>
            <ul>
              <li> Home</li>
              <li> Projects</li>
              <li> Contact</li>
              <li> Settings</li>
            </ul>

            <button className={styles.closeButton} onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default SideBarComp;
