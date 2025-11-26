
import Styles from './autocomplete.module.css'
import Header from '../../components/Header/Header'
import SideBar from '../../components/Sidebar/SideBar'
import AutoInput from '../../components/Autoinput/AutoInput'
const AutoComplete = () => {
  return (
    <div className={Styles.wrapper} >
    <Header/>
    <div className={Styles.content}>
      <div className={Styles.sidebar}>
      <SideBar/>
      </div>
      <div className={Styles.maincontent}>
        <AutoInput/>
      </div>
    </div>
    </div>
  )
}

export default AutoComplete
