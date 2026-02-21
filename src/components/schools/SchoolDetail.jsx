// src/components/schools/SchoolDetail.jsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  MapPin, DollarSign, Calendar, Building2, Users, 
  BookOpen, Award, Phone, Mail, Globe, ArrowLeft,
  CheckCircle, Clock, GraduationCap
} from 'lucide-react';

const SchoolDetail = () => {
  const { id } = useParams();
  const { t } = useTranslation();

  // Mock data - Replace with API call using the id
  const school = {
    id: id,
    name: "University of Yaoundé I",
    type: "public",
    region: "Centre",
    city: "Yaoundé",
    location: { lat: 3.8480, lng: 11.5021 },
    image: "https://www.facebook.com/groups/478042416341936/",
    description: "The University of Yaoundé I is one of Cameroon's premier institutions of higher learning, established in 1962. It offers a wide range of programs across multiple faculties and is known for its research excellence and academic rigor.",
    tuitionRange: "50,000 - 100,000 FCFA per year",
    applicationDeadline: "September 30, 2025",
    totalStudents: "40,000+",
    foundedYear: 1962,
    accreditation: "Ministry of Higher Education, Cameroon",
    departments: [
      { name: "Faculty of Medicine", programs: 8, students: "5,000+" },
      { name: "Faculty of Engineering", programs: 12, students: "8,000+" },
      { name: "Faculty of Law", programs: 6, students: "6,000+" },
      { name: "Faculty of Sciences", programs: 15, students: "10,000+" },
      { name: "Faculty of Arts", programs: 10, students: "7,000+" },
      { name: "Faculty of Economics", programs: 8, students: "4,000+" }
    ],
    facilities: [
      "Central Library with 500,000+ volumes",
      "Modern Computer Labs",
      "Research Centers",
      "Sports Complex",
      "Student Hostels",
      "Medical Center",
      "Cafeterias",
      "Conference Halls"
    ],
    admissionRequirements: [
      "GCE A-Level or BAC certificate",
      "Birth certificate",
      "National ID card",
      "Medical certificate",
      "Passport photos (4)",
      "Application form (online or in-person)"
    ],
    contact: {
      phone: "+237 222 XXX XXX",
      email: "admissions@uy1.cm",
      website: "www.uy1.cm",
      address: "Ngoa Ekelle, Yaoundé, Centre Region"
    },
    gallery: [
      "https://images.unsplash.com/photo-1562774053-701939374585?w=400",
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400",
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400",
      "https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=400"
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to="/schools"
          className="inline-flex items-center text-green-600 dark:text-green-400 hover:text-green-700 mb-6"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Schools
        </Link>

        {/* Hero Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden mb-8">
          <div className="relative h-96">
            <img
              src={school.image}
              alt={school.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <div className="flex items-center mb-4">
                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                  school.type === 'public' 
                    ? 'bg-blue-500' 
                    : 'bg-yellow-500'
                }`}>
                  {school.type === 'public' ? t('schools.public') : t('schools.private')}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">{school.name}</h1>
              <div className="flex items-center text-lg">
                <MapPin className="w-5 h-5 mr-2" />
                {school.city}, {school.region} Region
              </div>
            </div>
          </div>
        </div>

        {/* Quick Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <DollarSign className="w-8 h-8 text-green-600 dark:text-green-400 mb-3" />
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
              Tuition Range
            </h3>
            <p className="text-lg font-bold text-gray-800 dark:text-white">
              {school.tuitionRange}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <Calendar className="w-8 h-8 text-yellow-600 dark:text-yellow-400 mb-3" />
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
              Deadline
            </h3>
            <p className="text-lg font-bold text-gray-800 dark:text-white">
              {school.applicationDeadline}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <Users className="w-8 h-8 text-blue-600 dark:text-blue-400 mb-3" />
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
              Students
            </h3>
            <p className="text-lg font-bold text-gray-800 dark:text-white">
              {school.totalStudents}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <Award className="w-8 h-8 text-purple-600 dark:text-purple-400 mb-3" />
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
              Founded
            </h3>
            <p className="text-lg font-bold text-gray-800 dark:text-white">
              {school.foundedYear}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 flex items-center">
                <Building2 className="w-6 h-6 mr-2" />
                About the University
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {school.description}
              </p>
            </div>

            {/* Departments */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center">
                <BookOpen className="w-6 h-6 mr-2" />
                Faculties & Departments
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {school.departments.map((dept, index) => (
                  <div
                    key={index}
                    className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:shadow-md transition"
                  >
                    <h3 className="font-semibold text-gray-800 dark:text-white mb-2">
                      {dept.name}
                    </h3>
                    <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                      <span>{dept.programs} Programs</span>
                      <span>{dept.students} Students</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Facilities */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center">
                <GraduationCap className="w-6 h-6 mr-2" />
                Campus Facilities
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {school.facilities.map((facility, index) => (
                  <div
                    key={index}
                    className="flex items-center text-gray-600 dark:text-gray-400"
                  >
                    <CheckCircle className="w-5 h-5 mr-3 text-green-600 dark:text-green-400" />
                    {facility}
                  </div>
                ))}
              </div>
            </div>

            {/* Admission Requirements */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center">
                <Clock className="w-6 h-6 mr-2" />
                Admission Requirements
              </h2>
              <ul className="space-y-3">
                {school.admissionRequirements.map((req, index) => (
                  <li
                    key={index}
                    className="flex items-start text-gray-600 dark:text-gray-400"
                  >
                    <CheckCircle className="w-5 h-5 mr-3 mt-0.5 text-green-600 dark:text-green-400 flex-shrink-0" />
                    {req}
                  </li>
                ))}
              </ul>
            </div>

            {/* Gallery */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
                Photo Gallery
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {school.gallery.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-48 object-cover rounded-lg hover:shadow-lg transition"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Info */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sticky top-6">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
                Contact Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Phone className="w-5 h-5 mr-3 mt-1 text-green-600 dark:text-green-400" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Phone</p>
                    <a href={`tel:${school.contact.phone}`} className="text-gray-800 dark:text-white hover:text-green-600">
                      {school.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <Mail className="w-5 h-5 mr-3 mt-1 text-green-600 dark:text-green-400" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                    <a href={`mailto:${school.contact.email}`} className="text-gray-800 dark:text-white hover:text-green-600 break-all">
                      {school.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <Globe className="w-5 h-5 mr-3 mt-1 text-green-600 dark:text-green-400" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Website</p>
                    <a href={`https://${school.contact.website}`} target="_blank" rel="noopener noreferrer" className="text-gray-800 dark:text-white hover:text-green-600">
                      {school.contact.website}
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <MapPin className="w-5 h-5 mr-3 mt-1 text-green-600 dark:text-green-400" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Address</p>
                    <p className="text-gray-800 dark:text-white">
                      {school.contact.address}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <button className="w-full bg-gradient-to-r from-green-600 to-yellow-600 text-white py-3 rounded-lg font-semibold hover:from-green-700 hover:to-yellow-700 transition">
                  Apply Now
                </button>
                <button className="w-full border-2 border-green-600 text-green-600 dark:text-green-400 py-3 rounded-lg font-semibold hover:bg-green-50 dark:hover:bg-gray-700 transition">
                  Save School
                </button>
                <button className="w-full border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-3 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                  Download Prospectus
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchoolDetail;