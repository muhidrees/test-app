
import Styles from './tooltip.module.css'
import Header from '../../components/Header/Header'
import Sidebar from '../../components/Sidebar/SideBar'
import ToolTip from '../../components/ToolTip/ToolTip'

const TooltipPage = () => {
  return (
  <div className={Styles.wrapper}>
      <Header/>
      <div className={Styles.content}>
         <div className={Styles.sidebar}>
           < Sidebar/>
         </div>
         <div className={Styles.maincontent}>
            <ToolTip/>
     
         </div>
      </div>
    </div>
  )
}

export default TooltipPage
