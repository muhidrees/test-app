import React from 'react'
import Styles from './progressbarcomp.module.css'
const ProgressBarComp = ({ value }) => {
   const Value = Math.min(100, Math.max(0, value));
   return (
      <div className={Styles.container}>
         <div
            className={Styles.fill}
            style={{ width: `${Value}%` }}
         ></div>
         <span className={Styles.text}>{value}%</span>
      </div>
   )
}

export default ProgressBarComp
