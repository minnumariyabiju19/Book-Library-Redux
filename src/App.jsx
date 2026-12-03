import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Savedbook from './Pages/Savedbook'

function App() {
    return (
        <>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/savedbook' element={<Savedbook />} />
            </Routes>
        </>
    )
}

export default App