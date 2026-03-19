import React from 'react';

export default function ChatInput() {
  return (
    <div className="w-full max-w-2xl mx-auto p-4">
      <input 
        type="text" 
        placeholder="What should we build today?"
        className="w-full bg-[#1c1c1c] border border-[#333] rounded-xl px-4 py-3 text-[#eee] focus:outline-none focus:border-[#555] transition-colors"
      />
    </div>
  );
}