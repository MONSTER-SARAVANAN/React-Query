import React from 'react';

const Home = () => {
  const neonTextShadow = (color) => ({
    textShadow: `0 0 5px ${color}, 0 0 10px ${color}, 0 0 15px ${color}, 0 0 20px ${color}`
  });

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] p-4 bg-black">
      <h1
        className="text-5xl font-extrabold mb-6 animate-fade-in"
        style={{ color: '#00FFFF', ...neonTextShadow('#00FFFF') }} 
      >
        Welcome Home!
      </h1>
      <p
        className="text-xl text-center max-w-xl"
        style={{ color: '#FF69B4', ...neonTextShadow('#FF69B4') }} 
      >
        This is the home page of your application. Navigate using the links above.
      </p>
    </div>
  );
};

export default Home;