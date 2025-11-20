import React from 'react'
import Data from '../assets/Data'

const SectionB = () => {
  return (
  <section id="modules" className="max-w-5xl mx-auto py-20 px-4">
          <h2 className="text-3xl font-semibold text-indigo-400 mb-10 text-center">Course Modules</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {Data.map((item) => (
              <div key={item.title} className="bg-white text-gray-800 shadow-lg rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-indigo-700 mb-2">{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>
  )
}

export default SectionB