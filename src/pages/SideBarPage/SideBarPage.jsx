import React from 'react'
import Header from '../../components/Header/Header'
import Sidebar from '../../components/Sidebar/SideBar'
import SideBarComponent from '../../components/SideBarComp/Sidebarcomponent/SideBarComponent'

const SideBarPage = () => {
  return (
     <div  >
    <Header/>
    <div >
      <div >
      <Sidebar/>
      </div>
      <div >
         <SideBarComponent/>
      </div>
    </div>
    </div>
  )
}

export default SideBarPage
