import React, { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom"; // make sure 'react-router-dom'
import { valueConText } from "../LayOuts/HomeLayOut";
import { signOut } from "firebase/auth";

const Navbar = () => {
  const { user, handleSignout } = useContext(valueConText);
  const navigate = useNavigate();

  const logoutHandler = () => {
    handleSignout()
      .then(() => {
        navigate("/login"); 
      })
      .catch((error) => {
        console.error("Logout failed:", error);
      });
  };

  return (
   <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className=" mr-2 lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="purple"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
  tabIndex={0}
  className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 p-2  w-52 shadow"
>
  <li>
    <NavLink to="/" className={({ isActive }) => isActive ? "underline text-purple-700 font-semibold" : ""}>Home</NavLink>
  </li>
  <li>
    <NavLink to="/about" className={({ isActive }) => isActive ? "underline text-purple-700 font-semibold" : ""}>About</NavLink>
  </li>
  <li>
    <NavLink to="/contact" className={({ isActive }) => isActive ? "underline text-purple-700 font-semibold" : ""}>Contact</NavLink>
  </li>
  <li>
    <NavLink to="/my-profile" className={({ isActive }) => isActive ? "underline text-purple-700 font-semibold" : ""}>My Profile</NavLink>
  </li>
</ul>

        </div>
       
        <div className="flex items-center gap-2 lg:gap-3">
           
            <img
              src="https://i.ibb.co/twXkhcR0/EVENTS-graphic-smaller-1-ol5eor2ag4lrjz8rqxaxlagdiiw2x176zswba0bu3c.jpg"
              alt="Eventa Logo"
              className=" h-10 w-10 md:h-12 md:w-12 lg:h-12 lg:w-12 object-contain"
            />
            <h3 className="lg:text-2xl text-purple-700 text-2xl font-bold lg:mb-2">Eventa</h3>
          </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "underline text-purple-700 font-semibold" : ""
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "underline text-purple-700 font-semibold" : ""
              }
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? "underline text-purple-700 font-semibold" : ""
              }
            >
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/my-profile"
              className={({ isActive }) =>
                isActive ? "underline text-purple-700 font-semibold" : ""
              }
            >
              My Profile
            </NavLink>
          </li>
        </ul>
      </div>

      <div className="navbar-end">
        {user ? (
          <div className="dropdown dropdown-end">
            <label
              tabIndex={0}
              className="btn btn-ghost btn-circle avatar cursor-pointer"
            >
              <div className="w-10 rounded-full" title={user?.displayName}>
                <img
                  alt="Profile"
                  src={user?.photoURL || "/default-profile.png"}
                />
              </div>
            </label>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
            >
              <li>
                <p>Welcome! {user?.displayName}</p>
              </li>
              
              <li>
                <Link to="/my-profile">My Profile</Link>
              </li>
              <li>
                <button onClick={handleSignout} className="w-full text-left">
                  Logout
                </button>
              </li>
            </ul>
            <button  className="btn md:ml-4 ml-1 lg:ml-4 bg-purple-100 text-purple-700 " onClick={handleSignout}>
                  Logout
                </button>
          </div>
        ) : (
          <div>
            <Link to="/login" className=" text-purple-700 bg-purple-100 btn md:mr-6 mr-2 lg:mr-6">
              Sign In
            </Link>
         
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;