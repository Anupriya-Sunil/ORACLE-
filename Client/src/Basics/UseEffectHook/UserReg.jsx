import React from 'react'
import Styles from './UserReg.module.css'
import { useState } from 'react'
import { useEffect } from 'react'

const UserReg = () => {

    useEffect(() => {
        setName(prompt("Enter your name"))
        setEmail(prompt("Enter your Email"))
        setContact(prompt("Enter your contact"))
        setAddress(prompt("Enter your Address"))
        setPassword(prompt("Enter your Password"))

    }, [])
    const [name, setName] = useState("")
    const [Email, setEmail] = useState("")
    const [contact, setContact] = useState("")
    const [address, setAddress] = useState("")
    const [password, setPassword] = useState("")
    console.log(name, Email, contact, address, password);

    return (
        <div>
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
    )
}
export default UserReg