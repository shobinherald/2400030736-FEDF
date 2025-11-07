import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import Childtoparentstate from './Childtoparentstate'
//import ReusableComponents from './ReusableComponents'
//import ReduxDemo from './ReduxDemo'
import MaretialUIDemo from './assets/MaterialUIDemo'
//import App3 from './App3.jsx'
//import Propsdemo from './Propsdemo.jsx'
//import App from './App.jsx'
//import App2 from './App2.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MaterialUIDemo />
  </StrictMode>,
)
