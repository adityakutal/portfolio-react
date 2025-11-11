import {BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import HomePage from './components/HomePage/HomePage'
import AgrogearCard from './components/AgrogearCard/AgrogearCard'
import BlogCard from './components/BlogCard/BlogCard'
import BookMyStayCard from './components/BookMyStayCard/BookMyStayCard'
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/agroGearCard" element={<AgrogearCard/>}/>
      <Route path="/blogCard" element={<BlogCard/>}/>
      <Route path='/bookMyStayCard' element={<BookMyStayCard/>}/>
    </Routes>
  )
}

export default App
