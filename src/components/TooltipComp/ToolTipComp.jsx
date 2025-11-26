import React, { useState } from "react";
import styles from "./tooltipcomp.module.css";

function ToolTipComp() {
  const [visible, setVisible] = useState(false);

  return (
    <div
      className={styles.tooltipContainer}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      <button className={styles.tooltipButton}>Hover Me</button>

      {visible && (
        <div className={styles.tooltipBox} >
         i am web developer
          <span className={styles.arrow} />
        </div>
      )}
    </div>
  );
}

export default ToolTipComp;
