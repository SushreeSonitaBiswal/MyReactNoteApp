import React from 'react';
import download from '../../assets/download.jpeg';
import images from '../../assets/images.jpeg';
import dog from '../../assets/dog.jpeg';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-400 to-pink-300 py-16 px-6">
      {/* First Section */}
      <div className="flex flex-col md:flex-row items-center justify-evenly bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-10 mb-12">
        <div className="max-w-xl mb-8 md:mb-0">
          <h1 className="font-bold text-5xl text-teal-600 dark:text-teal-300 mb-6">
            WELCOME <br /> TO REACT NOTES 📕
          </h1>
          <p className="text-lg leading-relaxed">
            A well-structured platform to help developers and <br />
            students master React.js from the basics to <br />
            advanced concepts. Learn with interactive <br />
            examples, organized notes, and real-world projects.
          </p>
          <button className="mt-8 text-white px-8 py-3 rounded-full font-semibold
            bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500
            hover:from-yellow-500 hover:via-red-500 hover:to-pink-500
            transition-all duration-300">
            Start Learning Now
          </button>
        </div>
        <div>
          <img src={download} alt="React Learning" className="rounded-xl w-80 shadow-lg" />
        </div>
      </div>

      {/* Our Images Section */}
      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl text-center">
          <p className="text-xl font-semibold mb-4 text-purple-600">Our Images</p>
          <img src={images} alt="Gallery" className="rounded-lg hover:scale-105 transition-transform duration-300 shadow-md" />
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl text-center">
          <p className="text-xl font-semibold mb-4 text-blue-600">Thank You for Coming</p>
          <img src={dog} alt="Thank You" className="rounded-lg hover:scale-105 transition-transform duration-300 shadow-md" />
        </div>
      </div>
    </div>
  );
};

export default About;
