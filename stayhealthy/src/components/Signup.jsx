import React, {useState} from 'react'
export default function Signup(){
  const [form,setForm]=useState({name:'',email:'',password:''})
  return (
    <div>
      <h2 className="text-lg font-medium mb-2">Sign Up</h2>
      <form className="space-y-2">
        <input className="w-full p-2 border rounded" placeholder="Full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <input className="w-full p-2 border rounded" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        <input className="w-full p-2 border rounded" placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
        <button className="px-4 py-2 bg-teal-500 text-white rounded">Sign Up</button>
      </form>
    </div>
  )
}
