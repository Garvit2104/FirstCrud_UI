import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import Form from './Components/Form'
import Signup from './Components/Singup';


function App() {
  return (
    <Router>
      <Routes>
        <Route path = '/' element = {<Signup />} />
        <Route path='/login' element = {<Form />} />
      </Routes>
    </Router>
  )
}

export default App
