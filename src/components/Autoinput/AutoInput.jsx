import React from 'react'
import Styles from './AutoInput.module.css'
const AutoInput = () => {
  return (
    <div className={Styles.container}>
      <div className={Styles.header}>
      <h1 className={Styles.hd1}>Installation</h1>
      <p className={Styles.para}>PrimeReact is a rich set of open source UI components for React.</p>
      </div>
      <div className={Styles.section1}>
        <h2 className={Styles.sec1h}>Download</h2>
        <p className={Styles.sec1para1}>PrimeReact is available for download at <span>npm.</span> </p>
        <div  className={Styles.sec1cd}>
          <div className={Styles.flex}>
          <p className={Styles.sec1para2}>/ / with npm</p>
          <p className={Styles.sec1para3}>npm install primereact</p>
          </div>
          <div className={Styles.flex}>
          <p className={Styles.sec1para2}> / / with yarn</p>
          <p className={Styles.sec1para5}>yarn add primereact</p>
          </div>
        </div>
      </div>
        <div  className={Styles.sec2}>
          <h1 className={Styles.sec2h}>Context</h1>
          <p className={Styles.sec2para1}>Configuration is managed by the PrimeReactProvider and PrimeReactContext imported from primereact/api.</p>
          <p className={Styles.sec2para2}>import  PrimeReactProvider, PrimeReactContext  from 'primereact/api';</p>
          <p className={Styles.sec2para3}>The PrimeReactProvider component is used to wrap the application and the PrimeReactContext is used to access the configuration options</p>
        </div>
         <div className={Styles.header}>
      <h1 className={Styles.hd1}>Installation</h1>
      <p className={Styles.para}>PrimeReact is a rich set of open source UI components for React.</p>
      </div>
      <div className={Styles.section1}>
        <h2 className={Styles.sec1h}>Download</h2>
        <p className={Styles.sec1para1}>PrimeReact is available for download at <span>npm.</span> </p>
        <div  className={Styles.sec1cd}>
          <div className={Styles.flex}>
          <p className={Styles.sec1para2}>/ / with npm</p>
          <p className={Styles.sec1para3}>npm install primereact</p>
          </div>
          <div className={Styles.flex}>
          <p className={Styles.sec1para2}> / / with yarn</p>
          <p className={Styles.sec1para5}>yarn add primereact</p>
          </div>
        </div>
      </div>
        <div  className={Styles.sec2}>
          <h1 className={Styles.sec2h}>Context</h1>
          <p className={Styles.sec2para1}>Configuration is managed by the PrimeReactProvider and PrimeReactContext imported from primereact/api.</p>
          <p className={Styles.sec2para2}>import  PrimeReactProvider, PrimeReactContext  from 'primereact/api';</p>
          <p className={Styles.sec2para3}>The PrimeReactProvider component is used to wrap the application and the PrimeReactContext is used to access the configuration options</p>
        </div>
    </div>
  )
}

export default AutoInput
