import './App.css'
import { Routes, Route } from "react-router-dom"
import { ProtectedRoute } from './components/protectedRoute'
import { Corpo } from './pages/inicial/main'
import { DashBoard } from "./pages/DashBoard"
import Login from './pages/Login'
import Cadastro from './pages/Cadastro'

function App() {
  return (
    <div className='app'>
      <Routes>
        <Route path="/" element={<Corpo/>}/>
        <Route path='/cadastro' element={<Cadastro/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/dashboard' element={
          <ProtectedRoute>
            <DashBoard/>
          </ProtectedRoute>
        }/>
        <Route path='*' element={<Corpo/>}/>
      </Routes>
    </div>
  )
}

export default App