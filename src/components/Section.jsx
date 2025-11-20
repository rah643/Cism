import React from 'react'
import { Shield, BookOpen, Laptop, AlertTriangle, Menu, X, SunMoon } from "lucide-react";


export const Section = () => {
  return (
    <section id="why" className="max-w-5xl mx-auto py-20 px-4">
            <h2 className="text-3xl font-semibold text-indigo-400 mb-10 text-center">Why Choose Our CISM Program?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white text-gray-800 shadow-lg rounded-2xl p-6 text-center">
                <Shield className="mx-auto mb-3" size={40} />
                <h3 className="text-xl font-semibold text-indigo-700 mb-2">Expert-Led Training</h3>
                <p>Learn from certified cybersecurity leaders with real-world expertise.</p>
              </div>
              <div className="bg-white text-gray-800 shadow-lg rounded-2xl p-6 text-center">
                <BookOpen className="mx-auto mb-3" size={40} />
                <h3 className="text-xl font-semibold text-indigo-700 mb-2">Comprehensive Syllabus</h3>
                <p>Covers governance, risk, program development, and incident management.</p>
              </div>
              <div className="bg-white text-gray-800 shadow-lg rounded-2xl p-6 text-center">
                <Laptop className="mx-auto mb-3" size={40} />
                <h3 className="text-xl font-semibold text-indigo-700 mb-2">Flexible Formats</h3>
                <p>Choose from online, classroom, or self-paced learning.</p>
              </div>
              <div className="bg-white text-gray-800 shadow-lg rounded-2xl p-6 text-center">
                <AlertTriangle className="mx-auto mb-3" size={40} />
                <h3 className="text-xl font-semibold text-indigo-700 mb-2">Real-World Scenarios</h3>
                <p>Hands-on case studies for practical understanding.</p>
              </div>
            </div>
          </section>
  )
}
