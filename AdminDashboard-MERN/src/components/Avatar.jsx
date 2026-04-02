import React from 'react'

const Avatar = ({ src, alt, fallback }) => (
  <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
    {src ? (
      <img src={src} alt={alt} className="w-full h-full object-cover" />
    ) : (
      <div className="w-full h-full flex items-center justify-center text-gray-500 text-lg font-semibold">
        {fallback}
      </div>
    )}
  </div>
);

export default Avatar