import React from 'react'
import Styles from './sidebarcomponent.module.css'
import SideBarComp from '../SideBarComp'
const SideBarComponent = () => {
  return (
      <div className={Styles.container} >
  <div className={Styles.content}>
            <div className={Styles.header}>
               <h1>SideBar</h1>
               <p className={Styles.para}>Sidebar, also known as Drawer, is a container component displayed as an overlay.</p>
            </div>
            <div className={Styles.import}>
               <h2>Import</h2>
               <p className={Styles.para1}><span className={Styles.grass}>import </span>SideBar <span className={Styles.grass}>from</span>  'their location / SideBar';</p>
            </div>
            <div className={Styles.import}>
               <h2>Basic</h2>
               <p className={Styles.para}>Sidebar is used as a container and visibility is controlled with a binding to visible and onHide event callback.</p>
               <p className={Styles.comp}><SideBarComp/></p>
               <p className={Styles.para1}><span className={Styles.grass}>SideBar</span> uncompleted <span className={Styles.grass}>SideBar</span></p>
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

export default SideBarComponent
