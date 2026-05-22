import './App.css'
import { Route, Routes } from 'react-router'
import Layout from './components/Layout'
import Landing from './pages/Landing'
import Registration from './pages/Registration'
import Congratulation from './pages/Congratulation'
import Receipt from './pages/Receipt'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Layout />}>
        <Route index element={<Landing />} />
        <Route path='registration' element={<Registration />} />
        <Route path='congratulation' element={<Congratulation />} />
        <Route path='receipt' element={<Receipt />} />
      </Route>
    </Routes>
  )
}

export default App
