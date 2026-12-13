import { lazy, Suspense } from 'react';
import { useLocation } from 'react-router-dom';
import Loader from '../components/ui/Loader';
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";

// Public Pages
const Home = lazy(() => import("../pages/public/Home"));
const About = lazy(() => import("../pages/public/About"));
const Projects = lazy(() => import("../pages/public/Projects"));
const ProjectDetail = lazy(() => import("../pages/public/ProjectDetail"));
const Blog = lazy(() => import("../pages/public/Blog"));
const BlogPost = lazy(() => import("../pages/public/BlogPost"));
const Services = lazy(() => import("../pages/public/Services"));
const Contact = lazy(() => import("../pages/public/Contact"));
const Skills = lazy(() => import("../pages/public/Skills"));
const TestimonialsSection = lazy(() => import("../pages/public/TestimonialsSection"));

// Admin Pages
const AdminLogin = lazy(() => import("../pages/admin/Login"));
const AdminLayout = lazy(() => import("../components/layout/AdminLayout"));
const Dashboard = lazy(() => import("../pages/admin/Dashboard"));
const ManageProfile = lazy(() => import("../pages/admin/ManageProfile"));
const ManageAbout = lazy(() => import("../pages/admin/ManageAbout"));
const ManageSkills = lazy(() => import("../pages/admin/ManageSkills"));
const ManageExperience = lazy(() => import("../pages/admin/ManageExperience"));
const ManageEducation = lazy(() => import("../pages/admin/ManageEducation"));
const ManageProjects = lazy(() => import("../pages/admin/ManageProjects"));
const ManageServices = lazy(() => import("../pages/admin/ManageServices"));
const ManageTestimonials = lazy(() => import("../pages/admin/ManageTestimonials"));
const ManageBlog = lazy(() => import("../pages/admin/ManageBlog"));
const ManageMessages = lazy(() => import("../pages/admin/ManageMessages"));
const ManageSettings = lazy(() => import("../pages/admin/ManageSettings"));
const Experience = lazy(() => import("../pages/public/Experience"));
const Education = lazy(() => import("../pages/public/Education"));
const Edits = lazy(() => import("../pages/public/Edits"));
const ManageEdits = lazy(() => import("../pages/admin/ManageEdits"));

const AppRouter = () => {
  const { pathname } = useLocation();
  return (
    <Suspense fallback={pathname.startsWith('/admin') ? <p className="p-8 text-sm" role="status">Loading workspace…</p> : <Loader />}>
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/skills" element={<Skills />} />
      <Route path="/experience" element={<Experience />} />
      <Route path="/testimonials" element={<TestimonialsSection />} />
      <Route path="/education" element={<Education />} />
      <Route path="/projects/:slug" element={<ProjectDetail />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogPost />} />
      <Route path="/services" element={<Services />} />
      <Route path="/edits" element={<Edits />} />
      <Route path="/contact" element={<Contact />} />

      {/* Admin Login */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Admin Protected Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="profile" element={<ManageProfile />} />
        <Route path="about" element={<ManageAbout />} />
        <Route path="skills" element={<ManageSkills />} />
        <Route path="experience" element={<ManageExperience />} />
        <Route path="education" element={<ManageEducation />} />
        <Route path="projects" element={<ManageProjects />} />
        <Route path="services" element={<ManageServices />} />
        <Route path="testimonials" element={<ManageTestimonials />} />
        <Route path="blog" element={<ManageBlog />} />
        <Route path="messages" element={<ManageMessages />} />
        <Route path="settings" element={<ManageSettings />} />
        <Route path="edits" element={<ManageEdits />} />
      </Route>
      <Route path="*" element={<div className="loading-studio"><h1 className="text-3xl font-bold">Page not found</h1><a className="btn btn-primary" href="/">Back to portfolio</a></div>} />
    </Routes></Suspense>
  );
};

export default AppRouter;
