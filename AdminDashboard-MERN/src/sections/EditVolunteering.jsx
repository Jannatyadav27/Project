import React, { useState } from 'react'
import { MapPin, Phone, Globe, Pencil } from 'lucide-react';
import EditableText from '../components/EditableText';
import EditableTags from '../components/EditableTags';
import Certificate from '../components/Certificate';

const EditVolunteering = () => {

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

  const certifications = [
    {
      name: "Open Source Contributions",
      skills: ["analyzing root causes", "5 whys", "Problem Solving"],
      domain: ["Technical"],
      coreFrameworks:
      {
        title: 'Java Certificate [Udemy]',
        description: 'Managed user details and processed user requests by implementing REST APIs in Node.JS',
        image: '#', // Replace with actual image URL
        issueDate: '21/08/25',
        link: '/' // Update with actual link
      }
    },
    {
      name: "Mentorship Roles",
      skills: ["analyzing root causes", "5 whys", "Problem Solving"],
      domain: ["Technical"],
      coreFrameworks:
      {
        title: 'Python Certificate [Udemy]',
        description: 'Managed user details and processed user requests by implementing REST APIs in Node.JS',
        image: '#', // Replace with actual image URL
        issueDate: '21/08/25',
        link: '/' // Update with actual link
      }
    },
  ];

  const handleEdit = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold flex items-center gap-2">
        Certifications
      </h3>

      <div className="pl-4 space-y-6">
        {certifications.map((el, i) => (
          <div key={i}>
            <h3 className="text-lg font-medium flex items-center gap-2 mb-2">
              {el.name}
              <Pencil className="w-4 h-4 text-gray-400" />
            </h3>
            <div className="space-y-4 pl-4 border-l-2 border-[#aaa]">
              <div className="flex flex-wrap">
                <EditableTags
                  title="Skills"
                  initialTools={el.skills}
                // onToolsChange={() => { }}
                />
              </div>
              <div className="flex flex-wrap">
                <EditableTags
                  title="Domain"
                  initialTools={el.domain}
                // onToolsChange={() => { }}
                />
              </div>

              <div>
                <h3 className="text-lg font-medium flex items-center gap-2 mb-3">
                  Core Frameworks
                  <Pencil className="w-4 h-4 text-gray-400" />
                </h3>
                <Certificate
                  title={el.coreFrameworks.title}
                  description={el.coreFrameworks.description}
                  issueDate={el.coreFrameworks.issueDate}
                  link={el.coreFrameworks.link}
                  image={el.coreFrameworks.image}
                />
              </div>

            </div>
          </div>
        ))}


      </div>
    </div>
  );
};


export default EditVolunteering