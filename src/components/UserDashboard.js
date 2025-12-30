import React, { useEffect, useState } from 'react'
import axios from 'axios'
import userstyles from './adminstyles.module.css'
import { useNavigate } from 'react-router-dom'
import authHeader from '../utils/authHeader'

const UserDashboard = () => {
  const userId = localStorage.getItem('userId')
  const fullname = localStorage.getItem('fullname')
  const navigate = useNavigate()

  const [profile, setProfile] = useState({ fullname: '', email: '' })
  const [passwordData, setPasswordData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')



  useEffect(() => {
    if (!userId || localStorage.getItem('role') !== 'user') {
      navigate('/loginpage')
      return
    }

    axios
      .get(`http://localhost:4000/user/profile/${userId}`, authHeader())
      .then(res => setProfile(res.data.user))
  }, [])



  const updateProfile = () => {
    axios.put(`http://localhost:4000/user/update/${userId}`, profile, authHeader())
      .then(res => {
        setMessage(res.data.message)
        setError('')
      })
  }

  const changePassword = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    axios.put(`http://localhost:4000/user/change-password/${userId}`, passwordData, authHeader())
      .then(res => {
        if (res.data.status === 'success') {
          setMessage(res.data.message)
          setError('')
          setPasswordData({ oldPassword: '', newPassword: '', confirmPassword: '' })
        } else {
          setError(res.data.message)
        }
      })
  }

  const logout = () => {
    localStorage.clear()
    navigate('/loginpage')
  }

  return (
    <div className={` ${userstyles.userDashboard}`}>


      <div className={userstyles.topbar}>
        <h3>{fullname}'s Profile</h3>
        <button className={userstyles.logoutBtn} onClick={logout}>Logout</button>
      </div>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}


      <div className="row g-4">


        <div className="col-lg-6">
          <div className={userstyles.card}>
            <h5 className={userstyles.cardTitle}>Edit Profile</h5>

            <input
              className="form-control mb-3"
              placeholder="Full Name"
              value={profile.fullname}
              onChange={e => setProfile({ ...profile, fullname: e.target.value })}
            />

            <input
              className="form-control mb-3"
              placeholder="Email"
              value={profile.email}
              onChange={e => setProfile({ ...profile, email: e.target.value })}
            />

            <button className="btn btn-primary w-100" onClick={updateProfile}>
              Save Changes
            </button>
          </div>
        </div>


        <div className="col-lg-6">
          <div className={userstyles.card}>
            <h5 className={userstyles.cardTitle}>Change Password</h5>

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Old Password"
              value={passwordData.oldPassword}
              onChange={e => setPasswordData({ ...passwordData, oldPassword: e.target.value })}
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="New Password"
              value={passwordData.newPassword}
              onChange={e => setPasswordData({ ...passwordData, newPassword: e.target.value })}
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Confirm New Password"
              value={passwordData.confirmPassword}
              onChange={e => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
            />

            <div className="d-flex gap-2">
              <button className="btn btn-success w-50" onClick={changePassword}>
                Update
              </button>
              <button
                className="btn btn-secondary w-50"
                onClick={() =>
                  setPasswordData({ oldPassword: '', newPassword: '', confirmPassword: '' })
                }
              >
                Cancel
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>

  )
}

export default UserDashboard
