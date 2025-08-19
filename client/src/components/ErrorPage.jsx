import React from 'react';
import { useNavigate } from 'react-router-dom';

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4 text-center">
      <h1 className="text-7xl font-bold text-indigo-600">404</h1>
      <p className="text-2xl mt-4 font-semibold text-gray-800">Page Not Found</p>
      <p className="text-gray-500 mt-2">Sorry, the page you’re looking for doesn’t exist or has been moved.</p>
      <button
        onClick={() => navigate('/')}
        className="mt-6 px-6 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
      >
        Go to Homepage
      </button>
    </div>
  );
};

export default ErrorPage;
