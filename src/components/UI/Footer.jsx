import React from 'react'
import { FiHeart, FiMail, FiPhone } from 'react-icons/fi'

function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <FiHeart className="text-2xl text-red-500" />
              <span className="text-xl font-bold">PawsAdopt</span>
            </div>
            <p className="text-gray-300">
              Connecting loving families with pets in need of homes.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-white transition">Home</a></li>
              <li><a href="/donate" className="text-gray-300 hover:text-white transition">Donate</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <FiMail />
                <span className="text-gray-300">info@pawsadopt.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiPhone />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <p className="text-gray-300">Stay updated with our latest rescues!</p>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">© 2025 PawsAdopt. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
