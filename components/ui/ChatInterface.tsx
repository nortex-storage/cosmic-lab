import React from 'react';
import ChatInput from './ChatInput';

export default function ChatInterface() {
  return (
    <div className="flex flex-col w-full max-w-3xl mx-auto h-full p-6">
      <div className="flex-1 flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold text-[#eee] mb-2">Nortex Builder</h1>
        <p className="text-[#888] mb-8">What would you like to build today?</p>
        <ChatInput />
      </div>
    </div>
  );
}