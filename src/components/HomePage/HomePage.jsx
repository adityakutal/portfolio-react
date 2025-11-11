import React from 'react'
import { useNavigate } from 'react-router-dom';

const HomePage = ()=> {
  const Navigate=useNavigate();
  function handleAgroCard(){
      Navigate("/AgrogearCard")
  } 
  function handleBlogCard(){
      Navigate("/BlogCard")
  } 
  function handleBookCard(){
      Navigate("/bookMyStayCard")
  } 

  return (
      <div className='p-3'>
        <nav className='navbar navbar-expand-lg sticky-top'> 
        <span className='container'>
          <a href='#Home' className='navbar-brand fs-1 text-white fw-bold' >Portfolio</a>
          <button className='navbar-toggler' type='button' data-bs-toggle='collapse' data-bs-target='#navbarNav' >
            <span className='navbar-toggler-icon'></span>
          </button>
        <span className='collapse navbar-collapse' id='navbarNav'>
          <ul className='navbar-nav ms-auto list-unstyled text-end gap-3 gap-md-5'>
            <li className='nav-item'><a href='#About' className='navLink'>About</a></li>
            <li className='nav-item'><a href='#Project' className='navLink'>Project</a></li>
            <li className='nav-item'><a href='#Contact' className='navLink'>Contact</a></li>
            <li className='nav-item'><a href="/web_resume.pdf" download="Aditya_kutal_Resume.pdf" className='ms-3 navLink'><i className='bi bi-download'/>Resume</a></li>
          </ul>
        </span>
        </span>
      </nav>
    <div className='container' id='Home'>
   <div className='row align-items-center text-center text-lg-start '>
     <div className='col-lg-6 mb-4 mb-lg-0 '>
          <h1 className='blink'>Hi, I'm Aditya </h1>
          <div className='lead'>Frontend Developer | React.js Enthusiast | Bootstrap | Tailwind CSS</div>
          <button className='mt-4 p-2 rounded-4 text-white fs-4 fw-semibold'><a href='#Contact' className='nav-link'>Contact Me</a></button>
      </div>
      <div className='col-lg-6 text-center'>
        <img src={'assets/cartoonBoy.png'} width={320} height={450} className='rounded-5'/>
      </div>
    </div>
   </div>
   <div className='container my-5' id='About'>
        <span className='fs-1 fw-bolder mx-4 mt-2'>About</span>

      <div className='d-flex justify-content-around align-items-center row'>
        <div className='col-lg-5'>        
             <img src={"assets/cartoonBoy.png"} width={360} height={470}/>
        </div>
        <div className='col-lg-7'>
          <div className='fs-3 '><i class="bi bi-arrow-right fs-3 m-lg-2" ></i>Frontend Developer</div>
            <div className=' mx-5 lead'>React.js, Bootstrap,Tailwind CSS</div>
            {/* <span className='fs-3'><i class="bi bi-arrow-right fs-3 m-lg-2" ></i>Backend Developer</span>
            <div className='lead mx-5'></div> */}
        </div>
        </div>

    </div>
    <div className='container'id='Project'>
      <span className='fs-1 fw-bolder' >Projects</span>
        <div className='row justify-content-around g-4 my-5'>
          <div className='col-md-4 col-lg-3 mx-auto'>
              <div className='border mx-auto rounded-2 p-3' style={{maxWidth:"300px"}}>
                <img src={'assets/image.png'} style={{width:"320px", height:"280px"}} className='border border-1 rounded-2 card-img-top img-fluid d-block mx-auto'/>
                <div className='fs-3 my-2 fw-medium text-center'>AgroGear Rentals</div>
                <div className='d-flex justify-content-between my-4'>
                  <button className='p-2 px-5 mx-auto fs-5 fw-bolder fw-bolder border-0 text-white rounded-3' onClick={handleAgroCard}>Project About</button>
                </div>
              </div>        
            </div>

        <div className='col-md-4 col-lg-3 mx-auto'>
          <div className='border mx-auto rounded-2 p-3' style={{maxWidth:"300px"}}>
              <img src={'assets/image.png'} style={{width:"320px", height:"280px"}} className='border border-1 rounded-2 card-img-top img-fluid d-block mx-auto'/>
              <div className='fs-3 my-2 fw-medium text-center'>Blog</div>
              <div className='d-flex justify-content-between my-4'>
                <button className='p-2 px-5 mx-auto fs-5 fw-bolder fw-bolder border-0 text-white rounded-3' onClick={handleBlogCard} >Project About</button>
              </div>
            </div>        
        </div>
        <div className='col-md-4 col-lg-3 mx-auto'>
          <div className='border mx-auto rounded-2 p-3' style={{maxWidth:"300px"}}>
              <img src={'assets/image.png'} style={{width:"320px", height:"280px"}} className='border border-1 rounded-2 card-img-top img-fluid d-block mx-auto'/>
              <div className='fs-3 my-2 fw-medium text-center'>BookMyStay</div>
              <div className='d-flex justify-content-between my-4'>
                <button className='p-2 px-5 mx-auto fs-5 fw-bolder fw-bolder border-0 text-white rounded-3' onClick={handleBookCard} >Project About</button>
              </div>
            </div>        
        </div>
         
      </div>
    </div>
    <div className='container' id='Contact'>
      <div className='d-flex justify-content-around'>
            <div className=''>
              <span className='fs-1 fw-bolder '>Contact</span>
              <div className='fs-3 my-1'>Feel Free to reach out!</div>
            </div>
            <div className=''>
                  <div className='fs-3 '>
                      <a href='mailto:adityakutal11gmail.com' className='text-white text-decoration-none'><i class="bi bi-envelope  mx-4 bg-danger"></i>Email</a>
                  </div>
                  <div className='fs-3 my-3'>
                        <a href='https://github.com/adityakutal' className=' text-white text-decoration-none'><i class="bi bi-github mx-4 bg-dark "></i>Github</a>
                  </div>
                  <div className='fs-3'>
                      <a href='https://www.linkedin.com/in/aditya-kutal-35454b361' className=' text-white text-decoration-none'><i class="bi bi-linkedin mx-4"></i>Linkdin</a>
                  </div>
             
            </div>
          </div>
        </div>
      </div>
  )
};

export default HomePage
