import React from 'react';
 

const Contact = () => {
  return (
    <div className="flex flex-col md:flex-row  p-6 bg-gray-100 h-[630px]">
      {/* Left Side */}
      <div className="md:w-1/2 flex items-center justify-center p-6 bg-gradient-to-br from-blue-400 to-purple-500 text-white text-2xl font-bold rounded-lg shadow-md font-bold ">
        If you Have Any Suggestions.<br/> Please Don't Hesitate <br/>To Reach Out To Us.
        <div> <img src="https://vunetsystems.com/wp-content/uploads/2022/06/Contact-Us-animation.gif" alt="Description" /></div>
      </div>
      

      {/* Right Side - Form */}
      <div className="md:w-1/2 p-8 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">Contact Us</h2>
        <form className="flex flex-col space-y-4">
          <div>
            <label htmlFor="name" className="block text-gray-600 font-medium mb-1">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-gray-600 font-medium mb-1">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          <div>
            <label htmlFor="textarea" className="block text-gray-600 font-medium mb-1">Message</label>
            <textarea
              id="textarea"
              name="textarea"
              rows="4"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-gradient-to-r from-pink-500 to-yellow-500 text-white py-2 px-6 rounded-lg font-semibold hover:from-yellow-500 hover:to-pink-500 transition duration-300"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
