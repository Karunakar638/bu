import React from 'react'
import Hero from './components/Hero'
import Services from './components/Services'
import WhoWeHelp from './components/WhoWeHelp'
import Contact from './components/Contact'

export default function App(){
  return (
    <div className="min-h-screen font-sans">
      <Hero />
      <Services />
      <WhoWeHelp />
      <Contact />
      <footer className="py-8 text-center text-sm text-gray-500">© {new Date().getFullYear()} Real Estate Marketing</footer>
    </div>
  )
}
