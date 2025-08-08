import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router';

import Swal from 'sweetalert2';

const ForgetPassword = () => {
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || '');

  const handleReset = async (e) => {
    e.preventDefault();

    if (!email) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Please enter your email address!',
      });
      return;
    }


    const result = await Swal.fire({
      icon: 'success',
      title: 'Reset link sent!',
      text: 'Click OK to open Gmail.',
      confirmButtonText: 'Open Gmail',
    });

    if (result.isConfirmed) {
      window.location.href = 'https://mail.google.com';
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
         <Helmet>
        <title>Forgot Password | Eventa</title>
        <meta name="description" content="Forgot password." />
      </Helmet>
      <form
        onSubmit={handleReset}
        className="bg-white shadow-md rounded px-8 pt-6 pb-8 w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Reset Password</h2>

        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
          Email Address
        </label>
        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          className="shadow appearance-none border rounded w-full py-2 px-3 mb-4 text-gray-700"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Reset Password
        </button>
      </form>
    </div>
  );
};

export default ForgetPassword;



