import React from 'react'
import styles from './styles.module.css'
const HomePage = () => {
  return (
    <section className={`container-fluid ${styles.home}`}>
      <div className='container'>
        <div className='row'>
          <div className={`col-lg-6 p-2${styles.homediv}`}>
            <div className={`${styles.hometext}`}>
              <h2>Welcome To Mini User ManageMent System</h2>
            </div>
          </div>
           
        </div>
      </div>
    </section>
  )
}

export default HomePage