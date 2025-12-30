import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from './HomePage'
import Register from './components/Register'
import LoginPage from './components/LoginPage'
import AdminDashboard from './components/AdminDashboard'
import UserDashboard from './components/UserDashboard'
import ProtectedRoute from './router/ProtectedRoute'

const Routings = () => {
  return (
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/register' element={<Register />} />
      <Route path='/loginpage' element={<LoginPage />} />
      <Route
        path="/admindashboard"
        element={
          <ProtectedRoute role="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/userdashboard"
        element={
          <ProtectedRoute role="user">
            <UserDashboard />
          </ProtectedRoute>
        }
      />

    </Routes>
  )
}

export default Routings