import React from 'react';
import { Helmet } from 'react-helmet';
 const About = () => {

  return (<>   <Helmet>
        <title>About | Eventa</title>
        <meta name="description" content="Learn more about Event Explorer and our mission." />
      </Helmet>
    <div className="max-w-3xl  bg-purple-100 mt-20 mx-4 lg:mx-auto p-6  text-center">
      <h1 
        className="text-3xl text-center font-bold mb-4 text-purple-700"
        data-aos="fade-down"
      >
        About Eventa
      </h1>

      <p 
        className="text-purple-700 text-lg leading-relaxed"
        data-aos="fade-up"
      >
        <strong>Eventa</strong> is a local event discovery platform designed to help users
        stay connected with what’s happening around them. From professional <span className="font-medium">conferences</span> and
        <span className="font-medium"> workshops</span> to exciting <span className="font-medium">sports events</span> and inspiring
        <span className="font-medium"> art exhibitions</span>, our platform brings the community together by making local
        events easily accessible and engaging.
      </p>

      <p 
        className="text-purple-700 text-lg leading-relaxed mt-4"
        data-aos="fade-right"
      >
        Users can create an account, log in securely, and browse through a curated list of upcoming events. Each event includes
        detailed information such as location, date, category, and entry fees. Users can also view high-quality images, reserve
        their seats, and leave feedback or ratings after attending.
      </p>

      <p 
        className="text-purple-700 text-lg leading-relaxed mt-4"
        data-aos="fade-left"
      >
        Whether you're looking to expand your skills, network with professionals, or simply enjoy a vibrant local experience,
        <strong> Eventa</strong> makes it easy to discover events tailored to your interests.
      </p>
    </div></>
  );
};

export default About;

