// src/pages/About.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Target, Heart, Users } from 'lucide-react';

const About = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const values = [
    {
      icon: <Target className="w-12 h-12" />,
      title: "Our Mission",
      description: "To provide comprehensive guidance to Cameroonian students transitioning from secondary to higher education and professional careers."
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Our Vision",
      description: "To be the leading educational platform connecting students with opportunities across Cameroon."
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Our Community",
      description: "Supporting thousands of students, universities, and employers in making informed decisions."
    },
    {
      icon: <GraduationCap className="w-12 h-12" />,
      title: "Our Impact",
      description: "Helping students find the right path to achieve their educational and career goals."
    }
  ];

  const team = [
    { name: "Marie Ngo", role: "Founder & CEO", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400" },
    { name: "Paul Kamga", role: "CTO", image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400" },
    { name: "Grace Mbah", role: "Head of Operations", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400" },
    { name: "Eric Fouda", role: "Head of Partnerships", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 to-yellow-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">About CamEdu Guide</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Empowering Cameroonian students to make informed decisions about their educational and professional futures.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">
              Our Story
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4 text-lg">
              CamEdu Guide was founded in 2023 with a simple but powerful mission: to help young Cameroonians 
              navigate the complex landscape of higher education and career opportunities.
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-4 text-lg">
              After completing their GCE or BAC exams, many students struggle to find comprehensive information 
              about universities, programs, and career paths. We created this platform to solve that problem.
            </p>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Today, we serve thousands of students across all 10 regions of Cameroon, partnering with over 
              500 universities and hundreds of employers to create opportunities for our youth.
            </p>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800"
              alt="Students"
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-white dark:bg-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center p-6 bg-gray-50 dark:bg-gray-700 rounded-xl hover:shadow-lg transition"
              >
                <div className="text-green-600 dark:text-green-400 flex justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">
          Meet Our Team
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-2"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                  {member.name}
                </h3>
                <p className="text-green-600 dark:text-green-400">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-green-600 to-yellow-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">10,000+</div>
              <p className="text-xl">Students Helped</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">500+</div>
              <p className="text-xl">Partner Universities</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">200+</div>
              <p className="text-xl">Employers</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">10</div>
              <p className="text-xl">Regions Covered</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">
          Join Us Today
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
          Whether you're a student, university, or employer, we're here to help you succeed.
        </p>
        <button 
          onClick={() => navigate('/schools')}
          className="bg-gradient-to-r from-green-600 to-yellow-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-green-700 hover:to-yellow-700 transition transform hover:scale-105"
        >
          Explore Schools Now
        </button>
      </div>
    </div>
  );
};

export default About;