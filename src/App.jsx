import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './assets/componets/Header'
import Main_text from './assets/componets/Main_text'
import Offers from './assets/componets/Offers'
import More_info from './assets/componets/More_info'
import Serveses from './assets/componets/Serveses'
import Rent from './assets/componets/Rent'


 export default function App() {
  return (
    <div>
  <Header/>
  <Main_text/>
  <Offers/>
  <More_info/>
<Serveses/>
<Rent/>
    </div>
  

  )
}

