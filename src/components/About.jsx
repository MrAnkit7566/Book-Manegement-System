import React from 'react'

export default function About() {
  return (
<div className='d-flex justify-content-around' >
<div className=' p-5'>
          <img src="https://www.cisworld.lk/storage/categories/e-book-management.jpg" 
          alt="about image.."
          className='img-fluid my-5'
          style={{width:"800px"}} />
      </div>
      <div className="card mx-4 me-3 border border-0  p-4 mt-lg-5"style={{width:"800px"}}>
        <h2 className='pt-2 fw-bold ' style={{textAlign:"center",textDecoration:"underline"}}>About</h2>
        <p className=' mt-5'>Welcome to our Book Management System, your one-stop digital solution for organizing, managing, and tracking your books efficiently. Whether you're a librarian, a student, or a passionate reader, our platform is designed to simplify how you interact with your personal or institutional library.</p>
        <p className=' mt-3' >🌟 Key Features:</p>
        <ul className=' mt-lg-1'>
          <li >📖 Add, edit, and delete books effortlessly.</li>
          <li>🔍 Search and filter books by title, author, or genre.</li>
          <li>👤 Manage user accounts and assign book records.</li>
          <li>📈 Track borrowing history and due dates.</li>
          <li>🔐 Secure login and role-based access for admins and users.</li>
        </ul>
        <p className='mt-lg-4'>Our goal is to make book management simple, intuitive, and accessible. With an easy-to-use interface and powerful features, you’ll spend less time organizing and more time reading!</p>
      </div>
</div>
  )
}
