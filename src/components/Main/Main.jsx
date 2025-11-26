import React from 'react'
import {Link} from 'react-router-dom'
import Styles from './main.module.css'
import { FaArrowRight, FaStar } from 'react-icons/fa'
import bg1 from '../../assets/bg1.jpg'
import bg2 from '../../assets/bg2.jpg'
import bg3 from '../../assets/bg3.jpg'
import bg4 from '../../assets/bg4.jpg'
const Main = () => {
  return (
    
       <div className={Styles.content}>
<div className={Styles.first} >
        <h1 className={Styles.header}>The Most Complete UI Suite for <span className={Styles.midcolor}>React.js</span></h1>
        <p className={Styles.para}>Elevate your web applications with PrimeReact's comprehensive suite of customizable, feature-rich UI components. With PrimeReact, turning your development vision into reality has never been easier.</p>
        <div className={Styles.buttons}><Link className={Styles.btn1} to='/autocomplete'>Get Started &nbsp;&nbsp;<FaArrowRight/></Link><Link className={Styles.btn2} to='/autocomplete'>Give Star &nbsp;&nbsp;<FaStar className={Styles.star} /></Link></div>      
    <div>
<h1> Features</h1>
<p>i am a prime react the key features are below</p><h1> Features</h1>
<p>i am a prime react the key features are below</p><h1> Features</h1>
<p>i am a prime react the key features are below</p><h1> Features</h1>
<p>i am a prime react the key features are below</p><h1> Features</h1>
<p>i am a prime react the key features are below</p><h1> Features</h1>
<p>i am a prime react the key features are below</p><h1> Features</h1>
<p>i am a prime react the key features are below</p>
</div>
</div>
<div className={Styles.mid}>
  <div className={Styles.midcard1}>
    <img className={Styles.image} src={bg1} alt="" />
  </div>
  <div className={Styles.midcard2}>
    <img className={Styles.image1} src={bg2} alt="" />
  </div>
  <div className={Styles.midcard3}>
    <img className={Styles.image2} src={bg3} alt="" />
  </div>
</div>
<div className={Styles.last}>
  <div className={Styles.lastcard1}>
<img className={Styles.image3} src={bg4} alt="" />
  </div>
  <div className={Styles.lastcard2}>
<img className={Styles.image4} src={bg1} alt="" />
  </div>
  <div className={Styles.lastcard3}>
<img className={Styles.image5} src={bg3} alt="" />
  </div>
</div>

    </div>
  )
}

export default Main
