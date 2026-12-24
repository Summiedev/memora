import React from "react";
import { useNavigate } from "react-router-dom";
import KeepsakeIllustration from "../components/KeepsakeIllustration";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <main className="app-shell min-h-screen flex flex-col items-center justify-center text-center p-5">
      <div className="mb-5 rounded-[2rem] border border-violet-100 bg-white/75 p-6 shadow-xl shadow-violet-900/5">
        <KeepsakeIllustration kind="capsule" />
        <p className="text-sm text-violet-600 italic">Oops, this page slipped out of the memory book.</p>
      </div>
      <h1 className="chewy text-6xl text-violet-700 mb-4">404</h1>
      <p className="text-xl text-slate-700 font-semibold mb-2">We couldn’t find that page.</p>
      <p className="text-slate-500 mb-6">Your saved memories are still tucked away safely.</p>
      <button
        onClick={() => navigate("/")}
        className="min-h-11 rounded-full bg-violet-600 px-6 py-3 font-semibold text-white shadow-md shadow-violet-900/15 transition duration-200 hover:bg-violet-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
      >
        Go Back to Safety
      </button>
    </main>
  );
};

export default NotFound;
