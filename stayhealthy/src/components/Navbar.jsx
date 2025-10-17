import React from 'react'

export default function Navbar(){
  return (
    <nav className="navbar p-4 text-white">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="font-bold text-lg">StayHealthy</div>
        <ul className="flex gap-4">
          <li>Home</li>
          <li>Doctors</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </div>
    </nav>
  )
}
