import react from 'react';
import { NavLink } from 'react-router-dom';

function Navbar() {
    return (
        <>







            <nav className="navbar navbar-expand-lg bg-white shadow-sm">
                <div className="container">
                    {/* Logo */}
                    <NavLink className="navbar-brand d-flex align-items-center" to="/">
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/0/04/Max_Life_Insurance_logo.svg"
                            alt="Logo"
                            height="60"
                            className="me-2"
                        />
                    </NavLink>

                    {/* Toggler for mobile */}
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                        aria-controls="navbarNav"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    {/* Menu Items */}
                    <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/">Home</NavLink>
                            </li>

                            {/* Company Dropdown */}
                            <li className="nav-item dropdown">
                                <NavLink
                                    className="nav-link dropdown-toggle"
                                    to="/company"
                                    role="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    Company
                                </NavLink>
                                <ul className="dropdown-menu">
                                    <li><NavLink className="dropdown-item" to="/company/about">About Us</NavLink></li>
                                    <li><NavLink className="dropdown-item" to="/company/team">Leadership</NavLink></li>
                                </ul>
                            </li>

                            {/* Our Business Dropdown */}
                            <li className="nav-item dropdown">
                                <NavLink
                                    className="nav-link dropdown-toggle"
                                    to="/business"
                                    role="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    Our Business
                                </NavLink>
                                <ul className="dropdown-menu">
                                    <li><NavLink className="dropdown-item" to="/business/life-insurance">CSR</NavLink></li>
                                    <li><NavLink className="dropdown-item" to="/business/other">Maxlife pdf</NavLink></li>
                                </ul>
                            </li>

                            {/* Investor Relations Dropdown */}
                            <li className="nav-item dropdown">
                                <NavLink
                                    className="nav-link dropdown-toggle"
                                    to="/investors"
                                    role="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    Investor Relations
                                </NavLink>
                                <ul className="dropdown-menu">
                                    <li><NavLink className="dropdown-item" to="/investors/report">Reports</NavLink></li>

                                </ul>
                            </li>

                            <li className="nav-item">
                                <NavLink className="nav-link" to="/connect">Connect</NavLink>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Orange top border */}
                <style>{`
        .navbar {
            border-top: 4px solid #f58220; /* Orange line */
        }
        .nav-link.active {
            font-weight: 600;
            color: #f58220 !important; /* Active page highlight */
        }
    `}</style>
            </nav>



        </>
    )
}
export default Navbar;