import React from 'react';

const JobListings = () => {
  const jobs = [
    {
      company: "Microsoft",
      logo: "/api/placeholder/24/24",
      position: "Junior SE",
      match: "81%",
    },
    {
      company: "Spotify",
      logo: "/api/placeholder/24/24",
      position: "Junior SE",
      match: "66%",
    },
    {
      company: "Adobe",
      logo: "/api/placeholder/24/24",
      position: "Java de.",
      match: "41%",
    },
    {
      company: "Notion co.",
      logo: "/api/placeholder/24/24",
      position: "Python SE",
      match: "81%",
    },
    {
      company: "Figma",
      logo: "/api/placeholder/24/24",
      position: "Core Java",
      match: "90%",
    },
    {
      company: "Codesoft",
      logo: "/api/placeholder/24/24",
      position: "Backend dev.",
      match: "32%",
    },
    {
      company: "Treo",
      logo: "/api/placeholder/24/24",
      position: "Junior SE",
      match: "80%",
    },
  ];

  return (
    <div className="bg-white p-4 pb-0 rounded-lg shadow-md col-span-1 lg:col-span-2">
      <h2 className="text-xl font-semibold py-2 border-b-2 border-gray-500 mb-1">Live Job Listings</h2>
      {jobs.map((job, index) => (
        <div
          key={index}
          className="flex items-center justify-between px-4 pt-2 pb-1 border-b border-gray-500 last:border-b-0"
        >
          <div className="flex items-center space-x-4">
            <img
              src={job.logo}
              alt={`${job.company} logo`}
              className="w-6 h-6 rounded"
            />
            <div>
              <span className="font-bold text-gray-900 text-xs">{job.company}</span>
            </div>
          </div>

          <div className="flex items-center gap-20">
            <span className="text-gray-600 text-sm">{job.position}</span>

            <div className="flex items-center space-x-2">
              <svg
                className="w-4 h-4 text-text1"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M5 13l4 4L19 7"></path>
              </svg>
              <span className="text-text1 text-xs font-bold">{job.match}</span>
            </div>

            <button className="bg-black text-secondary text-xs px-4 py-1 rounded hover:bg-gray-800 transition-colors">
              Apply now
            </button>
          </div>
        </div>
      ))}

      <div className="p-4">
        <button className="text-center bg-bg2 mx-auto block text-text2 text-sm px-4 py-2 transition-colors">
          View all (20+)
        </button>
      </div>
    </div>
  );
};

export default JobListings;