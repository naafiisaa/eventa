import React from 'react';
import Navbar from '../Components/Navbar';
import Banner from '../Components/Banner';
import Review from '../Components/Review';
import Blogs from '../Components/Blogs';
import UpcomingEvents from '../Components/UpcomingEvents';
import { Helmet } from 'react-helmet';

const Home = () => {
    return (
        <div>
           <Helmet>
        <title>Home | Event Explorer</title>
        <meta name="description" content="Discover exciting local events near you." />
      </Helmet>
          <Banner></Banner> 
          
          <Blogs></Blogs>
          <UpcomingEvents></UpcomingEvents>
          <Review></Review>
        </div>
    );
};

export default Home;