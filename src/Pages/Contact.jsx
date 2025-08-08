
import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Swal from 'sweetalert2';
import { Helmet } from 'react-helmet';

const Contact = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
   
    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: 'success',
      title: 'Message sent successfully!',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
    });

 
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="max-w-3xl h-full mt-20 mx-4  lg:mx-auto p-6 bg-gradient-to-br from-blue-300  to-blue-800 text-white rounded-xl shadow-lg">
      
      <Helmet>
        <title>Contact | Eventa</title>
        <meta name="description" content="Contact Eventa for query." />
      </Helmet><h2
        className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-6 text-white "
        data-aos="fade-down"
      >
        Contact Us
      </h2>

      <p className="text-center text-white mb-8" data-aos="fade-up">
    Have questions about an event, partnership opportunities, or feedback? 
        We'd love to hear from you. Use the form below to get in touch with our team.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6" data-aos="fade-up">
        <div>
          <label className="block mb-1 font-medium text-white">Your Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            type="text"
            placeholder="Your name"
            className="w-full  bg-white text-blue-600 border border-blue-600 rounded-lg p-3 "
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-white">Your Email</label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            type="email"
            placeholder="you@example.com"
            className="w-full bg-white text-blue-600 border border-blue-600 rounded-lg p-3 "
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-white">Message</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Type your message..."
            rows="5"
            className="w-full bg-white text-blue-600 border border-blue-600 rounded-lg p-3 "
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg  "
        >
          Send Message
        </button>
      </form>

      <div className="mt-8 text-center text-sm text-white" data-aos="fade-up">
        Or reach us at{' '}
        <a
          href="mailto:support@eventa.com"
          className="text-blue-400 underline hover:text-blue-300"
        >
          support@eventa.com
        </a>
      </div>
    </div>
  );
};

export default Contact;
