
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { useParams } from "react-router";
import Swal from "sweetalert2";

const Details = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    fetch("/events.json")
      .then((res) => res.json())
      .then((data) => {
        const foundEvent = data.find((ev) => ev.id == id);
        setEvent(foundEvent);
      });
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    Swal.fire("Success!", "Your seat has been reserved!", "success");
    e.target.reset();
  };

  if (!event) {
    return <div className="text-center font-bold text-purple-700 my-20">Events coming soon...</div>;
  }

  return (
    <section className="p-6 max-w-4xl mx-auto bg-white rounded-lg shadow-md my-8">
      <Helmet>
         <title>{event.name} | Eventa</title>
        <meta name="description" content="Details of the event." />
      </Helmet>
      <img src={event.thumbnail} alt={event.name} className="w-full h-64 object-cover rounded" />

      <h2 className="text-3xl font-bold mt-4 mb-2">{event.name}</h2>
      <p className="text-gray-600 mb-1"><strong>Category:</strong> {event.category}</p>
      <p className="text-gray-600 mb-1"><strong>Date:</strong> {event.date}</p>
      <p className="text-gray-600 mb-1"><strong>Location:</strong> {event.location}</p>
      <p className="text-gray-600 mb-1"><strong>Entry Fee:</strong> {event.entryFee}</p>
      <p className="text-gray-700 mt-4">{event.description}</p>

      <hr className="my-6" />

      <form onSubmit={handleSubmit} className="space-y-4">
        <h3 className="text-2xl font-semibold">Reserve a Seat</h3>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          className="w-full border border-gray-300 p-2 rounded"
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
          className="w-full border border-gray-300 p-2 rounded"
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded"
        >
          Reserve Seat
        </button>
      </form>
    </section>
  );
};

export default Details;
