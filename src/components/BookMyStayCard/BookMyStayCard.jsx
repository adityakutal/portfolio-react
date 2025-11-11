import React from 'react'

const BookMyStayCard = () => {
  return (
    <div className='container agroHeader'>
    <h1 className='fw-bolld'>BookMyStay</h1>
    <div className='my-2'>
    <label className='fs-4'>Tech Stack:</label><span className='fs-5 mx-1'>React, Vite.js, Bootstrap, JavaScript</span>
    </div>
    <p className='fs-5'>Developed a responsive hotel booking web application where users can search, view, and book hotels online. Implemented user authentication, profile management, and booking history features. Designed an intuitive interface using Bootstrap and React components for seamless user experience. Integrated dynamic hotel listing and detail pages with real-time data fetching and smooth navigation using React Router.</p>
    <img src='assets/hotelHome.png' className='img-fluid rounded shadow mt-3'/>
    <img src='assets/recommendedHotels.png' className='img-fluid rounded shadow mt-3'/>
    <img src='assets/hotelDashboard.png' className='img-fluid rounded shadow mt-3'/>
    <img src='assets/totalBooking.png' className='img-fluid rounded shadow mt-3'/>
    <img src='assets/availableHotel.png' className='img-fluid rounded shadow mt-3'/>
  </div>
  )
}

export default BookMyStayCard
