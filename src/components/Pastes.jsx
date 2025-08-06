import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromPastes } from '../Redux/pasteSlice';
import toast from 'react-hot-toast';
import { NavLink } from 'react-router-dom';

const Pastes = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();
  const [search, setSearch] = useState('');

  const filteredData = pastes.filter((paste) =>
    (paste.title || '').toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (pasteId) => {
    dispatch(removeFromPastes(pasteId));
  };

  const handleShare = async (paste) => {
    const shareData = {
      title: paste.title || '',
      text: paste.content || '',
      url: `${window.location.origin}/pastes/${paste._id}`,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        toast.success('Shared successfully!');
      } catch (err) {
        toast.error('Share cancelled or failed');
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareData.url);
        toast.success('Link copied to clipboard!');
      } catch (err) {
        toast.error('Failed to copy link');
      }
    }
  };

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white">
      <input
        type="search"
        className="w-full md:w-1/2 p-3 rounded-lg bg-[#1f2937] text-white border border-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-300 mb-6"
        placeholder="🔍 Search your paste..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredData.map((paste) => (
          <div
            key={paste._id}
            className="rounded-xl p-5 bg-[#111827] border border-[#334155] shadow-lg hover:shadow-purple-700/40 transition duration-300"
          >
            <h3 className="text-xl font-bold text-purple-400 mb-2">
              {paste.title || 'Untitled'}
            </h3>
            <p className="text-gray-300 text-sm line-clamp-4 mb-4">
              {paste.content}
            </p>

            <div className="flex flex-wrap gap-3 text-sm">
              <NavLink
                to={`/?pasteId=${paste._id}`}
                className="bg-yellow-500 hover:bg-yellow-600 text-black px-3 py-1 rounded-md transition"
              >
                ✏️ Edit
              </NavLink>
              <button
                onClick={() => handleDelete(paste._id)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md transition"
              >
                🗑 Delete
              </button>
              <NavLink
                to={`/pastes/${paste._id}`}
                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md transition"
              >
                👁 View
              </NavLink>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(paste.content || '');
                  toast.success('Copied to Clipboard');
                }}
                className="bg-pink-600 hover:bg-pink-700 text-white px-3 py-1 rounded-md transition"
              >
                📋 Copy
              </button>
              <button
                onClick={() => handleShare(paste)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md transition"
              >
                📤 Share
              </button>
            </div>

            <div className="text-xs text-gray-500 mt-4">
              {new Date(paste.createdAt).toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pastes;

