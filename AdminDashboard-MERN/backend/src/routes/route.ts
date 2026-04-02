import { Router } from "express";
import { deleteUser, getUser, login, register, updateUser } from "../controllers/user";
import { Auth } from "../middlewares/auth";
import { createAchievement, deleteAchievement, getAchievement, getAchievements, updateAchievement } from "../controllers/achievement";
import { createCertification, deleteCertification, getCertification, getCertifications, updateCertification } from "../controllers/certification";
import { createProject, deleteProject, getProject, getProjects, updateProject } from "../controllers/project";
import { createEducation, deleteEducation, getEducation, getEducationById, updateEducation } from "../controllers/education";
import { createExperience, deleteExperience, getExperience, getExperienceById, updateExperience } from "../controllers/experience";
import { createVolunteering, deleteVolunteering, getVolunteering, getVolunteeringById, updateVolunteering } from "../controllers/volunteering";
import { createDomainMethodology, deleteDomainMethodology, getDomainMethodologies, getDomainMethodology, updateDomainMethodology } from "../controllers/domainMethodologies";

const router = Router();

router.post('/register', register);
router.post('/login', login); // Profile pic upload left
router.put('/user/update-user', Auth, updateUser);
router.get('/user/get-user', Auth, getUser);
router.delete('/user/delete-user', Auth, deleteUser);

// Achievement routes
router.post('/achievement/create-achievement', Auth, createAchievement);
router.get('/achievement/get-achievements', Auth, getAchievements);
router.get('/achievement/get-achievement/:id', Auth, getAchievement);
router.put('/achievement/update-achievement/:id', Auth, updateAchievement);
router.delete('/achievement/delete-achievement/:id', Auth, deleteAchievement);

// Certification routes
router.post('/certification/create-certification', Auth, createCertification);
router.get('/certification/get-certifications', Auth, getCertifications);
router.get('/certification/get-certification/:id', Auth, getCertification);
router.put('/certification/update-certification/:id', Auth, updateCertification);
router.delete('/certification/delete-certification/:id', Auth, deleteCertification);

// Project routes
router.post('/project/create-project', Auth, createProject);
router.get('/project/get-projects', Auth, getProjects);
router.get('/project/get-project/:id', Auth, getProject);
router.put('/project/update-project/:id', Auth, updateProject);
router.delete('/project/delete-project/:id', Auth, deleteProject);

// Routes for managing education records
router.post('/education/create-education', Auth, createEducation);
router.get('/education/get-education', Auth, getEducation);
router.get('/education/get-education/:id', Auth, getEducationById);
router.put('/education/update-education/:id', Auth, updateEducation);
router.delete('/education/delete-education/:id', Auth, deleteEducation);

// Routes for managing experience records
router.post('/experience/create-experience', Auth, createExperience);
router.get('/experience/get-experience', Auth, getExperience);
router.get('/experience/get-experience/:id', Auth, getExperienceById);
router.put('/experience/update-experience/:id', Auth, updateExperience);
router.delete('/experience/delete-experience/:id', Auth, deleteExperience);

// Routes for managing volunteering records
router.post('/volunteering/create-volunteering', Auth, createVolunteering);
router.get('/volunteering/get-volunteering', Auth, getVolunteering);
router.get('/volunteering/get-volunteering/:id', Auth, getVolunteeringById);
router.put('/volunteering/update-volunteering/:id', Auth, updateVolunteering);
router.delete('/volunteering/delete-volunteering/:id', Auth, deleteVolunteering);

// Routes for managing domain methodologies records
router.post('/domain-methodologies/create-methodology', Auth, createDomainMethodology);
router.get('/domain-methodologies/get-methodologies', Auth, getDomainMethodologies);
router.get('/domain-methodologies/get-methodology/:id', Auth, getDomainMethodology);
router.put('/domain-methodologies/update-methodology/:id', Auth, updateDomainMethodology);
router.delete('/domain-methodologies/delete-methodology/:id', Auth, deleteDomainMethodology);


export default router;