import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" richColors />
      <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans">
        {/* Navbar component would be inserted here */}
        
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={
              <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
                <h1 className="text-5xl font-extrabold tracking-tight text-neutral-900 sm:text-6xl mb-6">
                  Welcome to <span className="text-primary-600">AxonX</span>
                </h1>
                <p className="text-xl text-neutral-600 mb-8 max-w-2xl">
                  A high-end scalable platform with file uploads, real-time chat, and an industry standard UI.
                </p>
                <div className="flex space-x-4">
                  <button className="px-6 py-3 bg-primary-600 text-white font-medium rounded-lg shadow hover:bg-primary-700 transition">
                    Get Started
                  </button>
                  <button className="px-6 py-3 bg-white text-neutral-800 font-medium rounded-lg shadow hover:bg-neutral-50 transition border border-neutral-200">
                    Learn More
                  </button>
                </div>
              </div>
            } />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
