import React from 'react';
import { Helmet } from 'react-helmet';
import { NavLink } from 'react-router';

const Notfound = () => {
  
         return (
    <div className="text-center mt-20">
         <Helmet>
        <title>Error | Eventa</title>
        <meta name="description" content="Go to home" />
      </Helmet>
      <h1 className="text-6xl text-red-600 font-bold">404</h1>
      <p className='my-6 text-grey-600'>Page Not Found</p>
      <NavLink to="/" className="btn bg-red-600 text-white">Go Home</NavLink>
    </div>
  );
   
};

export default Notfound;
