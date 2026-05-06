import React from 'react'
import FormHandling from './Components/FormHandling'
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from 'react-router-dom'

import Home from './Routing/Home'
import About from './Routing/About'
import Contact from './Routing/Contact'

const App = () => {
  return (
    <>
    <BrowserRouter>

      <nav style={{ padding: "10px" }}>

        <Link to="/" style={{ marginRight: "10px" }}>
          Home
        </Link>

        <Link to="/about" style={{ marginRight: "10px" }}>
          About
        </Link>

        <Link to="/contact">
          Contact
        </Link>

      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

    </BrowserRouter>
    <FormHandling/>
    </>
  )
}

export default App