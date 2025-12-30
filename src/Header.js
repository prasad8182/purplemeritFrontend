import React from 'react'
import styles from './styles.module.css'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <section>
      <nav className={`navbar navbar-expand-lg ${styles.navbar}`}>
        <div className="container p-2">

          <Link className={`navbar-brand ${styles.brand}`} to="/">
            Mini User Management System
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mynavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="mynavbar">
            <ul className="navbar-nav ms-auto gap-2">

              <li className="nav-item">
                <Link className="nav-link" to="/register">
                  <button className={styles.signup}>Sign Up</button>
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/loginpage">
                  <button className={styles.loginbtn}>Login</button>
                </Link>
              </li>

            </ul>
          </div>

        </div>
      </nav>
    </section>
  )
}

export default Header
