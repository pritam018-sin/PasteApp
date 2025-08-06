import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { addToPastes, updateToPastes } from '../Redux/pasteSlice';
import { toast } from 'react-hot-toast';

const Home = () => {
  const [title, setTitle] = useState('');
  const [value, setValue] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const allPastes = useSelector((state) => state.paste.pastes);

  const dispatch = useDispatch();

  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((paste) => paste._id === pasteId);
      if (paste) {
        setTitle(paste.title || '');
        setValue(paste.content || '');
      }
    }
  }, [pasteId]);

  function createPaste() {
    if (!title.trim() || !value.trim()) {
      toast.error("Title and Content cannot be empty!");
      return;
    }

    const paste = {
      title: title.trim(),
      content: value.trim(),
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    if (pasteId) {
      dispatch(updateToPastes(paste));
      toast.success("Paste updated!");
    } else {
      dispatch(addToPastes(paste));
      toast.success("Paste created!");
    }

    setSearchParams({});
    setTitle('');
    setValue('');
  }

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] py-12 px-4 text-white">
      <div className="max-w-3xl mx-auto bg-[#1f2937] p-8 rounded-2xl shadow-xl border border-gray-700 relative overflow-hidden">

        {/* Glow Effect */}
        <div className="absolute top-[-80px] right-[-80px] w-[250px] h-[250px] bg-pink-500 opacity-20 rounded-full blur-3xl animate-pulse"></div>

        <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-pink-500 to-indigo-400 bg-clip-text text-transparent">
          {pasteId ? 'Update Paste' : 'Create New Paste'}
        </h2>

        {/* Title Input + Button */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
          <input
            className="flex-1 px-4 py-2 rounded-md border border-gray-600 bg-[#111827] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 shadow-sm"
            type="text"
            placeholder="Enter Title Here"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button
            onClick={createPaste}
            className="bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-6 py-2 rounded-md font-semibold shadow-lg hover:scale-105 transition-transform duration-200"
          >
            {pasteId ? 'Update Paste' : 'Create Paste'}
          </button>
        </div>

        {/* Textarea */}
        <textarea
          className="w-full h-96 bg-[#0d1117] text-white placeholder-gray-500 p-4 rounded-md border border-gray-700 resize-none shadow-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          value={value}
          placeholder="Enter your paste content here..."
          onChange={(e) => setValue(e.target.value)}
        />

      </div>
    </div>
  );
};

export default Home;
