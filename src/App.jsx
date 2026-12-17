import {BrowserRouter, Routes, Route} from "react-router-dom"
import './App.css'
import { Home, Projects, Experiences, Contact, Misc} from "./pages";
import { Navbar, ProjPage, ExpPage} from './components'

function App() {
  return (
    <BrowserRouter>
     <Navbar></Navbar>
     <div className="depth-grid" aria-hidden="true">
       <span className="depth-block depth-block-one"></span>
       <span className="depth-block depth-block-two"></span>
       <span className="depth-block depth-block-three"></span>
       <span className="depth-block depth-block-four"></span>
     </div>
     <Routes>
      <Route path = "/" element = {<Home />}></Route>
      <Route path = "/projects" element = {<Projects />}></Route>
      <Route path = "/projects/:id" element = { <ProjPage/>} />
      <Route path = "/experiences" element = {<Experiences/>}/>
      <Route path = "/experiences/:id" element = { <ExpPage/>}/>
      <Route path = "/contact" element = {<Contact/>}/>
      <Route path = "/knWlxLz131TWOYuv" element = {<Misc/>}/>
     </Routes>
    </BrowserRouter>
  )
}

export default App
