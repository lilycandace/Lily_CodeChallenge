import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./services/Home";
import AddPlayer from "./services/AddPlayer";
import EditPlayer from "./services/EditPlayer";
import Navbar from "./components/Navbar";

function App() {

  return (

    <BrowserRouter>

      <Navbar/>

      <Routes>

        <Route path="/" element={<Home/>}/>

        <Route path="/add" element={<AddPlayer/>}/>

        <Route path="/edit/:id" element={<EditPlayer/>}/>

      </Routes>

    </BrowserRouter>

  )

}

export default App;