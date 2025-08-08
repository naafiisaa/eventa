
import React from 'react';

const blogPosts = [
  {
    id: 1,
    title: '5 Local Events You Can’t Miss This Month',
    author: 'Eventa Team',
    date: 'May 18, 2025',
    image: 'https://i.ibb.co/s9K2HNFV/images-q-tbn-ANd9-Gc-Tr7-Bb-SPYt5l7iae-I1gb-U96u-Kn-NHXy-Xp-Rvts-Q-s.jpg',
    views: '1.4K views',
    tag: 'Events',
  },
  {
    id: 2,
    title: 'Why Attending Local Workshops Boosts Your Career',
    author: 'Sarah Ali',
    date: 'May 10, 2025',
    image: 'https://i.ibb.co/JjPV294v/selected-rmg-mumitm-8542.jpg',
    views: '2.1K views',
    tag: 'Workshops',
  },
  {
    id: 3,
    title: 'Top 3 sports event',
    author: 'Ali Khan',
    date: 'April 30, 2025',
    image: 'https://i.ibb.co/gZxZJfgv/e2a9bf6fbd5d2693d5738e65ef3fbcac.jpg',
    views: '3.2K views',
    tag: 'Festivals',
  },
  {
    id: 4,
    title: 'Volunteering at Local Events: Why It Matters',
    author: 'Eventa Team',
    date: 'April 25, 2025',
    image: 'https://i.ibb.co/b5CHbpfZ/kabiur-rahman-riyad-p-DQ-h57d-AYw-unsplash.jpg',
    views: '900 views',
    tag: 'Community',
  },
];

const Blogs = () => {
  return (
    <section className="py-6 sm:py-12 px-4  mt-20  text-gray-800">
      <div className="container  mx-auto space-y-8">
        <div className="space-y-2 text-center">
          <h2 className="text-3xl font-bold">Latest From Our Blog</h2>
          <p className=" text-sm    text-gray-600">
            Insights, guides, and highlights on local events near you.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-4 gap-y-8 md:grid-cols-2 lg:grid-cols-4">
          {blogPosts.map(({ id, title, author, date, image, views, tag }) => (
            <article key={id} className="flex flex-col    bg-gray-50 rounded overflow-hidden shadow hover:shadow-md transition">
              <a href="#" aria-label={title}>
                <img
                  alt={title}
                  className="object-cover w-full h-52    bg-gray-300"
                  src={image}
                />
              </a>
              <div className="flex flex-col flex-1 p-6">
                <a  className="text-xs tracking-wider uppercase text-violet-600 hover:underline">{tag}</a>
                <h3 className="flex-1 py-2 text-lg font-semibold leading-snug">{title}</h3>
                <p className="text-sm text-gray-600">By {author}</p>
                <div className="flex flex-wrap justify-between pt-3 space-x-2 text-xs    text-gray-600">
                  <span>{date}</span>
                  <span>{views}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blogs;

