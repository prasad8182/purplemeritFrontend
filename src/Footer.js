import React from "react";
import styles from './styles.module.css'
const Footer = () => {
    return (
        <section>
            <div className='container-fluid p-0'>
                <div className={styles.footers}>
                    <div className='container'>
                        <div className='row p-3'>
                            <div className='col-lg-6'>
                                <p>&copy; Copyrights 2025 Mini User Management System All rights reserved.</p>
                            </div>
                            <div className='col-lg-6'>
                                <p>Designed AND Developped By <span>@NsPrasad</span> </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}

export default Footer