// src/components/dashboard/JobSeekerDashboard.jsx - SIMPLE & FUNCTIONAL
import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Briefcase, GraduationCap, ExternalLink, TrendingUp } from 'lucide-react';

const JobSeekerDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const jobWebsites = [
    {
      name: 'Jobberman Cameroon',
      url: 'https://www.jobberman.cm',
      description: 'Leading job portal in Cameroon with thousands of opportunities',
      icon: '💼'
    },
    {
      name: 'MyJobsCameroon',
      url: 'https://www.myjobscameroon.com',
      description: 'Find jobs across all sectors in Cameroon',
      icon: '🎯'
    },
    {
      name: 'Emploi Cameroun',
      url: 'https://www.emploi.cm',
      description: 'French-language job platform for Cameroon',
      icon: '📋'
    },
    {
      name: 'LinkedIn Jobs',
      url: 'https://www.linkedin.com/jobs/cameroon-jobs',
      description: 'Professional networking and job opportunities',
      icon: '💻'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">
            Welcome, {user?.full_name || user?.name || 'Job Seeker'}!
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Your gateway to career opportunities in Cameroon
          </p>
        </div>

        {/* Main Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Browse Schools */}
          <div 
            onClick={() => navigate('/schools')}
            className="bg-gradient-to-br from-green-600 to-green-700 text-white p-8 rounded-2xl shadow-2xl hover:shadow-3xl transition transform hover:-translate-y-2 cursor-pointer"
          >
            <GraduationCap className="w-16 h-16 mb-4" />
            <h2 className="text-3xl font-bold mb-3">Browse Universities</h2>
            <p className="text-green-50 text-lg mb-4">
              Explore universities and higher education opportunities across Cameroon. 
              Continue your education while job hunting.
            </p>
            <div className="flex items-center text-green-100 font-semibold">
              <span>Explore Now</span>
              <ExternalLink className="w-5 h-5 ml-2" />
            </div>
          </div>

          {/* Skills & Career Growth */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-8 rounded-2xl shadow-2xl">
            <TrendingUp className="w-16 h-16 mb-4" />
            <h2 className="text-3xl font-bold mb-3">Build Your Skills</h2>
            <p className="text-blue-50 text-lg mb-4">
              Enhance your employability with free online courses, certifications, 
              and training programs tailored for the Cameroon job market.
            </p>
            <button 
              onClick={() => alert('Skills portal coming soon!')}
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              Coming Soon
            </button>
          </div>
        </div>

        {/* Job Websites Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <div className="flex items-center mb-8">
            <Briefcase className="w-8 h-8 text-green-600 dark:text-green-400 mr-3" />
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
              Job Opportunities in Cameroon
            </h2>
          </div>

          <p className="text-gray-600 dark:text-gray-400 text-lg mb-8">
            Access the best job portals in Cameroon. These platforms connect you with employers 
            across various sectors including technology, finance, education, healthcare, and more.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {jobWebsites.map((site, index) => (
              <div
                key={index}
                onClick={() => window.open(site.url, '_blank')}
                className="group bg-gray-50 dark:bg-gray-700 p-6 rounded-xl hover:shadow-lg transition transform hover:-translate-y-1 cursor-pointer border-2 border-transparent hover:border-green-500"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-4xl">{site.icon}</span>
                  <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-green-600 transition" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                  {site.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {site.description}
                </p>
                <div className="flex items-center text-green-600 dark:text-green-400 font-semibold">
                  <span>Visit Website</span>
                  <ExternalLink className="w-4 h-4 ml-2" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-8 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900 dark:to-orange-900 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            💡 Job Search Tips for Cameroon
          </h3>
          <ul className="space-y-3 text-gray-700 dark:text-gray-300">
            <li className="flex items-start">
              <span className="text-green-600 mr-3">✓</span>
              <span>Create professional profiles on multiple job platforms</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-600 mr-3">✓</span>
              <span>Tailor your CV for each application</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-600 mr-3">✓</span>
              <span>Network through LinkedIn and professional associations</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-600 mr-3">✓</span>
              <span>Consider internships and entry-level positions to gain experience</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-600 mr-3">✓</span>
              <span>Follow up on applications within 1-2 weeks</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default JobSeekerDashboard;