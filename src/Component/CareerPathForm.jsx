import React, { useState } from 'react'

function CareerPathForm({onSubmit}) {
  const [skills, setSkills] = useState("");
  const [interests, setInterests] = useState("");
  const [goals, setGoals] = useState("");


  const handleSubmit = (e)=>{
    e.preventDefault()
    onSubmit({skills,goals,interests})
    
  }
  return (
    <div>
       <marquee className="text-black font-bold text-xl">
 This is only for Frontend, Backend and Data Scientist 
</marquee>


  
    <div className='p-6 bg-white rounded-2xl  shadow-lg mx-auto max-w-lg mt-14'>
        
        <h2 className='font-bold text-2xl mb-4 text-center '> Enter Your Career Info</h2>
        <form onSubmit={handleSubmit} className='space-y-4'>
            <textarea 
            placeholder='Enter Your skills (comma seperated'
            value={skills}
            className="w-full p-3 border rounded-lg"
            onChange={(e)=>setSkills(e.target.value)}
            />
            <textarea
            placeholder='Enter Your Intrest (comma seperated)'
            value={interests}
            onChange={(e)=>setInterests(e.target.value)}
            className='w-full p-3 border rounded-lg'
            />
            <textarea 
            placeholder='Enter Your Goal'
            value={goals}
            onChange={(e)=>setGoals(e.target.value)}
            className='w-full rounded-lg border p-3'
            />
            <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
        >
          Generate Road Map
        </button>


        </form>
        
    </div>
      </div>
  )
}

export default CareerPathForm