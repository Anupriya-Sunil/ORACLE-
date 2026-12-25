import React from 'react'
import { Link } from 'react-router'
import BasicsRouter from '../../Routes/BasicsRouter'

const HomePage = () => {
    return (
        <div>HomePage<br />

            <Link to="/Basics/Usestatehook">Go to UseStateHook</Link><br />
            <Link to="/Basics/Counter">Go to Counter</Link> <br/>
            <Link to="/Basics/Register">Go to Registeration</Link><br />
            <Link to="/Basics/UseEffectHook">Go to UseEffectHook</Link><br/>
            <Link to="/Basics/UserReg ">Go to Registeration</Link><br />
            <BasicsRouter />
        </div>
    )
}

export default HomePage