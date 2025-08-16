import React, { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { collection, query, where, getDocs } from 'firebase/firestore'
import { db } from '../../firebase/config'
import { FiHeart, FiClock, FiCheck } from 'react-icons/fi'

function UserDashboard() {
  const { currentUser } = useAuth()
  const [adoptionRequests, setAdoptionRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAdoptionRequests()
  }, [currentUser])

  async function fetchAdoptionRequests() {
    try {
      const q = query(
        collection(db, 'adoptionRequests'),
        where('userId', '==', currentUser.uid)
      )
      const querySnapshot = await getDocs(q)
      const requests = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setAdoptionRequests(requests)
    } catch (error) {
      console.error('Error fetching adoption requests:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <FiClock className="text-yellow-500" />
      case 'approved':
        return <FiCheck className="text-green-500" />
      case 'rejected':
        return <FiHeart className="text-red-500" />
      default:
        return <FiClock className="text-gray-500" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'approved':
        return 'bg-green-100 text-green-800'
      case 'rejected':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Welcome back!</h1>
        <p className="text-gray-600">Track your adoption requests and favorites</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-blue-50 rounded-lg p-6">
          <div className="flex items-center">
            <FiHeart className="text-2xl text-blue-600 mr-3" />
            <div>
              <h3 className="text-lg font-semibold text-blue-900">Total Requests</h3>
              <p className="text-2xl font-bold text-blue-600">{adoptionRequests.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 rounded-lg p-6">
          <div className="flex items-center">
            <FiClock className="text-2xl text-yellow-600 mr-3" />
            <div>
              <h3 className="text-lg font-semibold text-yellow-900">Pending</h3>
              <p className="text-2xl font-bold text-yellow-600">
                {adoptionRequests.filter(req => req.status === 'pending').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-green-50 rounded-lg p-6">
          <div className="flex items-center">
            <FiCheck className="text-2xl text-green-600 mr-3" />
            <div>
              <h3 className="text-lg font-semibold text-green-900">Approved</h3>
              <p className="text-2xl font-bold text-green-600">
                {adoptionRequests.filter(req => req.status === 'approved').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Your Adoption Requests</h2>
        </div>

        <div className="p-6">
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            </div>
          ) : adoptionRequests.length > 0 ? (
            <div className="space-y-4">
              {adoptionRequests.map(request => (
                <div key={request.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-lg">{request.petName}</h3>
                      <p className="text-gray-600 text-sm">
                        Submitted on {new Date(request.submittedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(request.status)}
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <FiHeart className="text-4xl text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No adoption requests yet</p>
              <p className="text-gray-400 text-sm">Browse pets and submit your first adoption request!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default UserDashboard
