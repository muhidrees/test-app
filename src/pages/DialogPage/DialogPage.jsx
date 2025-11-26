import React from 'react'
import DialogComp from '../../components/DialogComp/DialogComp'
import Header from '../../components/Header/Header'
import Sidebar from '../../components/Sidebar/SideBar'

const DialogPage = () => {
  return (
     <div  >
    <Header/>
    <div >
      <div >
      <Sidebar/>
      </div>
      <div >
         <DialogComp/>
      </div>
    </div>
    </div>
  )
}

export default DialogPage
