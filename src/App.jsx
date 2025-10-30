import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import HomePage from './components/HomePage/HomePage'
import AgrogearCard from './components/AgrogearCard/AgrogearCard'
import BlogCard from './components/BlogCard/BlogCard'
function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/agroGearCard" element={<AgrogearCard/>}/>
      <Route path="/blogCard" element={<BlogCard/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
