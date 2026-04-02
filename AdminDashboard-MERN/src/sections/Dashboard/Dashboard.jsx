import React from "react";
import { Pie, Doughnut } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";
import JobListings from "./LiveJobsListing";
import RecentActivity from "./RecentActivity";
import Updates from "./Updates";
import AIRecommendation from "./AIRecommendation";
import { Info } from "lucide-react";
Chart.register(ArcElement, Tooltip, Legend);

const Dashboard = () => {

  const credibilityData = {
    labels: ["Programming tests", "Psychometric assessments", "Skills tests", "Domain knowledge tests"],
    datasets: [
      {
        data: [19, 32, 28, 21],
        backgroundColor: ["#FFB74D", "#BA68C8", "#4DB6AC", "#F06292"],
      },
    ],
  };

  const data = [
    { name: 'Viewed', value: 2000, color: '#7DD3FC' },  // light blue
    { name: 'Shared', value: 3500, color: '#E879F9' },  // pink
  ];

  const dataCred = {
    labels: [
      'Programming tests',
      'Psychometric assessments',
      'Skills tests',
      'Domain knowledge tests'
    ],
    datasets: [{
      data: [19, 32, 29, 12],
      backgroundColor: [
        '#FFB800', // yellow
        '#8B5CF6', // purple
        '#F97316', // orange
        '#22C55E'  // green
      ],
      borderWidth: 0,
    }]
  };

  const options = {
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        enabled: false
      }
    },
    cutout: '0%',
    responsive: true,
    maintainAspectRatio: false
  };

  const categories = [
    { name: 'Programming tests', value: 19, color: '#FFB800' },
    { name: 'Psychometric assessments', value: 32, color: '#8B5CF6' },
    { name: 'Skills tests', value: 29, color: '#F97316' },
    { name: 'Domain knowledge tests', value: 12, color: '#22C55E' }
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen grid gap-8 grid-cols-2 lg:grid-cols-3">
      <div className="grid col-span-3 grid-cols-1 lg:grid-cols-2 gap-6">

        <div className="bg-white rounded-xl p-6 shadow-sm col-span-1 lg:col-span-1">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Portfolio Performance</h2>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#7DD3FC]"></div>
                <span className="text-sm text-gray-600">Viewed</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#E879F9]"></div>
                <span className="text-sm text-gray-600">Shared</span>
              </div>
            </div>
          </div>

          <div className="relative h-64 grid place-items-center">
            <Doughnut
              width={500}
              height={250}
              data={{
                labels: ['Active Viewing', 'Online Sharing'],
                datasets: [{
                  data: [2000, 3500],
                  backgroundColor: ['#7DD3FC', '#E879F9'],
                  borderWidth: 0,
                  hoverOffset: 4,
                }]
              }}
              options={{
                cutout: '60%',
                plugins: {
                  legend: {
                    display: false
                  }
                }
              }}
            />

            {/* Labels with connecting lines */}
            <div className="absolute top-1/4 left-0">
              <div className="flex items-center">
                <span className="text-sm text-gray-500">Online Sharing 3.5k</span>
              </div>
            </div>
            <div className="absolute bottom-1/4 right-0">
              <div className="flex items-center">
                <span className="text-sm text-gray-500">Active Viewing 2k</span>
              </div>
            </div>
          </div>
        </div>

        {/* Credibility Zone */}

        <div className="bg-gray-900 p-6 pb-0 rounded-2xl flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <h2 className="text-3xl font-bold text-white">The Credibility Zone</h2>
            <Info className="w-6 h-6 text-gray-400" />
          </div>

          <div className="flex justify-between items-center gap-3 h-full">
            <div className="w-48 h-48">
              <Pie data={dataCred} options={options} />
            </div>

            <div>
              <div className="space-y-4">
                {categories.map((item, index) => (
                  <div key={index} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-1 h-6"
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className="text-white">{item.name}</span>
                    </div>
                    <span className="text-white font-medium">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-24">
              <div className="relative h-60 bg-gradient-to-b from-white via-green-500 to-green-600 rounded-lg p-2">
                <div className="absolute bottom-2 left-0 right-0 text-center">
                  <div className="text-2xl font-bold text-white">92%</div>
                  <div className="text-sm text-white">Score</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Recommendation */}
      <AIRecommendation />

      <Updates />

      {/* Live Job Listings */}
      <JobListings />

      {/* Recent Activity */}
      <RecentActivity />

      <div className="bg-gradient-to-r from-gray-900 to-black p-8 col-span-3">
        <div className="max-w-xl">
          <h1 className="text-4xl font-bold text-white mb-2">
            Be a Hustler
          </h1>
          <h2 className="text-xl text-gray-300 mb-1">
            Hostelers Fellowship
          </h2>
          <p className="text-sm text-gray-500">
            Coming Soon
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
