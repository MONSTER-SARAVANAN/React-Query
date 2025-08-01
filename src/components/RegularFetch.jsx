import axios from 'axios';
import React, { useEffect, useState } from 'react';

const RegularFetch = () => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const fetchPosts = async () => {
    try {
      const response = await axios.get("http://localhost:3001/posts");
      setPosts(response.data);
    } catch (error) {
      setIsError(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const neonGlowStyle = (color) => ({
    textShadow: `0 0 5px ${color}, 0 0 10px ${color}, 0 0 15px ${color}, 0 0 20px ${color}`
  });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] p-4 bg-black">
        <p
          className="text-2xl font-semibold animate-pulse"
          style={{ color: '#00FFFF', ...neonGlowStyle('#00FFFF') }} // Cyan neon
        >
          Please wait while loading posts...
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] p-4 bg-black">
        <p
          className="text-2xl font-semibold"
          style={{ color: '#FF00FF', ...neonGlowStyle('#FF00FF') }} 
        >
          Error in fetching data. Please try again later.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] p-4 bg-black">
      <h1
        className="text-5xl font-extrabold mb-6 animate-fade-in"
        style={{ color: '#00FF00', ...neonGlowStyle('#00FF00') }} 
      >
        Regular Fetch Posts Example
      </h1>
      {posts.length > 0 ? (
        <div className="bg-transparent p-6 rounded-2xl w-full max-w-2xl border-2 border-cyan-500 shadow-neon-cyan">
          <h2
            className="text-3xl font-extrabold mb-4"
            style={{ color: '#00FFFF', ...neonGlowStyle('#00FFFF') }} 
          >
            Posts:
          </h2>
          <div className="space-y-4">
            {posts.map(post => (
              <div
                key={post.id}
                className="bg-transparent p-4 rounded-lg border border-purple-500 shadow-neon-purple"
              >
                <h3
                  className="text-2xl font-bold mb-2"
                  style={{ color: '#FF69B4', ...neonGlowStyle('#FF69B4') }} 
                >
                  {post.title}
                </h3>
                <p
                  className="text-lg"
                  style={{ color: '#9ACD32', ...neonGlowStyle('#9ACD32') }} 
                >
                  {post.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p
          className="text-xl"
          style={{ color: '#FFFF00', ...neonGlowStyle('#FFFF00') }}  
        >
          No posts to display.
        </p>
      )}
    </div>
  );
};

export default RegularFetch;