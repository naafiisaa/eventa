import React, { useContext } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import { valueConText } from '../LayOuts/HomeLayOut';
import { Helmet } from 'react-helmet';


const LogIn = () => {
  const { handleLogin, setUser } = useContext(valueConText);
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";

  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    handleLogin(email, password)
      .then((userCredential) => {
        const currentUser = userCredential.user;
        setUser(currentUser);

        Swal.fire({
          icon: 'success',
          title: 'Login Successful!',
          showConfirmButton: false,
          timer: 1500,
        }).then(() => {
          navigate(from, { replace: true });
        });
      })
      .catch((error) => {
        console.log(" Login Error:", error.code, error.message); 

        let msg = "Login failed. Please try again.";
        if (error.code === "auth/user-not-found") {
          msg = "No user found with this email.";
        } else if (error.code === "auth/wrong-password") {
          msg = "Incorrect password.";
        } else if (error.code === "auth/invalid-email") {
          msg = "Invalid email format.";
        }

        Swal.fire({
          icon: 'error',
          title: 'Login Failed',
          text: msg,
        });
      });
  };

  return (
    <div className="w-full max-w-md p-4 rounded-md shadow sm:p-8 mx-auto mt-[100px] bg-gray-50 text-gray-800">
         <Helmet>
        <title>Log In | Eventa</title>
        <meta name="description" content="Sign in and discover exciting local events near you." />
      </Helmet>
      <h2 className="mb-3 text-3xl font-semibold text-center">Sign In to your account</h2>
      <p className="text-sm text-center text-gray-600">
        Don’t have an account?
        <Link to="/register" className="focus:underline text-blue-600 hover:underline"> Sign up here</Link>
      </p>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-8 mt-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm">Email address</label>
            <input
              type="email"
              name="email"
              required
              id="email"
              placeholder="example@email.com"
              className="w-full px-3 py-2 border rounded-md border-gray-300 bg-gray-50 text-gray-800 focus:border-violet-600"
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <label htmlFor="password" className="text-sm">Password</label>
              <button
  type="button"
  onClick={() => {
    const emailInput = document.querySelector('input[name="email"]');
    const emailValue = emailInput?.value || '';
    navigate('/forgotpassword', { state: { email: emailValue } });
  }}
  className="text-xs hover:underline text-gray-600"
>
  Forgot password?
</button>

            </div>
            <input
              type="password"
              name="password"
              required
              id="password"
              placeholder="******"
              className="w-full px-3 py-2 border rounded-md border-gray-300 bg-gray-50 text-gray-800 focus:border-violet-600"
            />
          </div>
        </div>
        <button type="submit" className="w-full px-8 py-3 font-semibold rounded-md bg-violet-600 text-white">
          Sign in
        </button>
      </form>
    </div>
  );
};

export default LogIn;