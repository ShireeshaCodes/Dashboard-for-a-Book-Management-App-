import React, { useState, useEffect } from "react";
import Spinner from "./Spinner";

const About = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000); // show spinner 2 sec
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Spinner size={16} duration={4} />;

  return (
    <div className="min-h-screen bg-gray-100 pt-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-8">
        <h1 className="text-3xl font-bold mb-4 text-blue-700">About This App</h1>
        <p className="text-gray-700 mb-4">
          This Book Management Dashboard is built with <strong>React.js</strong>, <strong>Redux Toolkit</strong>, and <strong>Tailwind CSS</strong>.
        </p>
        <ul className="list-disc pl-6 text-gray-700 space-y-1">
          <li>View, add, edit, and delete books</li>
          <li>Search books by title or author</li>
          <li>Pagination with 10 items per page</li>
          <li>Responsive and mobile-friendly UI</li>
          <li>Custom toast notifications for actions</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
