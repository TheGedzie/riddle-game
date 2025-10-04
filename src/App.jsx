import { Routes, Route } from 'react-router-dom';
import StartPg from './Pages/StartPg/StartPG'
import Game from './Pages/Game/Game'
import AdminPg from './Pages/AdminPg/AdminPg'


export default function App() {
  return (
    <div className='App'>
        <Routes>
            <Route path='/' element={<StartPg/>}/>
            <Route path='/game' element={<Game/>}/>
            <Route path='/admin' element={<AdminPg/>}/>
        </Routes>
    </div>
  )
}
