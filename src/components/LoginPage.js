import React, { useState } from 'react'
import styles from './adminstyles.module.css'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const LoginPage = () => {
  const [data, setData] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const changeData = (e) => {
    setData({ ...data, [e.target.name]: e.target.value })
  }

  const isValidEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };


  const submitHandler = (e) => {
    e.preventDefault();

    if (!data.email || !data.password) {
      setError('Email and Password are required');
      return;
    }

    if (!isValidEmail(data.email)) {
      setError('Please enter a valid email address');
      return;
    }

    axios.post('http://localhost:4000/login', data)
      .then((res) => {
        if (res.data.status === 'success') {
          localStorage.setItem('token', res.data.token)
          localStorage.setItem('fullname', res.data.fullname)
          localStorage.setItem('userId', res.data.userId)
          localStorage.setItem('role', res.data.role)


          setError('');
          alert(res.data.message);

          if (res.data.role === 'admin') {
            navigate('/admindashboard');
          } else if (res.data.role === 'user') {
            navigate('/userdashboard');
          }
        }
        else {
          setError(res.data.message);
        }
      })
      .catch(() => {
        setError('Server is busy, please try again');
      });
  };


  return (
    <section className={`container-fluid p-0 ${styles.login}`}>
      <div className='row p-5'>
        <div className='col-lg-6'>
        </div>
        <div className={`col-lg-4 ${styles.loginforms}`}>
          <h3 className='text-center text-dark '>Login Form</h3>
          <form onSubmit={submitHandler}>
            <input className='form-control mb-3' type='text' placeholder='Username'
              name='email' value={data.email} onChange={changeData} />
            <input className='form-control mb-3' type='password' placeholder='Password'
              name='password' value={data.password} onChange={changeData} />
            {error && <p className="text-danger">{error}</p>}
            <input className='btn btn-primary' type='submit' value='Login' />
          </form>
        </div>
        <div className='col-lg-2'>
        </div>
      </div>
    </section>
  )
}

export default LoginPage