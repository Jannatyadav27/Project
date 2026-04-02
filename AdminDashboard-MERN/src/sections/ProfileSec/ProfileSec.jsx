import { ChevronDown, Verified } from 'lucide-react';
import React, { useMemo } from 'react'
import DomainMethodologies from './DomainMethodologies'
import HonorsAndAwards from './HonorsAndAwards'
import PlatformPractices from './PlatformPractices'
import Experience from './Experience'
import VideoSection from './VideoSection'
import AspiringDomain from './AspiringDomain'
import ProfileHighlights from './ProfileHighlights'
import CareerObj from './CareerObj'
import Experience2 from './Experience2'
import AllExperiences from './AllExperiences'
import CoreSkills from './CoreSkills'
import ProjectSection from './ProjectSection.1'
import ProjectSectionAll from './ProjectSectionAll'
import Education from './Education'
import FindMeHere from './FindMeHere'
import DetailedViewOptions from './DetailedViewOptions'
import Greetings from './Greetings'
import Certifications from './Certifications'
import Volunteering from './Volunteering'

const ProfileSec = () => {

  const skills = useMemo(() => [
    'machine learning', 'SQL', 'JavaScript', 'Python',
    'full software development lifecycles', 'optimized software solutions'
  ], []);

  const achievements = useMemo(() => [
    'Expertly optimized and restructured existing software for enhanced performance and usability.',
    'Demonstrated ability to collaborate across teams, contributing to both development and documentation for knowledge sharing.',
    'Proficient in developing models and frameworks, aligning with industry best practices in software engineering and game programming.'
  ], []);

  return (
    <div className="mx-auto p-8 pt-0">
      <div className='bg-bg2 rounded-lg mb-2'>
        <div className='bg-bg1 flex items-center justify-between p-2'>
          <div className='flex items-center gap-6'>
            <img src='/pfp.jpg' alt="pfp" className="w-[60px] h-[60px] rounded-full object-cover" />
            <h1 className='flex items-center gap-2 text-lg font-bold'>
              Name <Verified className="w-4 h-4 text-blue-700" />
            </h1>
          </div>
          <div className="flex items-center gap-2 font-bold text-xl">
            <span>Your Credibility Score</span>
            <span className="text-secondary">7.2HA<sup>+</sup></span>
          </div>
        </div>
        <p className='flex justify-center items-center text-text2 text-[12px]'>
          <ChevronDown className="w-3 h-3" />
          View More
          <ChevronDown className="w-3 h-3" />
        </p>
      </div>
      <div className='flex flex-col gap-y-4'>  
        <Greetings />
        <CareerObj />
        <ProfileHighlights />
        <AspiringDomain />
        <VideoSection />
        <Experience />
        <Experience2 />
        <AllExperiences description="All Experience" color="#FFC53D" />
        <CoreSkills />
        <ProjectSection />
        <ProjectSectionAll />
        <AllExperiences description="All Projects" color="#FFC53D" />
        <Education />
        <AllExperiences description="View More" color="#fff" />
        <FindMeHere />
        <DetailedViewOptions />
        <div id='secondarySec'>
          <DomainMethodologies />
          <HonorsAndAwards />
          <Certifications />
          <Volunteering />
          <PlatformPractices />
        </div>
      </div>

    </div>
  )
}

export default ProfileSec