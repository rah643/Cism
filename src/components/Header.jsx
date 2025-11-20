import React from 'react'

const Header = () => {
  return (
    <header className="pt-32 pb-20 bg-indigo-900 text-white text-center px-4 relative">
        <img
          src="https://images.unsplash.com/photo-1555949963-aa79dcee981c"
          alt="Cybersecurity Illustration"
          className="w-full h-72 object-cover opacity-30 absolute top-0 left-0"
        />
        <div className="relative z-10">
        <h1 className="text-4xl font-bold">CISM Certification Training</h1>
        <p className="text-lg mt-4 max-w-2xl mx-auto opacity-90">
        Master Information Security Management with globally recognized training.
        </p>
        </div>
      </header>
  )
}

export default Header