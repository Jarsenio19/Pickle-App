import { Route, Routes } from "react-router";
import './App.css'
import Landing from "./Pages/Landing";
import Registration from "./Pages/Registration";


function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Landing />} />
        <Route path='/registration' element={<Registration />} />
      </Routes>
    </>
  )
}

export default App
