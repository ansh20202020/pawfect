import React, { useState, useEffect } from 'react'
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore'
import { db } from '../../firebase/config'
import { toast } from 'react-toastify'
import { FiPlus, FiEdit, FiTrash2, FiCheck, FiX } from 'react-icons/fi'

function AdminDashboard() {
  const [pets, setPets] = useState([])
  const [adoptionRequests, setAdoptionRequests] = useState([])
  const [showAddPet, setShowAddPet] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  async function fetchData() {
    try {
      const [petsSnapshot, requestsSnapshot] = await Promise.all([
        getDocs(collection(db, 'pets')),
        getDocs(collection(db, 'adoptionRequests'))
      ])

      setPets(petsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })))
      setAdoptionRequests(requestsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })))
    } catch (error) {
      console.error('Error fetching data:', error)
      toast.error('Error loading dashboard data')
    } finally {
      setLoading(false)
    }
  }

  async function handleRequestAction(requestId, action) {
    try {
      await updateDoc(doc(db, 'adoptionRequests', requestId), {
        status: action,
        updatedAt: new Date().toISOString()
      })

      setAdoptionRequests(prev => 
        prev.map(req => 
          req.id === requestId ? { ...req, status: action } : req
        )
      )

      toast.success(`Request ${action} successfully`)
    } catch (error) {
      console.error('Error updating request:', error)
      toast.error('Error updating request')
    }
  }

  const AddPetForm = () => {
    const [petData, setPetData] = useState({
      name: '',
      breed: '',
      age: '',
      gender: 'male',
      size: 'medium',
      type: 'dog',
      location: '',
      description: '',
      vaccinated: true,
      imageUrl: ''
    })

    async function handleSubmit(e) {
      e.preventDefault()
      try {
        await addDoc(collection(db, 'pets'), {
          ...petData,
          age: parseInt(petData.age),
          createdAt: new Date().toISOString()
        })
        
        toast.success('Pet added successfully!')
        setShowAddPet(false)
        fetchData()
      } catch (error) {
        console.error('Error adding pet:', error)
        toast.error('Error adding pet')
      }
    }

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-screen overflow-y-auto">
          <h3 className="text-xl font-semibold mb-4">Add New Pet</h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input
                  type="text"
                  required
                  className="input-field mt-1"
                  value={petData.name}
                  onChange={(e) => setPetData({...petData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Breed</label>
                <input
                  type="text"
                  required
                  className="input-field mt-1"
                  value={petData.breed}
                  onChange={(e) => setPetData({...petData, breed: e.target.value})}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Age</label>
                <input
                  type="number"
                  required
                  min="0"
                  className="input-field mt-1"
                  value={petData.age}
                  onChange={(e) => setPetData({...petData, age: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Type</label>
                <select
                  className="input-field mt-1"
                  value={petData.type}
                  onChange={(e) => setPetData({...petData, type: e.target.value})}
                >
                  <option value="dog">Dog</option>
                  <option value="cat">Cat</option>
                  <option value="bird">Bird</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Gender</label>
                <select
                  className="input-field mt-1"
                  value={petData.gender}
                  onChange={(e) => setPetData({...petData, gender: e.target.value})}
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Size</label>
                <select
                  className="input-field mt-1"
                  value={petData.size}
                  onChange={(e) => setPetData({...petData, size: e.target.value})}
                >
                  <option value="small">Small</option>
                  <option value="medium">Medium</option>
                  <option value="large">Large</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Location</label>
              <input
                type="text"
                required
                className="input-field mt-1"
                value={petData.location}
                onChange={(e) => setPetData({...petData, location: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Image URL</label>
              <input
                type="url"
                className="input-field mt-1"
                value={petData.imageUrl}
                onChange={(e) => setPetData({...petData, imageUrl: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                required
                rows={4}
                className="input-field mt-1"
                value={petData.description}
                onChange={(e) => setPetData({...petData, description: e.target.value})}
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="vaccinated"
                className="mr-2"
                checked={petData.vaccinated}
                onChange={(e) => setPetData({...petData, vaccinated: e.target.checked})}
              />
              <label htmlFor="vaccinated" className="text-sm font-medium text-gray-700">
                Vaccinated
              </label>
            </div>

            <div className="flex space-x-4 pt-4">
              <button type="submit" className="btn-primary">
                Add Pet
              </button>
              <button
                type="button"
                onClick={() => setShowAddPet(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600">Manage pets and adoption requests</p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900">Total Pets</h3>
          <p className="text-2xl font-bold text-blue-600">{pets.length}</p>
        </div>
        <div className="bg-yellow-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-yellow-900">Pending Requests</h3>
          <p className="text-2xl font-bold text-yellow-600">
            {adoptionRequests.filter(req => req.status === 'pending').length}
          </p>
        </div>
        <div className="bg-green-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-green-900">Approved</h3>
          <p className="text-2xl font-bold text-green-600">
            {adoptionRequests.filter(req => req.status === 'approved').length}
          </p>
        </div>
        <div className="bg-red-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-red-900">Rejected</h3>
          <p className="text-2xl font-bold text-red-600">
            {adoptionRequests.filter(req => req.status === 'rejected').length}
          </p>
        </div>
      </div>

      {/* Pets Management */}
      <div className="bg-white rounded-lg shadow-md mb-8">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-semibold">Pets Management</h2>
          <button
            onClick={() => setShowAddPet(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <FiPlus />
            <span>Add Pet</span>
          </button>
        </div>
        <div className="p-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pets.map(pet => (
              <div key={pet.id} className="border rounded-lg p-4">
                <img
                  src={pet.imageUrl || '/placeholder-pet.jpg'}
                  alt={pet.name}
                  className="w-full h-32 object-cover rounded mb-3"
                />
                <h3 className="font-semibold">{pet.name}</h3>
                <p className="text-sm text-gray-600">{pet.breed} • {pet.age} years</p>
                <div className="flex justify-end space-x-2 mt-3">
                  <button className="text-blue-600 hover:text-blue-800">
                    <FiEdit />
                  </button>
                  <button className="text-red-600 hover:text-red-800">
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Adoption Requests */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold">Adoption Requests</h2>
        </div>
        <div className="p-6">
          {adoptionRequests.length > 0 ? (
            <div className="space-y-4">
              {adoptionRequests.map(request => (
                <div key={request.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold">{request.petName}</h3>
                      <p className="text-sm text-gray-600">{request.userEmail}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(request.submittedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        request.status === 'approved' ? 'bg-green-100 text-green-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>
                      {request.status === 'pending' && (
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleRequestAction(request.id, 'approved')}
                            className="text-green-600 hover:text-green-800"
                          >
                            <FiCheck />
                          </button>
                          <button
                            onClick={() => handleRequestAction(request.id, 'rejected')}
                            className="text-red-600 hover:text-red-800"
                          >
                            <FiX />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-8">No adoption requests yet</p>
          )}
        </div>
      </div>

      {showAddPet && <AddPetForm />}
    </div>
  )
}

export default AdminDashboard
