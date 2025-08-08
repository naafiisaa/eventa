

import React from 'react';

const Banner = () => {
  return (
    <div className="w-full h-[400px] md:h-[500px] relative overflow-hidden  shadow-2xl">
      <div className="carousel w-full h-full">
        {/* Slide 1 */}
        <div id="slide1" className="carousel-item relative w-full">
          <img
            src="https://i.ibb.co/6cD2MgDN/maxim-hopman-xy-Dk-Hkv-DYp4-unsplash.jpg"
            className="w-full object-cover"
            alt="Slide 1"
          />
          
  
  <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent z-10"></div>

 
  <div className="absolute flex flex-col justify-center items-center text-center gap-2 w-full h-full px-4 z-20">
            <h2 className="text-2xl md:text-4xl font-bold   text-white">Discover & Explore Local Events</h2>
            <p className="text-white md:text-lg">Workshops, sports, exhibitions & more in your community.</p>
          </div>
          <div className="absolute flex justify-between transform -translate-y-1/2 left-4 right-4 top-1/2 z-30">
    <a href="#slide3" className="btn btn-circle bg-black bg-opacity-20 border-none text-white hover:bg-opacity-40">
      ❮
    </a>
    <a href="#slide2" className="btn btn-circle bg-black bg-opacity-20 border-none text-white hover:bg-opacity-40">
      ❯
    </a>
  </div>
        </div>

        {/* Slide 2 */}
        <div id="slide2" className="carousel-item relative w-full">
          <img
            src="https://i.ibb.co/0pz2dhgr/teemu-paananen-bzdhc5b3-Bxs-unsplash.jpg"
            className="w-full object-cover"
            alt="Slide 2"
          />
          
  
  <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent z-10"></div>

 
  <div className="absolute flex flex-col justify-center items-center text-center gap-2 w-full h-full px-4 z-20">
        
            <h2 className="text-2xl md:text-4xl font-bold   text-white">Join Exciting Workshops & Conferences</h2>
            <p className="text-white md:text-lg">Learn new skills and network with professionals nearby.</p>
          </div>
          <div className="absolute flex justify-between transform -translate-y-1/2 left-4 right-4 top-1/2 z-30">
    <a href="#slide1" className="btn btn-circle bg-black bg-opacity-20 border-none text-white hover:bg-opacity-40">
      ❮
    </a>
    <a href="#slide3" className="btn btn-circle bg-black bg-opacity-20 border-none text-white hover:bg-opacity-40">
      ❯
    </a>
  </div>
        </div>

        {/* Slide 3 */}
        <div id="slide3" className="carousel-item relative w-full h-[500px]">
 
  <img
    src="https://i.ibb.co/ZRKRQnCr/dannie-jing-3-GZlh-ROZIQg-unsplash.jpg"
    className="w-full h-full object-cover"
    alt="Slide 3"
  />

  
  <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent z-10"></div>

 
  <div className="absolute flex flex-col justify-center items-center text-center gap-2 w-full h-full px-4 z-20">
    <h2 className="text-2xl md:text-4xl font-bold text-white">
      Catch Upcoming Sports & Art Exhibitions
    </h2>
    <p className="text-white md:text-lg">
      Experience thrilling matches and vibrant art displays.
    </p>
  </div>


  <div className="absolute flex justify-between transform -translate-y-1/2 left-4 right-4 top-1/2 z-30">
    <a href="#slide2" className="btn btn-circle bg-black bg-opacity-20 border-none text-white hover:bg-opacity-40">
      ❮
    </a>
    <a href="#slide1" className="btn btn-circle bg-black bg-opacity-20 border-none text-white hover:bg-opacity-40">
      ❯
    </a>
  </div>
</div>

        
      </div>
    </div>
  );
};

export default Banner;