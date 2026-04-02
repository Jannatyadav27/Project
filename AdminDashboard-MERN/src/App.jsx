import React, { useMemo, useState } from 'react';
import ProfileHeader from './components/ProfileHeader';
import { LayoutDashboard, Pen, Network, SquareChartGantt, GraduationCap, FileText, Medal, Hand, PersonStanding, Gauge, Gift, User, PanelLeftClose, BookMarked, BadgeHelp } from 'lucide-react';
import NavItem from './components/NavItem';
import { Outlet } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import MyComponent from "./components/MyComponent";


const App = () => {

  const [activeSection, setActiveSection] = useState('Dashboard');
  const [activeSubSection, setActiveSubSection] = useState('');

  const navigationItems = useMemo(() => [
    { 
      icon: <LayoutDashboard className="w-5 h-5" />, 
      label: 'Dashboard', 
      route: '/'
    },
    {
      icon: <User className="w-5 h-5" />,
      label: 'Profile',
      route: '/profile',
      subSections: [
        { 
          icon: <Pen className="w-5 h-5" />, 
          label: 'Profile Highlights',
          route: '/edit-profile/edit-profile-highlights/'
        },
        { 
          icon: <Network className="w-5 h-5" />, 
          label: 'Experience' ,
          route: '/edit-profile/edit-experience/'
        },
        { 
          icon: <SquareChartGantt className="w-5 h-5" />, 
          label: 'Projects Details',
          route: '/edit-profile/edit-project/'
        },
        { 
          icon: <GraduationCap className="w-5 h-5" />, 
          label: 'Education' ,
          route: '/edit-profile/edit-education/'
        },
        { 
          icon: <FileText className="w-5 h-5" />, 
          label: 'Domain Section',
          route: '/edit-profile/edit-domain/'
        },
        { 
          icon: <Medal className="w-5 h-5" />, 
          label: 'Achievement' ,
          route: '/edit-profile/edit-achievement/'
        },
        { 
          icon: <BookMarked className="w-5 h-5" />, 
          label: 'Certifications' ,
          route: '/edit-profile/edit-certificates/'
        },
        { 
          icon: <Hand className="w-5 h-5" />, 
          label: 'Volunteering' ,
          route: '/edit-profile/edit-volunteering/'
        },
      ]
    },
    { 
      icon: <PersonStanding className="w-5 h-5" />, 
      label: 'Hustler Fellowship', 
      route: '/hustler-fellowship'
    },
    { 
      icon: <Gauge className="w-5 h-5" />, 
      label: 'Testing Report', 
      route: '/testing-report'
    },
    { 
      icon: <Gift className="w-5 h-5" />, 
      label: 'What\'s New', 
      route: '/whats-new'
    },
  ], []);


  return (
    <div className="flex min-h-screen text-text1 bg-[#F4F2EE] relative overflow-hidden">
      <div 
        className="w-[330px] bg-bg2 border-r py-4 text-text2 h-screen overflow-y-auto flex flex-col justify-between relative"
        style={{
          scrollbarWidth: 'none',
        }}
      >
        <div className="mb-8">
          <div className='flex justify-between py-4 pb-6'>
            <img src='/logo.png' alt="logo" className="h-20" />
            <PanelLeftClose size={28} className='mr-8' />
          </div>
          {navigationItems.map((item) => (
            <NavItem
              key={item.label}
              icon={item.icon}
              label={item.label}
              route={item.route}
              active={(activeSection === item.label) && !activeSubSection}
              onClick={() => {
                setActiveSection(item.label);
                setActiveSubSection('');
              }}
            >
              {activeSection === item.label && item.subSections && (
                <div className='ml-10'>
                  {item.subSections.map((subSection) => (
                    <NavItem
                      key={subSection.label}
                      icon={subSection.icon}
                      label={subSection.label}
                      route={subSection.route}
                      active={activeSubSection === subSection.label}
                      onClick={() => setActiveSubSection(subSection.label)} // Set active subsection
                    />
                  ))}
                </div>
              )}
            </NavItem>
          ))}
        </div>
        <div className='border-y border-bg1 py-4'>
          <NavItem
            key='helpDesk'
            icon={<BadgeHelp className='w-5 h-5' />}
            label='Help Desk'
            route='/help-desk'
            active={activeSection === 'Help Desk'}
            onClick={() => setActiveSection('Help Desk')}
          />
          <NavItem
            key='raiseAComplain'
            icon={<BadgeHelp className='w-5 h-5' />}
            label='Raise A Complain'
            route='/raise-a-complain'
            active={activeSection === 'Raise A Complain'}
            onClick={() => setActiveSection('Raise A Complain')}
          />
        </div>
      </div>

      <ScrollToTop />
      <div className="flex-1 h-screen overflow-y-auto">
        <ProfileHeader currentSec={[activeSection, activeSubSection]} />
        <Outlet />
        <MyComponent /> {/* ✅ Added MyComponent to display data */}
      </div>
    </div>
  );
};

export default App;