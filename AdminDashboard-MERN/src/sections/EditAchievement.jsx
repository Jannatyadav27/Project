import React, { useState } from 'react'
import { MapPin, Phone, Globe, Pencil } from 'lucide-react';
import EditableText from '../components/EditableText';
import EditableTags from '../components/EditableTags';
import Certificate from '../components/Certificate';
import EditableDescription from '../components/EditableDescription';

const EditAchievement = () => {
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

  const achievements = [
    {
      name: "Technical Competitions",
      description: "Managed user details and processed user requests by implementing REST APIs in Node.JS.\nWorked towards adding new features to the application wherein ...read more",
      coreFrameworks: ["analyzing root causes", "5 whys", "Problem Solving"],
      certificate:
      {
        title: 'Project Completion Report [Self]',
        description: 'Managed user details and processed user requests by implementing REST APIs in Node.JS',
        image: '#',
        issueDate: '21/08/25',
        link: '/'
      }
    },
    {
      name: "Academic Honors",
      description: "Managed user details and processed user requests by implementing REST APIs in Node.JS.\nWorked towards adding new features to the application wherein ...read more",
      coreFrameworks: ["analyzing root causes", "5 whys", "Problem Solving"],
      certificate:
      {
        title: 'Project Completion Report [Self]',
        description: 'Managed user details and processed user requests by implementing REST APIs in Node.JS',
        image: '#',
        issueDate: '21/08/25',
        link: '/'
      }
    },
  ];

  const handleEdit = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold flex items-center gap-2">
        Honors & Awards
      </h3>

      {achievements.map((el, i) => (

        <div className="space-y-4 pl-4" key={i}>
          <h3 className="text-lg font-medium flex items-center gap-2 mb-2">
            {el.name}
          </h3>
          <div className='pl-4 border-l-2 border-[#aaa]'>
            <EditableDescription
              initialDescription={el.description}
            />
            <div className="flex flex-wrap">
              <EditableTags
                title="Core Frameworks"
                initialTools={el.coreFrameworks}
              // onToolsChange={() => { }}
              />
            </div>

            <div>
              <h3 className="text-lg font-medium flex items-center gap-2 mb-3">
                Education Verification
                <Pencil className="w-4 h-4 text-gray-400" />
              </h3>
              <Certificate
                title={el.certificate.title}
                description={el.certificate.description}
                issueDate={el.certificate.issueDate}
                image={el.certificate.image}
              />
            </div>
          </div>
        </div>
      ))}

    </div>
  );
};

export default EditAchievement