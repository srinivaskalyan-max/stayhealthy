import React, {useState} from 'react'
export default function Login(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  return (
    <div>
      <h2 className="text-lg font-medium mb-2">Login</h2>
      <form className="space-y-2">
        <input className="w-full p-2 border rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="w-full p-2 border rounded" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="px-4 py-2 bg-teal-500 text-white rounded">Login</button>
      </form>
    </div>
  )
}
