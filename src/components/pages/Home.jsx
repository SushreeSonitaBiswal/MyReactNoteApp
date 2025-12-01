import React from 'react';
import People from '../../assets/People.gif';
import cat from '../../assets/cat.gif';
import dog from '../../assets/dog.jpeg';
 
const Home = () => {
  return (
    <div className="bg-gradient-to-br from-white via-blue-200 to-purple-300 dark:from-gray-400 dark:to-gray-800 text-gray-900 dark:text-white">
      {/* First Section */}
      <div className="flex flex-col md:flex-row items-center justify-evenly py-20 px-10">
        <div className="mb-10 md:mb-0">
          <img src={cat} alt="Cat" className="w-[400px] rounded-xl shadow-lg hover:scale-105 transition-transform" />
        </div>
        <div className="max-w-2xl text-center md:text-left">
          <h1 className="font-bold text-5xl text-purple-700 mb-6">
            WELCOME TO <br /> REACT LEARNING
          </h1>
          <h2 className="font-semibold text-2xl text-pink-600 mb-4">
            Build Interactive User Interfaces with Ease Using ReactJS
          </h2>
          <p className="font-medium text-gray-700 dark:text-gray-200 mb-6 leading-relaxed">
            Discover the power of React and how it can help you create dynamic and responsive web applications efficiently.
            React's component-based architecture allows for reusable code, making development more streamlined and maintainable.
            Its virtual DOM ensures high performance by updating only the necessary parts of the UI.
          </p>
          <button 
            className="px-8 py-3 text-white font-extrabold tracking-wide rounded-full 
             bg-gradient-to-r from-purple-700 via-pink-500 to-yellow-400 
             shadow-lg ring-2 ring-offset-2 ring-purple-400 hover:ring-pink-400
             hover:brightness-110 hover:scale-105 active:scale-95
             transition-all duration-300 relative overflow-hidden
             before:absolute before:inset-0 before:bg-white/10 before:rounded-full
             before:opacity-0 hover:before:opacity-100 before:transition-opacity"
            > 
            Explore More
          
            
          </button>
        </div>
      </div>

      {/* Second Section */}
      <div className="flex flex-col md:flex-row items-center justify-around bg-gradient-to-r from-purple-700 via-pink-500 to-yellow-400text-white py-20">
        <div className="text-left max-w-md bg-red-600 p-6 rounded-xl shadow-lg text-white">
          <h1 className="text-3xl font-bold mb-4">Introduction to React</h1>
          <h2 className="text-xl font-semibold mb-2">JSX in React</h2>
          <p className="leading-relaxed">
            JSX is a syntax extension for JavaScript that looks similar to XML or HTML. It's used with React to describe what
            the UI should look like. JSX makes code easier to write and understand.
          </p>
        </div>
        <div className="mt-10 md:mt-0">
          <img src={People} alt="React People" className="w-[500px] h-[400px] rounded-xl shadow-xl" />
        </div>
      </div>

      {/* Third Section */}
      <div className="flex justify-center py-16  dark:bg-gray-800">
        <div className="text-center">
          <p className="text-2xl font-semibold text-purple-600 mb-4">Thank You for Visiting</p>
          <img src={dog} alt="Dog" className="w-[400px] h-[300px] rounded-xl shadow-lg hover:scale-105 transition-transform" />
        </div>
      </div>
    </div>
  );
};

export default Home;
