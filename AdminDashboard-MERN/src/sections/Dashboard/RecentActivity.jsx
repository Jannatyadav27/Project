import React from 'react'

const RecentActivity = () => {

  const activities = [
    "Your Portfolio reached 244 Views.",
    "Your Portfolio reached 500 Clicks.",
    "Your Application reached 244 candidates.",
    "Your Portfolio reached 244 Views.",
    "Your Portfolio reached 500 Clicks.",
    "Your Application reached 244 candidates.",
    "Your Portfolio reached 244 Views.",
  ];

  return (
    <div className="bg-white p-4 pb-0 rounded-lg shadow-md">
      <div className='flex justify-between items-center border-b-2 border-gray-500'>
        <h2 className="text-lg font-semibold">Recent Activity</h2>
        <button
          className='text-blue-700 px-2 text-sm'
        >View Inbox (9)</button>
      </div>
      <ul className="mt-3 flex flex-col gap-y-2">
        {activities.map((activity, index) => (
          <li key={index} className="text-sm border-y border-gray-400 py-2">{activity}</li>
        ))}
      </ul>
    </div>
  )
}

export default RecentActivity