import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import styles from './adminstyles.module.css'
import authHeader from '../utils/authHeader'

const AdminDashboard = () => {
  const [users, setUsers] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()
  const fullname = localStorage.getItem('fullname')


  useEffect(() => {
    axios
      .get(`http://localhost:4000/admin/users?page=${page}`, authHeader())
      .then(res => {
        setUsers(res.data.users)
        setTotalPages(res.data.totalPages)
      })
  }, [page])


  const updateStatus = (id, status) => {
    if (!window.confirm(`Are you sure you want to ${status} this user?`)) return

    axios.put(`http://localhost:4000/admin/user-status/${id}`, { status }, authHeader())
      .then(res => {
        setMessage(res.data.message)
        
      })
  }

  const logoutHandler = () => {
    localStorage.clear()
    navigate('/loginpage')
  }

  return (
    <section className={styles.adminDashboard}>

      <div className={styles.topbar}>
        <h3>Welcome To Admin Dashboard <span style={{ color: 'white', marginLeft: '8px' }}>
          {fullname}
        </span></h3>
        <button onClick={logoutHandler} className={styles.logoutBtn}>
          Logout
        </button>
      </div>

      {message && <p style={{ fontSize: '22px', fontWeight: 'bold' }} className="alert alert-success">{message}</p>}

      <div className="table-responsive">
        <table className="table table-bordered table-hover">
          <thead>
            <tr>
              <th>Full Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map(user => (
              <tr key={user._id}>
                <td>{user.fullname}</td>
                <td>{user.email}</td>
                <td>
                  <span className="badge bg-info">{user.role}</span>
                </td>
                <td>
                  <span className={`badge ${user.status === 'active' ? 'bg-success' : 'bg-danger'}`}>
                    {user.status}
                  </span>
                </td>
                <td>
                  {user.status === 'active' ? (
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => updateStatus(user._id, 'inactive')}
                    >
                      Deactivate
                    </button>
                  ) : (
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => updateStatus(user._id, 'active')}
                    >
                      Activate
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.pagination}>
        <button
          className="btn btn-secondary"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>

        <span>Page {page} of {totalPages}</span>

        <button
          className="btn btn-secondary"
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>

    </section>
  )
}

export default AdminDashboard
