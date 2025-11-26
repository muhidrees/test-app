import React from 'react'
import ToolTipComp from '../TooltipComp/ToolTipComp'
import Styles from './tooltip.module.css'
const ToolTip = () => {
  return (
    <div className={Styles.container} >
  <div className={Styles.content}>
            <div className={Styles.header}>
               <h1>Tooltip</h1>
               <p className={Styles.para}>Tooltip functionality is integrated within various PrimeReact components</p>
            </div>
            <div className={Styles.import}>
               <h2>Import</h2>
               <p className={Styles.para1}><span className={Styles.grass}>import </span>ToolTip <span className={Styles.grass}>from</span>  'their location / ToolTip';</p>
            </div>
            <div className={Styles.import}>
               <h2>Basic</h2>
               <p className={Styles.para}>Form components have built-in support with the tooltip property and customizations like positioning is provided with tooltipOptions.</p>
               <p className={Styles.comp}><ToolTipComp/></p>
               <p className={Styles.para1}><span className={Styles.grass}>Dialog</span> uncompleted <span className={Styles.grass}>Dialog</span></p>
            </div>
            <div className={Styles.import}>
               <h2>Template</h2>
               <p className={Styles.para}>Header and Footer sections allow customization via templating.</p>
               <p className={Styles.para1}> STILL WORKING</p>
            </div>
         </div>
    </div>
  )
}

export default ToolTip
