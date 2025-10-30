import React from 'react'

const AgrogearCard = () => {
  return (
  
          <div className='container agroHeader'>
            <h1 className='fw-bolld'>AgroGear Rental</h1>
            <div className='my-2'>
            <label className='fs-4'>Tech Stack:</label><span className='fs-5 mx-1'>React js</span>
            </div>
            <p className='fs-5'>A web platform designed to help farmers easily rent agricultural equipment. The project focused on solving accessibility and affordability challenges in agriculture by providing a responsive and user-friendly interface. Developed a web application that enables farmers to rent agricultural equipment. Built with React.js for dynamic UI and smooth user interaction. Designed a responsive interface to make the platform accessible across devices.Focused on solving a real-world problem in the agriculture sector.</p>
            <img src='assets/agroGearHomePage.png' className='img-fluid rounded shadow mt-3'/>
            <img src='assets/agroGearAdminLogin.png' className='img-fluid rounded shadow mt-3'/>
            <img src='assets/agroGearLogin.png' className='img-fluid rounded shadow mt-3'/>
            <img src='assets/agroGearSearchFilter.png' className='img-fluid rounded shadow mt-3'/>
            <img src='assets/agroGearNewProfile.png' className='img-fluid rounded shadow mt-3'/>
            <img src='assets/agroGearAddProduct.png' className='img-fluid rounded shadow mt-3'/>
          </div>
  )
}

export default AgrogearCard
