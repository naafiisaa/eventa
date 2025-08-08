
import { useEffect, useState } from 'react';
import { Link } from 'react-router';

const UpcomingEvents = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch('/events.json') 
      .then(res => res.json())
      .then(data => setEvents(data));
  }, []);

  return (
    <section className="py-10 px-4 md:px-8 mx-4 mt-20 bg-blue-100">
   

      <h2 className="text-3xl font-bold text-center mb-8">Upcoming Events</h2>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {events.map(event => (
           <div key={event.id} className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300">
        

            <img src={event.thumbnail} alt={event.name} className="w-full h-48 object-cover" />
            
            <div className="p-4 space-y-2">
              <h3 className="text-xl font-semibold">{event.name}</h3>
              <p className="text-sm text-gray-600">{event.category} • {event.date}</p>
              <p className="text-sm text-gray-600"> {event.location}</p>
              <p className="text-sm text-gray-800 font-medium"> Entry Fee: {event.entryFee}</p>

              <Link to={`/event/${event.id}`}>
                <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition">
                  View More
                </button>
                

              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default UpcomingEvents;
