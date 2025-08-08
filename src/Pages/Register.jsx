import React, { useContext, useState } from 'react';
import Swal from 'sweetalert2';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { NavLink, useLocation, useNavigate } from 'react-router';
import { valueConText } from '../LayOuts/HomeLayOut';
import { updateProfile } from 'firebase/auth';
import { Helmet } from 'react-helmet';
import { FcGoogle } from 'react-icons/fc';

const Register = () => {
  const showToast = (icon, message) => {
    Swal.fire({
      toast: true,
      position: 'top-end',
      icon,
      title: message,
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
    });
  };
 const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";

  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);

  const { handleRegister, handleGoogleLogin } = useContext(valueConText);

  const handleSubmit = (e) => {
    e.preventDefault();

    const fullname = e.target.fullname.value;
    const photo = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    if (!/^(?=.*[a-z])(?=.*[A-Z]).{6,}$/.test(password)) {
      showToast('error', 'Password must have uppercase, lowercase & 6+ characters');
      return;
    }

    if (password !== confirmPassword) {
      showToast('error', 'Passwords do not match');
      return;
    }

    handleRegister(email, password)
      .then((userCredential) => {
        const user = userCredential.user;

        updateProfile(user, {
          displayName: fullname,
          photoURL: photo,
        })
          .then(() => {
            showToast('success', 'Registered successfully!');
            navigate(from, { replace: true }); 
          })
          .catch(() => {
            showToast('error', 'Profile update failed');
          });
      })
      .catch((err) => {
        showToast('error', err.message);
      });
  };

  const handleGoogleSignup = () => {
    handleGoogleLogin()
      .then(() => {
        showToast('success', 'Signed up with Google!');
        navigate(from, { replace: true }); 
      })
      .catch(() => {
        showToast('error', 'Google Sign-up Failed');
      });
  };

  return (
    <div className="flex flex-col max-w-md mx-auto mt-[100px] p-6 rounded-md sm:p-10 bg-black text-white">
   <Helmet>
        <title>Register | Eventa</title>
        <meta name="description" content="Sign up and discover exciting local events near you." />
      </Helmet>
      <div className="mb-8 text-center">
        <h1 className="my-3 text-4xl font-bold">Register Now</h1>
        <p className="text-sm">Register a new account</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-12">
        <div className="space-y-4">
          <div>
            <label htmlFor="fullname" className="block mb-2 text-sm">Full name</label>
            <input type="text" name="fullname" id="fullname" placeholder="Type your full name"
              className="w-full px-3 py-2 border rounded-md border-gray-300 text-black bg-white" />
          </div>
          <div>
            <label htmlFor="email" className="block mb-2 text-sm">Email address</label>
            <input type="email" name="email" id="email" placeholder="leroy@jenkins.com"
              className="w-full px-3 py-2 border rounded-md border-gray-300 text-black bg-white" />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label htmlFor="password" className="text-sm">Password</label>
            </div>
            <div className="relative">
              <input type={passwordVisible ? 'text' : 'password'} name="password" placeholder="******"
                className="w-full px-3 py-2 border bg-white text-black rounded-md" />
              <span onClick={() => setPasswordVisible(!passwordVisible)}
                className="absolute right-3 top-2 cursor-pointer text-gray-600">
                {passwordVisible ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>

          <div className="flex justify-between mb-2">
            <label htmlFor="confirmPassword" className="text-sm">Confirm Password</label>
          </div>
          <div className="relative mt-4">
            <input type={confirmVisible ? 'text' : 'password'} name="confirmPassword" placeholder="******"
              className="w-full px-3 py-2 border rounded-md bg-white text-black" />
            <span onClick={() => setConfirmVisible(!confirmVisible)}
              className="absolute right-3 top-2 cursor-pointer text-gray-600">
              {confirmVisible ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <label className="block mb-2 text-sm">Photo URL</label>
          <input name="photo" type="text"
            className="w-full px-3 py-2 border rounded-md bg-white text-black"
            placeholder="Photo URL" required />
        </div>

        <div className="space-y-2">
          <button type="submit" className="w-full px-8 py-3 font-semibold rounded-md bg-violet-600">
            Register
          </button>
          <button
  type="button"
  onClick={handleGoogleSignup}
  className="w-full px-8 py-3 font-semibold rounded-md bg-white text-violet-600 border border-violet-600 mt-2 flex items-center justify-center gap-2"
>
  <FcGoogle className="text-xl" />
  Sign Up with Google
</button>
          <p className="px-6 text-sm text-center">Already have an account?
            <NavLink to="/login" className="hover:underline text-violet-600 ml-1">Sign In</NavLink>.
          </p>
        </div>
      </form>
    </div>
  );
};

export default Register;
