import React, {useState} from 'react'
export default function FindDoctorSearch(){
  const [q,setQ]=useState('')
  const doctors=['Dr. Smith','Dr. John','Dr. Priya','Dr. Mehta']
  const results = doctors.filter(d=>d.toLowerCase().includes(q.toLowerCase()))
  return (
    <div>
      <h2 className="text-lg font-medium mb-2">Find a Doctor</h2>
      <input className="w-full p-2 border rounded mb-2" placeholder="Search doctor..." value={q} onChange={e=>setQ(e.target.value)} />
      <ul className="list-disc pl-5">{results.map((r,i)=>(<li key={i}>{r}</li>))}</ul>
    </div>
  )
}
