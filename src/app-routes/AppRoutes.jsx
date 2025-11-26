import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import HomePage from '../pages/Homepage/HomePage'
import AutoComplete from '../pages/autocomplete/AutoComplete'
import ProgressBar from '../pages/progressBar/ProgressBar'
import TooltipPage from '../pages/Tooltippage/TooltipPage'
import DialogPage from '../pages/DialogPage/DialogPage'
import SideBarPage from '../pages/SideBarPage/SideBarPage'
import NotFound from '../pages/NotFound/NotFound'

const AppRoutes = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
         <Route exact path='/' element={<HomePage/>}/>
         <Route exact path='/autocomplete' element={<AutoComplete/>}/>
        <Route exact path='/tooltip' element={<TooltipPage/>}/>
         <Route exact path='/progressbar' element={<ProgressBar/>}/>
         <Route exact path='/dialog' element={<DialogPage/>}/>
         <Route exact path='/sidebar' element={<SideBarPage/>}/>
         <Route exact path='/*' element={<NotFound/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default AppRoutes
