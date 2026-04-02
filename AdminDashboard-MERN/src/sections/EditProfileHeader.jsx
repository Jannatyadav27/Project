import React, { useState } from 'react'
import EditableText from '../components/EditableText'
import { Globe, MapPin, Phone } from 'lucide-react'
import { Outlet } from 'react-router-dom';

const EditProfileHeader = () => {

  const [profile, setProfile] = useState({
    name: "Ram",
    bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Se",
    location: "Greater Noida",
    phone: "+91 x x x x x xxxx",
    website: "www.yashubaba.com",
    score: "91%",
    organization: "Cognizant",
    startDate: "23-12-2023",
    endDate: "12-12-2024",
    isCurrentlyWorking: true,
    locationType: "Remote",
    area: "Greater Noida",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Se",
  });

  return (
    <div className="mx-auto p-8 rounded-xl shadow-sm">
      {/* Header Section */}
      <div className="flex items-center justify-between mb-8 bg-bg1 p-3 rounded-[10px]">
        <div className="flex gap-4">
          <img
            src="/pfp.jpg"
            alt="Profile"
            className="w-[150px] h-[150px] rounded-full object-cover"
          />
          <div className='max-w-lg'>
            <EditableText
              value={profile.name}
              onSave={(value) => handleEdit('name', value)}
            />
            <p className="text-gray-600 mb-2">
              {profile.bio}
              <button className="text-blue-500 ml-1">...read more</button>
            </p>
            <div className="flex flex-wrap gap-4 text-gray-600 text-sm">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {profile.location}
              </div>
              <div className="flex items-center gap-1">
                <Phone className="w-4 h-4" />
                {profile.phone}
              </div>
              <div className="flex items-center gap-1">
                <Globe className="w-4 h-4" />
                {profile.website}
              </div>
            </div>
          </div>
        </div>
        <div className="bg-amber-100 p-4 rounded-lg w-[153px] h-[132px] flex flex-col items-center gap-6 border-accent border">
          <div className="text-sm mb-1">SCORING</div>
          <div className="text-3xl font-bold">{profile.score}</div>
        </div>
      </div>

      <Outlet />
    </div>
  )
}

export default EditProfileHeader