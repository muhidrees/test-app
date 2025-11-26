import React from 'react'
import Styles from './progresshome.module.css'
import ProgressBarComp from '../ProgressBarComponent/ProgressBarComp'
import Dialog from '../Dialog/Dialog'
import SideBarComp from '../SideBarComp/SideBarComp'
const ProgressHome = () => {
   return (
      <div className={Styles.container}>
         <div className={Styles.content}>
            <div className={Styles.header}>
               <h1>Progress Bar</h1>
               <p className={Styles.para}>ProgressBar is a process status indicator</p>
            </div>
            <div className={Styles.import}>
               <h2>Import</h2>
               <p className={Styles.para1}><span className={Styles.grass}>import </span>ProgressBar <span className={Styles.grass}>from</span>  'primereact / progressbar';</p>
            </div>
            <div className={Styles.import}>
               <h2>Basic</h2>
               <p className={Styles.para}> ProgressBar is used with the value property.</p>
               <p className={Styles.comp}><ProgressBarComp value={50}/></p>
               <p className={Styles.para1}><span className={Styles.grass}>ProgressBar</span> value=50 <span className={Styles.grass}>ProgressBar</span></p>
            </div>
            <div className={Styles.import}>
               <h2>Dynamic</h2>
               <p className={Styles.para}>Value is reactive so updating it dynamically changes the bar as well.</p>
               <p className={Styles.para1}> STILL WORKING</p>
               <Dialog/>
               <SideBarComp/>
            </div>
         </div>
      </div>
   )
}

export default ProgressHome
