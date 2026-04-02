import { useState } from "react";
import EditableText from "../components/EditableText";
import { Globe, MapPin, Pencil, Phone } from "lucide-react";
import EditableTags from "../components/EditableTags";
import EditableDescription from "../components/EditableDescription";


const EditDomainMethodologiesSec = () => {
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

  const [coreFrameworks] = useState([
    "Docker",
    "Kubernetes",
    "ExpressJS",
    "Socket.io",
    "ESLint / Prettier"
  ]);

  const [projectLifecycle] = useState([
    "Docker",
    "Kubernetes",
    "ExpressJS",
    "Socket.io",
    "ESLint / Prettier"
  ]);

  const [roleBasedSkills] = useState([
    "NodeJS",
    "MongoDB",
    "ExpressJS",
    "Mongoose",
    "JavaScript"
  ]);

  const [methodologies] = useState([
    "Agile",
    "Design Thinking",
    "A/B Testing",
    "Waterfall",
  ]);

  const [postLearnings] = useState([
    "signaling a commitment to continuous improvement",
    "Time & Data Structure",
  ]);

  const handleEdit = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold flex items-center gap-2">
        Domain Methodologies
      </h3>

      <div className="pl-4 space-y-4">
        <h3 className="text-lg font-normal">
          Frameworks &  Process Analysis
        </h3>

        <div className="space-y-4 pl-4 border-l-2 border-[#aaa]">
          <EditableTags
            title="Core Frameworks"
            initialTools={coreFrameworks}
          // onToolsChange={() => { }}
          />

          <EditableTags
            title="Role-Based Skill Tags"
            initialTools={roleBasedSkills}
          // onToolsChange={() => { }}
          />

          <EditableTags
            title="Project Lifecycle Understanding"
            initialTools={projectLifecycle}
          // onToolsChange={() => { }}
          />

          <EditableTags
            title="Methodologies Used"
            initialTools={methodologies}
          // onToolsChange={() => { }}
          />
        </div>
      </div>

      <h3 className="text-xl font-semibold flex items-center gap-2">
        Domain Challenges & solutions
      </h3>

      <div className="border-l-2 border-gray-200 pl-6 space-y-4">
        <h3 className="text-lg font-normal">
          Frameworks &  Process Analysis
        </h3>

        <div className="space-y-4 pl-4 border-l-2 border-[#aaa]">
          <EditableTags
            title="Domain Challenges"
            initialTools={coreFrameworks}
          // onToolsChange={() => { }}
          />

          <div>
            <h3 className="text-lg font-medium flex items-center gap-2 mb-2">
              Domain Challenges Problem Descriptions
            </h3>
            <EditableDescription
              initialDescription={'Managed user details and processed user requests by implementing REST APIs in Node.JS.\nWorked towards adding new features to the application wherein'}
            />
          </div>

          <EditableTags
            title="Problem Solving Approach"
            initialTools={roleBasedSkills}
          // onToolsChange={() => { }}
          />

          <EditableTags
            title="Problem Solving Approach"
            initialTools={roleBasedSkills}
          // onToolsChange={() => { }}
          />

          <div>
            <h3 className="text-lg font-medium flex items-center gap-2 mb-2">
              Solution Summary Descriptions
            </h3>
            <EditableDescription
              initialDescription={'Managed user details and processed user requests by implementing REST APIs in Node.JS.\nWorked towards adding new features to the application wherein'}
            />
          </div>

          <EditableTags
            title="Post Learning Reflection"
            initialTools={postLearnings}
          // onToolsChange={() => { }}
          />

        </div>
      </div>
    </div>
  );
}

export default EditDomainMethodologiesSec