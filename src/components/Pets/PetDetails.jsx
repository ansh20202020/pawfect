import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { doc, getDoc, collection, addDoc } from 'firebase/firestore'
import { db } from '../../firebase/config'
import { useAuth } from '../../context/AuthContext'
import { toast } from 'react-toastify'
import { FiMapPin, FiCalendar, FiHeart } from 'react-icons/fi'
import Loader from '../UI/Loader'

function PetDetails() {
  const { id } = useParams()
  const [pet, setPet] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const { currentUser } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    fetchPet()
  }, [id])

  async function fetchPet() {
    try {
      const docRef = doc(db, 'pets', id)
      const docSnap = await getDoc(docRef)
      
      if (docSnap.exists()) {
        setPet({ id: docSnap.id, ...docSnap.data() })
      } else {
        toast.error('Pet not found')
        navigate('/')
      }
    } catch (error) {
      console.error('Error fetching pet:', error)
      toast.error('Error loading pet details')
    } finally {
      setLoading(false)
    }
  }

  async function handleAdoptionRequest() {
    if (!currentUser) {
      toast.error('Please login to submit adoption request')
      navigate('/login')
      return
    }

    try {
      setSubmitting(true)
      await addDoc(collection(db, 'adoptionRequests'), {
        petId: pet.id,
        petName: pet.name,
        userId: currentUser.uid,
        userEmail: currentUser.email,
        status: 'pending',
        submittedAt: new Date().toISOString()
      })
      
      toast.success('Adoption request submitted successfully!')
    } catch (error) {
      console.error('Error submitting adoption request:', error)
      toast.error('Failed to submit adoption request')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <Loader />
  if (!pet) return <div>Pet not found</div>

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Pet Image */}
        <div>
          <img
            src={pet.imageUrl || '/placeholder-pet.jpg'}
            alt={pet.name}
            className="w-full h-96 object-cover rounded-lg shadow-md"
          />
        </div>

        {/* Pet Details */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{pet.name}</h1>
          
          <div className="space-y-3 mb-6">
            <div className="flex items-center text-gray-600">
              <FiMapPin className="mr-2" />
              <span>{pet.location}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <FiCalendar className="mr-2" />
              <span>{pet.age} years old</span>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold mb-3">About {pet.name}</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium">Breed:</span> {pet.breed}
              </div>
              <div>
                <span className="font-medium">Gender:</span> {pet.gender}
              </div>
              <div>
                <span className="font-medium">Size:</span> {pet.size}
              </div>
              <div>
                <span className="font-medium">Vaccinated:</span> {pet.vaccinated ? 'Yes' : 'No'}
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">Description</h3>
            <p className="text-gray-600 leading-relaxed">{pet.description}</p>
          </div>

          <div className="flex space-x-4">
            <button
              onClick={handleAdoptionRequest}
              disabled={submitting}
              className="flex-1 btn-primary disabled:opacity-50"
            >
              {submitting ? 'Submitting...' : 'Request Adoption'}
            </button>
            <button className="btn-secondary">
              <FiHeart />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PetDetails
