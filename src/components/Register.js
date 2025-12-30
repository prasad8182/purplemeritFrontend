import React, { useState } from 'react'
import image2 from './SignUp_image.png'
import axios from 'axios'
import styles from './adminstyles.module.css'
import { useNavigate } from 'react-router-dom'

const Register = () => {
  const [data, setData] = useState({ fullname: '', email: '', password: '', confirmPassword: '' , role:'user' })
  const [error, setError] = useState('')
  const navigate = useNavigate()


  const changeData = (e) => {
    setData({ ...data, [e.target.name]: e.target.value })
  }


  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };


  const submitHandler = (e) => {
    e.preventDefault()

    if (!data.fullname || !data.email || !data.password) {
      setError('All fields are mandatory')
      return
    }

    if (!isValidEmail(data.email)) {
      setError('Please enter a valid email address');
      return;
    }

    if (data.password !== data.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    axios.post('http://localhost:4000/register', data)
      .then((res) => {
        if (res.data.status === 'success') {
          alert(res.data.message)
          setError('')
          setData({
            fullname: '',
            email: '',
            password: '',
            confirmPassword: ''
          })
          navigate('/loginpage')
        } else {
          setError(res.data.message)
        }
      })
      .catch(() => {
        setError('Server error. Please try again.')
      })
  }


  return (
    <section className={`container-fluid p-0 ${styles.register}`}>

      <h3 className='text-light'>Registration Form</h3>
      <div className='row p-5 bg'>
        <div className='col-lg-2'>

        </div>
        <div className={`col-lg-4 ${styles.regDiv}`}>
          <img src={image2} className='image-fluid h-100 w-100' />
        </div>
        <div className={`col-lg-4 ${styles.regDiv}`}>
          <form className='p-4' onSubmit={submitHandler}>
            <input className='form-control mb-3' type='text' placeholder='Enter FullName'
              name='fullname' value={data.fullname} onChange={changeData} />
            <input className='form-control mb-3' type='text' placeholder='Enter Email'
              name='email' value={data.email} onChange={changeData} />
            <input className='form-control mb-3' type='password' placeholder='Enter Password'
              name='password' value={data.password} onChange={changeData} />

            <input className='form-control mb-3' type='password' placeholder='Confirm Password'
              name='confirmPassword' value={data.confirmPassword} onChange={changeData} />

            <select
              className="form-control mb-3"
              name="role"
              value={data.role}
              onChange={changeData}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>


            {/* <select className="form-control mb-3">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select> */}
            {error && <p className="text-danger">{error}</p>}

            <input className='btn btn-primary mb-5' type='submit' value='Register' />

          </form>
        </div>
        <div className='col-lg-2'>

        </div>

      </div>

    </section>
  )
}

export default Register