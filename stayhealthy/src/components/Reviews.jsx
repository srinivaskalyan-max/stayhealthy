import React, {useState} from 'react'
export default function Reviews(){
  const [review,setReview]=useState('')
  const [rating,setRating]=useState(0)
  return (
    <div>
      <h2 className="text-lg font-medium mb-2">Leave a Review</h2>
      <textarea className="w-full p-2 border rounded mb-2" placeholder="Write your review..." value={review} onChange={e=>setReview(e.target.value)} />
      <select className="p-2 border rounded mb-2" value={rating} onChange={e=>setRating(Number(e.target.value))}>
        <option value={0}>Select Rating</option>
        {[1,2,3,4,5].map(n=>(<option key={n} value={n}>{n}</option>))}
      </select>
      <br/>
      <button className="px-4 py-2 bg-teal-500 text-white rounded" disabled={!review || rating===0}>Submit Review</button>
    </div>
  )
}
