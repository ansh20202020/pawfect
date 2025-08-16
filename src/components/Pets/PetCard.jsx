import React from 'react'
import { Link } from 'react-router-dom'
import { FiHeart, FiMapPin } from 'react-icons/fi'

function PetCard({ pet }) {
  return (
    <div className="card group">
      <div className="relative overflow-hidden">
        <img
          src={pet.imageUrl || '/placeholder-pet.jpg'}
          alt={pet.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2">
          <button className="bg-white rounded-full p-2 shadow-md hover:bg-red-50 transition">
            <FiHeart className="text-red-500" />
          </button>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{pet.name}</h3>
        <p className="text-gray-600 mb-2">{pet.breed} • {pet.age} years old</p>
        
        <div className="flex items-center text-gray-500 mb-3">
          <FiMapPin className="text-sm mr-1" />
          <span className="text-sm">{pet.location}</span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {pet.description}
        </p>

        <Link
          to={`/pets/${pet.id}`}
          className="block w-full text-center btn-primary"
        >
          Learn More
        </Link>
      </div>
    </div>
  )
}

export default PetCard
