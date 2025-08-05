import React from 'react'
import { Route, BrowserRouter as Router, Routes } from "react-router" 
import Homepage from './pages/Homepage'
import Product from './pages/Product'
import Contact from './pages/Contact'
import About from './pages/About'
import Register from './pages/Register'
import Register2 from './pages/Register2'
import Nav from './pages/component/Nav'
import { Toaster } from 'react-hot-toast'
import Display from './pages/DisplayBlock'
import ListandKeysDefault from './pages/ListandKeys'
const App = () => {
  return (
 <Router>
  <Toaster />
  <Nav />
  <Routes> 
    <Route path='' element= {<Homepage> </Homepage>} />
    <Route path='/product' element= {<Product> </Product>}/>
    <Route path='/about' element= {<About> </About>} />
    <Route path='/contact' element= {<Contact> </Contact>} />
    <Route path='/register' element= {<Register> </Register>} />
    <Route path='/registertwo' element= {<Register2> </Register2>} />
    <Route path='/display' element= {<Display>  </Display>} />
    <Route path='/listandkeys' element= {<ListandKeysDefault> </ListandKeysDefault>} />

  </Routes>
 </Router>
  )
}

export default App

