import Styles from './header.module.css'
import { BiSearch } from 'react-icons/bi'
import seeklogo from '../../assets/seeklogo.png'
import { FiSun } from 'react-icons/fi'
import { FaDiscord, FaGithub, FaRegCommentDots } from 'react-icons/fa'

const Header = () => {
   return (
      <header className={Styles.header}>
         <div className={Styles.right}><img className={Styles.headerimg} src={seeklogo} alt="icon" /> <h1 className={Styles.h1}>REACT<span className={Styles.spn}>AUTOCOMPLETE</span></h1></div>
         <div className={Styles.left}>
            <div className={Styles.search}><BiSearch /> Search&nbsp; <span className={Styles.mfont}> Ctrl&nbsp;+&nbsp;K</span></div>
            <FaGithub className={Styles.icon} />
            <FaDiscord className={Styles.icon} />
            <FaRegCommentDots className={Styles.icon} />
            <FiSun className={Styles.icon} />
            <select value="" className={Styles.dropdown}>
               <option name="" id="">v10</option>
               <option name="" id="">v11</option>
               <option name="" id="">v11.5</option>
            </select>
         </div>
      </header>
   );
};

export default Header;
