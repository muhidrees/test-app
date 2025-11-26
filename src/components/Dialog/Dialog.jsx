import React, { useState } from "react";
import styles from "./Dialog.module.css";

function Dialog() {
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.container}>
      <button className={styles.openButton} onClick={() => setOpen(true)}>
        Open Dialog
      </button>

      {open && (
        <div className={styles.overlay}>
          <div className={styles.dialogBox}>
            <h3>Dialog Box</h3>
            <p>This is a simple dialog .</p>
            <button className={styles.closeButton} onClick={() => setOpen(false)}>
              X
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dialog;
