import React from 'react'
import Styles from './homepage.module.css'
import Header from '../../components/Header/Header'
import Main from '../../components/Main/Main'

const HomePage = () => {
  return (
    <div className={Styles.container}>
      <Header/>
      <Main/>
    </div>
  )
}

export default HomePage
