
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import { MOCK_COURSES, MOCK_CAREERS, MOCK_COLLEGES } from '../constants';
import { Stream } from '../types';
import { ArtsIcon } from '../components/icons/ArtsIcon';
import { ScienceIcon } from '../components/icons/ScienceIcon';
import { CommerceIcon } from '../components/icons/CommerceIcon';
import { VocationalIcon } from '../components/icons/VocationalIcon';
import { SearchIcon } from '../components/icons/SearchIcon';
import { GraduationCapIcon } from '../components/icons/GraduationCapIcon';
import { BriefcaseIcon } from '../components/icons/BriefcaseIcon';
import { MapPinIcon } from '../components/icons/MapPinIcon';

type Tab = 'Courses' | 'Careers' | 'Colleges';

const streamIcons: Record<Stream, React.ReactNode> = {
  [Stream.Arts]: <ArtsIcon className="w-6 h-6 text-red-500" />,
  [Stream.Science]: <ScienceIcon className="w-6 h-6 text-blue-500" />,
  [Stream.Commerce]: <CommerceIcon className="w-6 h-6 text-green-500" />,
  [Stream.Vocational]: <VocationalIcon className="w-6 h-6 text-yellow-500" />,
};

const DiscoverPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('Courses');

  const renderContent = () => {
    switch (activeTab) {
      case 'Courses':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_COURSES.map(course => (
              <Card key={course.id} className="hover:shadow-xl transition-shadow">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="p-2 bg-gray-100 rounded-full mr-4">{streamIcons[course.stream]}</div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">{course.name}</h3>
                      <p className="text-sm text-gray-500">{course.stream}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{course.overview}</p>
                  <Link to={`/courses/${course.id}`} className="font-semibold text-sky-600 hover:underline">Learn More &rarr;</Link>
                </div>
              </Card>
            ))}
          </div>
        );
      case 'Careers':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_CAREERS.map(career => (
              <Card key={career.id} className="hover:shadow-xl transition-shadow">
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-800">{career.name}</h3>
                  <p className="text-sm text-green-600 font-medium mb-2">{career.salaryRange}</p>
                  <p className="text-gray-600 text-sm">{career.overview}</p>
                </div>
              </Card>
            ))}
          </div>
        );
      case 'Colleges':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MOCK_COLLEGES.map(college => (
              <Card key={college.id} className="hover:shadow-xl transition-shadow flex">
                <img src={college.imageUrl} alt={college.name} className="w-1/3 object-cover"/>
                <div className="p-4 flex flex-col justify-between">
                    <div>
                        <h3 className="font-bold text-gray-800">{college.name}</h3>
                        <p className="text-sm text-gray-500 flex items-center mb-2"><MapPinIcon className="w-4 h-4 mr-1"/>{college.distance} km away</p>
                        <div className="flex flex-wrap gap-2 text-xs">
                            {Object.entries(college.facilities).filter(([, value]) => value).map(([key]) => (
                               <span key={key} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full">{key.replace('_', ' ')}</span>
                            ))}
                        </div>
                    </div>
                    <Link to={`/colleges/${college.id}`} className="font-semibold text-sky-600 hover:underline mt-4 inline-block">View Details &rarr;</Link>
                </div>
              </Card>
            ))}
          </div>
        );
    }
  };
  
  const TABS: { name: Tab, icon: React.ReactNode }[] = [
      { name: 'Courses', icon: <GraduationCapIcon className="w-5 h-5 mr-2" /> },
      { name: 'Careers', icon: <BriefcaseIcon className="w-5 h-5 mr-2" /> },
      { name: 'Colleges', icon: <MapPinIcon className="w-5 h-5 mr-2" /> },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Discover Your Future</h1>
        <p className="text-gray-500">Explore courses, careers, and colleges to find your perfect fit.</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white p-4 rounded-lg shadow-md flex flex-col md:flex-row gap-4">
        <div className="relative flex-grow">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"/>
          <input type="text" placeholder={`Search ${activeTab.toLowerCase()}...`} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-sky-500 focus:border-sky-500" />
        </div>
        <div className="flex gap-4">
            <select className="border border-gray-300 rounded-md px-4 py-2 w-full md:w-auto">
                <option>Filter by Stream</option>
                <option>Science</option>
                <option>Commerce</option>
                <option>Arts</option>
            </select>
            <button className="bg-sky-600 text-white px-4 py-2 rounded-md hover:bg-sky-700 w-full md:w-auto">Search</button>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
          {TABS.map(tab => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`flex items-center whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.name
                  ? 'border-sky-500 text-sky-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.icon}
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div>
        {renderContent()}
      </div>
    </div>
  );
};

export default DiscoverPage;
