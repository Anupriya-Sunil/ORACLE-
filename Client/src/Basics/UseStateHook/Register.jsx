import React from 'react'
import Styles from './Register.module.css'
import { useState } from 'react'
const Register = () => {
    const [name, setName] = useState("")
    const [Email, setEmail] = useState("")
    const [contact, setContact] = useState("")
    const [address, setAddress] = useState("")
    const [password, setPassword] = useState("")
    console.log(name, Email, contact, address, password);

    return (
        <div>
            <div>

                <div className={Styles.mainContainer}>
                    <div className={Styles.Container}>
                        <div className={Styles.subContainer}>
                            <div className={Styles.titleContainer}>
                                <div className={Styles.title}>
                                    Registration Form
                                </div>

                                <input type="text" placeholder="Enter your name" onChange={(e) => setName(e.target.value)} className={Styles.inp} />

                                <input type="text" placeholder="Enter your contact" onChange={(e) => setContact(e.target.value)} className={Styles.inp} />

                                <input type="text" placeholder="Enter your address" onChange={(e) => setAddress(e.target.value)} className={Styles.inp} />

                                <input type="text" placeholder="Enter your email " onChange={(e) => setEmail(e.target.value)} className={Styles.inp} />

                                <input type="password" placeholder="Enter your password" onChange={(e) => setPassword(e.target.value)} className={Styles.inp} />

                                <button className={Styles.btn}>Register</button>
                            </div>
                        </div>

                    </div>
                    <div className={Styles.Container}>
                        <div className={Styles.subContainer}>
                            <div className={Styles.titleContainer}>
                                <div className={Styles.title}>
                                    My Details
                                </div>
                            </div>
                            <div className={Styles.inp}>
                                <div>Name: </div>
                                {name}<br />
                            </div>
                            <div className={Styles.inp}>
                                <div>Contact:</div>
                                {contact}<br />
                            </div>
                            <div className={Styles.inp}>
                                <div>Address:</div>
                                {address}<br />
                            </div>
                            <div className={Styles.inp}>
                                <div>Email:</div>
                                {Email}<br />
                            </div>
                            <div className={Styles.inp}>
                                <div>Password:</div>
                                {password}<br />
                            </div>

                        </div>

                    </div>

                </div>
            </div>

        </div>




    )
}

export default Register