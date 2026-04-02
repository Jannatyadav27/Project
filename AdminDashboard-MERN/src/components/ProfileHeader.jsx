import React from 'react'
import Avatar from './Avatar';
import Badge from './Badge';
import { Bell, Mail } from 'lucide-react';

const ProfileHeader = ({ currentSec }) => (
  <div className='h-32 p-8 pb-4 pr-0 sticky top-0 left-0 z-[100000] bg-[#F4F2EE]'>
    <div 
      className="flex items-center justify-between h-20 border rounded-lg rounded-tr-none rounded-br-none border-black border-r-0
      px-10"
    >
      <div className="flex flex-col justify-center leading-tight">
        <h1 className='text-2xl font-bold'>
          Admin Dashboard
        </h1>
        <p className='flex items-center text-sm'>
          Home {currentSec.map((sec, i) => (sec!='' && <span key={i} className='pl-[1px] text-secondary'> &gt; {sec}</span>))}
        </p>
      </div>
      <div className="flex items-center gap-10">
        <div className="flex gap-4">
          <button className="hover:text-blue-600 transition-colors">
            <Mail className="w-5 h-5 text-gray-600" />
          </button>
          <button className="hover:text-blue-600 transition-colors">
            <Bell className="w-5 h-5 text-gray-600" />
          </button>
        </div>
        <img src="/pfp.jpg" className='w-14 h-14 rounded-full object-cover' />
      </div>
    </div>
  </div>
);

export default ProfileHeader