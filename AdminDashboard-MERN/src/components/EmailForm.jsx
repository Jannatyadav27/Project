import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import React, { useState } from 'react';

const EmailForm = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle email submission
    console.log('Email submitted:', email);
  };

  return (
    <div 
      className="w-full max-w-[928px] bg-neutral-900 rounded-3xl py-8 px-8 md:py-12 
        md:pb-6 pb-6 mx-auto mt-8 relative z-10"
    >
      {/* Main Content */}
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-2 mb-16">
          <h1 className="text-[34px] md:text-4xl font-bold text-center">
            <span className="text-text2">Let's Talk - </span>
            <span className="text-gray-400">Be you, the first users</span>
          </h1>
        </div>

        <div className='flex gap-4 justify-between'>
          <form onSubmit={handleSubmit} className="w-full max-w-sm">
            <div className="relative w-full">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your email"
                className="w-full bg-transparent text-gray-400 text-[22px] placeholder-gray-500 border-b border-gray-700 pb-2 focus:outline-none focus:border-gray-400 transition-colors"
                required
              />
              <button
                type="submit"
                className="absolute right-0 bottom-2 text-gray-400 hover:text-white transition-colors"
              >
                →
              </button>
            </div>
          </form>

          {/* Message */}
          <p className="text-gray-400 text-sm max-w-sm">
            We're really honest guys and promise not to send you ads. We will write only once when our platform is ready.
          </p>
        </div>

        {/* Social Links */}
        <div className="space-y-8 flex flex-col items-center text-center">
          <div className="mt-2">
            <p className="text-gray-200 text-lg">
              We are just starting our journey,<br />
              but we promise that it will be cool!
            </p>
          </div>

          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Linkedin size={24} />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Instagram size={24} />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Facebook size={24} />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Twitter size={24} />
            </a>
          </div>

          {/* Footer */}
          <p className="text-gray-500 text-sm">
            © All Rights Reserved. The Moronss
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmailForm;