import React from 'react'
import "./Nav.css"
import { Link } from "react-router-dom";

const Nav = () => {
    return (
        <div className='Nav'>
            <h1>Personal Task Manager</h1>
            <hr style={{ marginTop: "-20px", border: "1px solid white"}}></hr>
            <nav className='components'>
                <Link to="/">Home</Link>
                <Link to="/history">History</Link>
                <Link to="/ongoing">Ongoing</Link>
            </nav>
        </div>
    )
}

export default Nav