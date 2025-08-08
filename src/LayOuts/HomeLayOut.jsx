import React, { createContext, useEffect, useState } from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  GoogleAuthProvider, 
} from 'firebase/auth';
import { auth } from '../firebase/firebase.config';

export const valueConText = createContext();

const HomeLayOut = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleRegister = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const handleLogin = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const handleSignout = () => {
    setLoading(true);
    return signOut(auth);
  };

  const updateProfileInfo = (name, photo) => {
    return updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photo,
    });
  };


  const googleProvider = new GoogleAuthProvider();
  const handleGoogleLogin = () => {
    setLoading(true);
    return signInWithPopup(auth, googleProvider);
  };

 
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const contextValues = {
    handleLogin,
    handleRegister,
    handleGoogleLogin,
    handleSignout,
    updateProfileInfo,
    setUser,
    setLoading,
    user,
    loading,
  };

  return (
   
    <valueConText.Provider value={contextValues}>
      {children}
     
     
  <Navbar />
  
    <Outlet /> 
 
  <Footer />


    </valueConText.Provider>
    
  );
};

export default HomeLayOut;