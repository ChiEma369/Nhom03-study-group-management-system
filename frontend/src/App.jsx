import { BrowserRouter } from 'react-router-dom'
import MainLayout from './app/(main)/layout'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <MainLayout />
    </BrowserRouter>
  )
}

export default App
