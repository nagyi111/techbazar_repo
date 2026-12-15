import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { GrTechnology } from 'react-icons/gr';
import { MdLogin, MdLogout } from 'react-icons/md';
import { UserContext } from '../context/UserContext';

export const Header = () => {

    const { user, logoutUser, isLoggedIn } = useContext(UserContext)

    const isGoogleUser = user?.providerData.some(
        provider => provider.providerId === "google.com"
    )

    const navigate = useNavigate()

    const navLinkClass = ({ isActive }) =>
        `btn ${isActive ? 'bg-fuchsia-700 text-white' : ''}`;

    const handleLogout = async () => {
        await logoutUser()
        navigate('/')
    }

    return (
        <header className="shadow-sm bg-indigo-950">
            <div className="navbar max-w-7xl mx-auto px-4">
                <div className="hidden sm:block flex-1">
                    <NavLink to="/" className="text-2xl font-bold text-fuchsia-600">
                        <GrTechnology />
                    </NavLink>
                </div>
                <div className="flex items-center gap-2">
                    <NavLink to="/" className={navLinkClass}>
                        Kezdőlap
                    </NavLink>
                    {isLoggedIn && isGoogleUser && user.photoURL && (
                        <button className="btn">
                            <img
                                src={user.photoURL}
                                alt="Profilkép"
                                className="w-8 h-8 rounded-full"
                            />
                        </button>
                    )}
                    <NavLink to="/products" className={navLinkClass}>
                        Termékek
                    </NavLink>
                    {isLoggedIn &&
                    <NavLink to="/add-product" className={navLinkClass}>
                        Hirdetés hozzáadása</NavLink>}
                    {isLoggedIn ?
                        <button onClick={handleLogout} className="btn">
                            <MdLogout />
                        </button>
                        :
                        <NavLink to="/login" className={navLinkClass}>
                            <MdLogin />
                        </NavLink>
                    }
                    

                </div>
            </div>
        </header>
    );
};