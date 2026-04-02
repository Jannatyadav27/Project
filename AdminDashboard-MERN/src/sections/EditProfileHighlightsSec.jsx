import React, { useState } from 'react';
import { MapPin, Phone, Globe, Pencil, Navigation2 } from 'lucide-react';
import EditableText from '../components/EditableText';
import EditableField from '../components/EditableField';
import EditableTags from '../components/EditableTags';
import EditableDescription from '../components/EditableDescription';

const EditProfileHighlightsSec = () => {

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
      <div>
        <h3 className="text-xl font-semibold flex items-center gap-2">
          Career Objective
          <Pencil className="w-4 h-4 text-gray-400" />
        </h3>
      </div>

      <EditableDescription
        initialDescription={'Desirous for the role of Software Developer at TUV Inc. to design complex requirements of clients and customers into hi-tech and reliable software. Excellent knowledge of software design.'}
      />

      <div>
        <h3 className="text-xl font-semibold mb-4">
          Profile Highlights
        </h3>
        <div className="border-l-2 border-[#aaa] pl-6 space-y-6">
          <EditableDescription
            initialDescription={'Managed user details and processed user requests by implementing REST APIs in Node.JS.\nWorked towards adding new features to the application wherein'}
          />

          <div className="flex flex-wrap">
            <EditableTags
              title="Key Highlights"
              initialTools={tools}
            // onToolsChange={() => { }}
            />
          </div>

          <div>
            <h3 className="text-lg font-medium flex items-center gap-2 mb-2">
              Key Achievements
            </h3>
            <EditableDescription
              initialDescription={'Managed user details and processed user requests by implementing REST APIs in Node.JS.\nWorked towards adding new features to the application wherein'}
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">
          Aspiring Domain
        </h3>
        <div className="border-l-2 border-[#aaa] pl-6 space-y-6">
          <EditableDescription
            initialDescription={'Managed user details and processed user requests by implementing REST APIs in Node.JS.\nWorked towards adding new features to the application wherein'}
          />

          <div className="flex flex-wrap">
            <EditableTags
              title="Key Achievements"
              initialTools={tools}
            // onToolsChange={() => { }}
            />
          </div>
        </div>
      </div>

    </div>
  );
};

export default EditProfileHighlightsSec