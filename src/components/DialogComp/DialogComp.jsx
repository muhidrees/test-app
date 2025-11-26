import React from 'react'
import Styles from './dialogcomp.module.css'
import Dialog from '../Dialog/Dialog'
const DialogComp = () => {
  return (
    <div className={Styles.container} >
  <div className={Styles.content}>
            <div className={Styles.header}>
               <h1>Dialog</h1>
               <p className={Styles.para}>Dialog is a container to display content in an overlay window</p>
            </div>
            <div className={Styles.import}>
               <h2>Import</h2>
               <p className={Styles.para1}><span className={Styles.grass}>import </span>Dialog <span className={Styles.grass}>from</span>  'their location / Dialog';</p>
            </div>
            <div className={Styles.import}>
               <h2>Basic</h2>
               <p className={Styles.para}>Dialog is used as a container and visibility is controlled with a binding to visible and onHide event callback. Dialogs are draggable and resizable by default.</p>
               <p className={Styles.comp}><Dialog/></p>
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

export default DialogComp
