import React from "react";
import { useNavigate } from "react-router-dom";
import KeepsakeIllustration from "../components/KeepsakeIllustration";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-indigo-50 flex flex-col items-center justify-center text-center p-4">
      <div className="mb-5">
        <KeepsakeIllustration kind="capsule" />
        <p className="text-sm text-gray-600 italic">Oops... where did we land?</p>
      </div>
      <h1 className="text-6xl font-extrabold text-indigo-700 mb-4">404</h1>
      <p className="text-2xl text-gray-700 font-medium mb-2">This time capsule went missing!</p>
      <p className="text-gray-500 mb-6">Or maybe it traveled to another timeline.</p>
      <button
        onClick={() => navigate("/")}
        className="px-6 py-3 bg-indigo-600 text-white rounded-full transition duration-200 hover:bg-indigo-700 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"
      >
        Go Back to Safety
      </button>
    </main>
  );
};

export default NotFound;
