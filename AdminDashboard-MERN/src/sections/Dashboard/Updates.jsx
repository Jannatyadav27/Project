import React from 'react'

const Updates = () => {

  const updates = [
    "Microsoft Listed 2 Job Posting Matches 70% with your...",
    "Your Score can increased by followingchanges, keep this is mi...",
    "Hiring Season is getting started soon get ready your portfolio...",
  ];

  return (
    <div className="bg-white p-4 pb-0 rounded-lg shadow-md">
      <div className='border-b-2 border-text1'>
        <h2 className="text-lg font-semibold">Updates</h2>
      </div>
      <ul className="mt-3 flex flex-col gap-y-2">
        {updates.map((activity, index) => (
          <li key={index} className="text-sm border-b border-text1 py-2">{activity}</li>
        ))}
      </ul>
      <div className="p-4">
        <button className="text-center bg-bg2 mx-auto block text-text2 text-sm px-4 py-2 transition-colors">
          View all (20+)
        </button>
      </div>
    </div>
  )
}

export default Updates