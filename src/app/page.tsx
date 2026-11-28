import React from "react";

const Home = (): React.JSX.Element => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold">Welcome to the Home Page</h1>
      <p className="mt-4 text-lg text-gray-600">
        This is a sample Next.js application.
      </p>
    </div>
  );
};

export default Home;
