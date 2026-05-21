import './App.css'
import { Route, Routes } from "react-router";
import Landing from "./Pages/Landing";
import Registration from "./Pages/Registration";
import Congratulation from "./Pages/Congratulation";
import Receipt from "./Pages/Receipt";

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Landing />} />
        <Route path='/registration' element={<Registration />} />
        <Route path='/congratulation' element={<Congratulation />} />
        <Route path='/receipt' element={<Receipt />} />
      </Routes>
    </>
  )
}

export default App
