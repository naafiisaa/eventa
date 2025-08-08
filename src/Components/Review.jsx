

import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

const reviews = [
  {
    id: 1,
    name: "Tanvir Hasan",
    event: "Dhaka Tech Summit 2025",
    feedback: "The summit was well-organized and the speakers were very insightful. Learned a lot about AI and innovation.",
    rating: 5,
  },
  {
    id: 2,
    name: "Sadia Rahman",
    event: "Art Fest Chittagong",
    feedback: "Great collection of local artworks! Loved the vibrant atmosphere and cultural depth.",
    rating: 4.5,
  },
  {
    id: 3,
    name: "Imran Kabir",
    event: "Youth Sports Meet",
    feedback: "Energetic and motivating. Perfect platform for young athletes to showcase their talent.",
    rating: 4,
  },
  {
    id: 4,
    name: "Ahad Khan",
    event: "Youth Art Gallery",
    feedback: " Perfect platform for young artists to showcase their talent and get appreciation.",
    rating: 4,
  },
];

const renderStars = (rating) => {
  const stars = [];

  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<FaStar key={i} className="text-yellow-500" />);
    } else if (rating >= i - 0.5) {
      stars.push(<FaStarHalfAlt key={i} className="text-yellow-500" />);
    } else {
      stars.push(<FaRegStar key={i} className="text-gray-400" />);
    }
  }12

  return stars;
};

const Review = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="py-6 sm:py-12 px-4  bg-blue-100 mx-4  px-4  mt-20 ">
      <h2 
        className="text-3xl font-bold text-center text-blue-600 mb-8"
        data-aos="fade-down"
      >
        Attendee Reviews
      </h2>

      <div className="grid md:grid-cols-2 gap-6" data-aos="fade-up">
        {reviews.map((review) => (
          <div 
            key={review.id}
            className="bg-purple-100 shadow-md rounded-lg p-6 border border-gray-100 hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-gray-800">{review.name}</h3>
            <p className="text-sm text-gray-500 mb-2">Event: {review.event}</p>
            <p className="text-gray-700 mb-3">"{review.feedback}"</p>
            <div className="flex gap-1">
              {renderStars(review.rating)}
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-10 text-gray-600 text-sm" data-aos="fade-up">
        Want to share your experience? Leave a review after attending any event!
      </div>
    </div>
  );
};

export default Review;