import React, {useState} from 'react'
export default function Profile(){
  const [name,setName]=useState('John Doe')
  return (
    <div>
      <h2 className="text-lg font-medium mb-2">Profile</h2>
      <p className="mb-2">Name: {name}</p>
      <button className="px-3 py-1 border rounded" onClick={()=>setName('Updated Name')}>Change Name</button>
    </div>
  )
}
