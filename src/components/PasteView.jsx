import React from 'react';
import { useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const PasteView = () => {
  const allPastes = useSelector((state) => state.paste.pastes);
  const { id } = useParams();

  const paste = allPastes.find((p) => p._id === id);

  const handleCopy = () => {
    navigator.clipboard.writeText(paste.content);
    toast.success('Copied to clipboard!');
  };

  if (!paste) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 text-red-400 text-xl font-semibold">
        Paste not found. <Link to="/" className="ml-2 underline text-blue-400 hover:text-blue-600">Go back</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] text-white py-10 px-4">
      <div className="max-w-3xl mx-auto bg-[#1f2937] p-8 rounded-xl shadow-xl border border-gray-700 relative overflow-hidden">

        {/* Background Glow Effect */}
        <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-purple-500 opacity-20 rounded-full blur-3xl animate-pulse"></div>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-pink-500 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
          {paste.title}
        </h1>

        {/* Paste Content */}
        <div className="bg-[#111827] p-5 rounded-md border border-gray-600 shadow-md mb-6 overflow-x-auto transition-all duration-300 hover:shadow-pink-500/40">
          <pre className="whitespace-pre-wrap text-gray-300 leading-relaxed font-mono text-[15px]">
            {paste.content}
          </pre>
        </div>

        {/* Footer with Copy & Created Date */}
        <div className="flex items-center justify-between text-sm text-gray-400">
          <span>📅 {new Date(paste.createdAt).toLocaleString()}</span>

          <button
            onClick={handleCopy}
            className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-4 py-1.5 rounded-full font-medium text-white shadow-lg hover:scale-105 transition-transform duration-200"
          >
            📋 Copy
          </button>
        </div>

        {/* Back Button */}
        <div className="mt-8 text-center">
          <Link
            to="/"
            className="inline-block bg-[#374151] hover:bg-[#4b5563] text-white px-6 py-2 rounded-full transition-all duration-200 hover:shadow-md hover:shadow-indigo-500/30"
          >
            ← Back to All Pastes
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PasteView;
