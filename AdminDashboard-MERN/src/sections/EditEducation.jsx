import React, { useState } from 'react';
import { MapPin, Phone, Globe, Pencil, Calendar, Navigation2 } from 'lucide-react';
import EditableText from '../components/EditableText';
import EditableField from '../components/EditableField';
import EditableTags from '../components/EditableTags';
import Certificate from '../components/Certificate';
import EditableDescription from '../components/EditableDescription';


const EditEducationSec = () => {
  const [profile, setProfile] = useState({
    name: "Ram",
    bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Se",
    location: "Greater Noida",
    phone: "+91 x x x x x xxxx",
    website: "www.yashubaba.com",
    score: "91%",
    organization: "Chat App",
    startDate: "23-12-2023",
    endDate: "12-12-2024",
    isCurrentlyWorking: true,
    gpa: 7.8,
    area: "Greater Noida",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Se",
  });

  const [tools] = useState([
    "Docker",
    "Kubernetes",
    "ExpressJS",
    "Socket.io",
    "ESLint / Prettier"
  ]);

  const [skills] = useState([
    "NodeJS",
    "MongoDB",
    "ExpressJS",
    "Mongoose",
    "JavaScript"
  ]);

  const handleEdit = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold flex items-center gap-2">
          Educations
          <Pencil className="w-4 h-4 text-gray-400" />
        </h3>
        <button className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-lg">
          Add more
          <Navigation2 className="w-4 h-4" />
        </button>
      </div>


      <div className="border-l-2 border-[#aaa] pl-6 space-y-6">
        <EditableDescription
          initialDescription={'Managed user details and processed user requests by implementing REST APIs in Node.JS.\nWorked towards adding new features to the application wherein'}
        />

        <div className="space-y-4">
          <EditableField
            label="Name of Institute"
            value={profile.organization}
            onEdit={(value) => handleEdit('organization', value)}
          />

          <div className="grid grid-cols-2 gap-4">
            <EditableField
              label="Start Date"
              value={profile.startDate}
              type="date"
              onEdit={(value) => handleEdit('startDate', value)}
            />
            <EditableField
              label="End Date"
              value={profile.endDate}
              type="date"
              onEdit={(value) => handleEdit('endDate', value)}
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={profile.isCurrentlyWorking}
              onChange={(e) => handleEdit('isCurrentlyWorking', e.target.checked)}
              className="rounded"
            />
            <label>Currently Studying here</label>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <EditableField
              label="Location"
              value={profile.area}
              onEdit={(value) => handleEdit('area', value)}
            />
            <EditableField
              label="Obtained GPA"
              value={profile.gpa}
              onEdit={(value) => handleEdit('gpa', value)}
            />
          </div>

          <div className="flex flex-wrap">
            <EditableTags
              title="Skills Acquired"
              initialTools={tools}
            // onToolsChange={() => { }}
            />
          </div>

          <div>
            <h3 className="text-lg font-medium flex items-center gap-2 mb-3">
              Project Verification
              <Pencil className="w-4 h-4 text-gray-400" />
            </h3>
            <Certificate
              title={'Project Completion Report [Self]'}
              description={'Managed user details and processed user requests by implementing REST APIs in Node.JS'}
              issueDate={'Issued on: 21/08/25'}
              image={'#'}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditEducationSec;