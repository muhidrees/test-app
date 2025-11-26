import { useState } from 'react'
import Styles from './sidebar.module.css'
import {  FaBars, FaChevronDown, FaCompass,FaCube,FaEye,FaHeart,FaHome, FaPalette, FaPen, FaStar } from 'react-icons/fa'
const Sidebar = () => {
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };
  return (
    <div className={Styles.container}>
      <div>
        <button className={Styles.btn} onClick={() => toggleMenu("gettingStarted")}>
          <div className={Styles.md}>
             <FaHome className={Styles.ico}/>
             <div className={Styles.mdchild}>
              <h3>Getting Started</h3>
               <FaChevronDown/>
             </div>
              </div>
        </button>
        {openMenu === "gettingStarted" && (
          <ul className={Styles.list}>
            <a  href='#installation'  className={Styles.listitem}>Installation</a>
            <a href='#configuration' className={Styles.listitem}>Configuration</a>
            <a href='#playground' className={Styles.listitem}>Playground</a>
          </ul>
        )}
      </div>
      <section>
        <button
          onClick={() => toggleMenu("components")}
          className={Styles.btn}
        >
          <div className={Styles.md}>
            <FaCompass className={Styles.ico} /> 
            <div className={Styles.mdchild}>
            <h3>Components</h3>  <FaChevronDown/>
            </div>
            </div>
        </button>
        {openMenu === "components" && (  
          <ul className={Styles.list}>
            <a className={Styles.listitem} href='#installation'>Button</a>
            <a className={Styles.listitem} href='#installation'>Card</a>
            <a className={Styles.listitem} href='#installation'>Modal</a>
          </ul>
        )}
      </section>
      <section>
        <button
          onClick={() => toggleMenu("theming")}
          className={Styles.btn}>
          <div className={Styles.md}>
            <FaPalette className={Styles.ico} />
            <div className={Styles.mdchild}>
            <h3>Theming</h3> 
            <FaChevronDown />
            </div>
            </div>
        </button>
        {openMenu === "theming" && (
          <ul className={Styles.list}>
            <a href='#installation' className={Styles.listitem}>Light</a>
            <a href='#installation' className={Styles.listitem}>Dark</a>
          </ul>
        )}
      </section>
      <section className={Styles.linkcontainer}>
        <a href='#installation' className={Styles.linkitem}>
          <div className={Styles.ms}> 
            <FaCube className={Styles.ico} />
            <h4>Pass Through</h4>
            </div>
        </a>
         <a href='#installation' className={Styles.linkitem}>
          <div className={Styles.ms}> 
            <FaCube className={Styles.ico} />
            <h4>Pass Through</h4>
            </div>
        </a>
         <a href='#installation' className={Styles.linkitem}>
          <div className={Styles.ms}> 
            <FaCube className={Styles.ico} />
            <h4>Pass Through</h4>
            </div>
        </a>
      </section>
        <section>
        <button className={Styles.btn} onClick={() => toggleMenu("notes")}>
          <div className={Styles.md}>
             <FaPen className={Styles.ico} />
             <div className={Styles.mdchild}>
              <h3>Notes</h3>  <FaChevronDown/>
             </div>
             </div>
        </button>
        {openMenu === "notes" && (
          <ul className={Styles.list}>
            <a href='#installation' className={Styles.listitem}>color</a>
            <a href='#installation' className={Styles.listitem}>Background</a>
          </ul>
        )}
        </section>
          <button className={Styles.btn}>
          <div className={Styles.md}>
             <FaEye className={Styles.ico} />
          <div className={Styles.mdchild}>
              <h3>Getting Started</h3>  <FaChevronDown />
             </div>
              </div>

        </button>
          <button className={Styles.btn}>
          <div className={Styles.md}>
             <FaBars className={Styles.ico} />
              <div className={Styles.mdchild}>
              <h3>Getting Started</h3>  <FaChevronDown />
             </div>
              </div>

        </button>
          <button className={Styles.btn}>
          <div className={Styles.md}>
             <FaStar className={Styles.ico} />
              <div className={Styles.mdchild}>
              <h3>Getting Started</h3>  <FaChevronDown />
             </div>
              </div>

        </button>
          <button className={Styles.btn}>
          <div className={Styles.md}> 
            <FaHeart className={Styles.ico} /> 
            <div className={Styles.mdchild}>
              <h3>Getting Started</h3>  <FaChevronDown />
             </div>
            </div>

        </button>
        <button className={Styles.btn}>
          <div className={Styles.md}> 
            <FaHeart className={Styles.ico} /> 
            <div className={Styles.mdchild}>
              <h3>Getting Started</h3><FaChevronDown />
             </div>
            </div>
        </button>
                  <button className={Styles.btn}>
          <div className={Styles.md}> 
            <FaHeart className={Styles.ico} /> 
            <div className={Styles.mdchild}>
              <h3>Getting Started</h3>  <FaChevronDown />
             </div>
            </div>

        </button>
                  <button className={Styles.btn}>
          <div className={Styles.md}> 
            <FaHeart className={Styles.ico} /> 
            <div className={Styles.mdchild}>
              <h3>Getting Started</h3>  <FaChevronDown />
             </div>
            </div>

        </button>
                  <button className={Styles.btn}>
          <div className={Styles.md}> 
            <FaHeart className={Styles.ico} /> 
            <div className={Styles.mdchild}>
              <h3>Getting Started</h3>  <FaChevronDown />
             </div>
            </div>

        </button>
    


    </div>

  )
}

export default Sidebar
