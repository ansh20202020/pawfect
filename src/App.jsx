import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

// Components
import Navbar from './components/UI/Navbar'
import Footer from './components/UI/Footer'
import Login from './components/Auth/Login'
import Register from './components/Auth/Register'
import AdminLogin from './components/Auth/AdminLogin'
import UserDashboard from './components/Dashboard/UserDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import PetList from './components/Pets/PetList'
import PetDetails from './components/Pets/PetDetails'
import DonationForm from './components/Donation/DonationForm'

const RequireAuth = ({ children }) => {
  const { currentUser } = useAuth()
  return currentUser ? children : <Navigate to="/login" />
}

const RequireAdminAuth = ({ children }) => {
  const { currentUser, isAdmin } = useAuth()
  return currentUser && isAdmin ? children : <Navigate to="/admin-login" />
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<PetList />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/admin-login" element={<AdminLogin />} />
              <Route
                path="/dashboard"
                element={
                  <RequireAuth>
                    <UserDashboard />
                  </RequireAuth>
                }
              />
              <Route
                path="/admin"
                element={
                  <RequireAdminAuth>
                    <AdminDashboard />
                  </RequireAdminAuth>
                }
              />
              <Route path="/pets/:id" element={<PetDetails />} />
              <Route path="/donate" element={<DonationForm />} />
            </Routes>
          </main>
          <Footer />
        </div>
        <ToastContainer />
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
