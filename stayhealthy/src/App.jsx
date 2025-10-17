import React from 'react'
import Navbar from './components/Navbar'
import Signup from './components/Signup'
import Login from './components/Login'
import FindDoctorSearch from './components/FindDoctorSearch'
import Notification from './components/Notification'
import Reviews from './components/Reviews'
import Profile from './components/Profile'

export default function App(){ 
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="p-6 max-w-4xl mx-auto space-y-8">
        <section className="bg-white p-6 rounded shadow">
          <h1 className="text-xl font-semibold mb-4">Welcome to StayHealthy</h1>
          <p>Use the components below to take screenshots for your capstone submission.</p>
        </section>
        <section className="bg-white p-6 rounded shadow">
          <Signup />
        </section>
        <section className="bg-white p-6 rounded shadow">
          <Login />
        </section>
        <section className="bg-white p-6 rounded shadow">
          <FindDoctorSearch />
        </section>
        <section className="bg-white p-6 rounded shadow">
          <Notification message="This is a sample notification." />
        </section>
        <section className="bg-white p-6 rounded shadow">
          <Reviews />
        </section>
        <section className="bg-white p-6 rounded shadow">
          <Profile />
        </section>
      </main>
    </div>
  )
}
