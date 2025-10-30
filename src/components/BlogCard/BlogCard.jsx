import React from 'react'

const BlogCard = () => {
  return (
    <div className='container blogCard'>
       <h1 className='fw-bold'>Blog</h1>
       <div className='my-2'>
       <label className='fs-4'>Tech Stack:</label><span className='fs-5 mx-1'>React.js, Tailwind CSS</span>
       </div>
            <p className='fs-5'>A blogging platform where users can create and manage posts. Styled with Tailwind CSS for a clean and professional UI, this project strengthened my ability to design modern web apps.Created a blogging platform where users can add, view, and manage blog posts.
              Implemented using React.js and styled with Tailwind CSS for a modern look.Designed clean layouts and reusable components for scalability.Strengthened frontend development skills and responsive web design practices</p>
            <img src='assets/blogHomePage.png' className='img-fluid rounded shadow mt-3'/>
            <img src='assets/blogRegister.png' className='img-fluid rounded shadow mt-3'/>
            <img src='assets/blogLogin.png' className='img-fluid rounded shadow mt-3'/>
            <img src='assets/blogPost.png' className='img-fluid rounded shadow mt-3'/>
    </div>
  )
}

export default BlogCard
