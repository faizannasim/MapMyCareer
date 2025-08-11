import React from 'react'

function Header() {
  return (
    <header className='bg-gradient-to-r from-indigo-800 to-purple-600 shadow-lg text-white'>
        <div className='max-w-7xl mx-auto flex justify-between items-center px-4 py-4'>
         <h1 className="text-2xl font-bold">AI-Powered Career Path Mapper</h1>
         <nav className='space-x-4'>
          <a href="#home" className="hover:underline">Home</a>
          <a href="#features" className="hover:underline">Features</a>
          <a href="#contact" className="hover:underline">Contact</a>

         </nav>


        </div>

    </header>
  )
}

export default Header