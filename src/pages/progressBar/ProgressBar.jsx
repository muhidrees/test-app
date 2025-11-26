import React from 'react'
import Styles from './progressbar.module.css'
import ProgressBarComp from '../../components/ProgressBarComponent/ProgressBarComp'
import Sidebar from '../../components/Sidebar/SideBar'
import Header from '../../components/Header/Header'
import ProgressHome from '../../components/ProgressHome/ProgressHome'

const ProgressBar = () => {
  return (
    <div className={Styles.wrapper}>
      <Header/>
      <div className={Styles.content}>
         <div className={Styles.sidebar}>
           < Sidebar/>
         </div>
         <div className={Styles.maincontent}>
            <ProgressHome/>
     
         </div>
      </div>
    </div>
  )
}

export default ProgressBar
