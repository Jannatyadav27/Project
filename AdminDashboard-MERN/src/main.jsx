import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ProfileSec from './sections/ProfileSec/ProfileSec.jsx'
import EmailFormSec from './sections/EmailFormSec.jsx'
import EditExperienceSec from './sections/EditExperienceSec.jsx'
import EditProfileHighlightsSec from './sections/EditProfileHighlightsSec.jsx'
import EditProjectSec from './sections/EditProjectSec.jsx'
import EditEducationSec from './sections/EditEducation.jsx'
import EditDomainMethodologiesSec from './sections/EditDomainMethodologiesSec.jsx'
import EditAchievement from './sections/EditAchievement.jsx'
import EditCertifications from './sections/EditCertifications.jsx'
import EditVolunteering from './sections/EditVolunteering.jsx'
import EditProfileHeader from './sections/EditProfileHeader.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import Dashboard from './sections/Dashboard/Dashboard.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<App />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="profile/" element={<ProfileSec />} />
          <Route path="edit-profile/" element={<EditProfileHeader />}>
            <Route path="edit-profile-highlights/" element={<EditProfileHighlightsSec />} />
            <Route path="edit-experience/" element={<EditExperienceSec />} />
            <Route path="edit-project/" element={<EditProjectSec />} />
            <Route path="edit-education/" element={<EditEducationSec />} />
            <Route path="edit-domain/" element={<EditDomainMethodologiesSec />} />
            <Route path="edit-achievement/" element={<EditAchievement />} />
            <Route path="edit-certificates/" element={<EditCertifications />} />
            <Route path="edit-volunteering/" element={<EditVolunteering />} />
          </Route>
          <Route path="hustler-fellowship/" element={<EmailFormSec />} />
          <Route path="testing-report/" element={<EmailFormSec />} />
          <Route path="whats-new/" element={<EmailFormSec />} />
          <Route path="help-desk/" element={<EmailFormSec />} />
          <Route path="raise-a-complain/" element={<EmailFormSec />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
