
import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import { MOCK_COLLEGES, MOCK_TIMELINE_EVENTS } from '../constants';
import { BellIcon } from '../components/icons/BellIcon';
import { MapPinIcon } from '../components/icons/MapPinIcon';
import { ArtsIcon } from '../components/icons/ArtsIcon';
import { ScienceIcon } from '../components/icons/ScienceIcon';
import { CommerceIcon } from '../components/icons/CommerceIcon';
import { VocationalIcon } from '../components/icons/VocationalIcon';
import { BookOpenIcon } from '../components/icons/BookOpenIcon';

const HomePage: React.FC = () => {

  const suggestedPaths = [
    { name: 'Science', path: 'B.Sc', icon: <ScienceIcon className="w-8 h-8 text-blue-500" /> },
    { name: 'Commerce', path: 'B.Com', icon: <CommerceIcon className="w-8 h-8 text-green-500" /> },
    { name: 'Arts', path: 'B.A', icon: <ArtsIcon className="w-8 h-8 text-red-500" /> },
    { name: 'Vocational', path: 'ITI', icon: <VocationalIcon className="w-8 h-8 text-yellow-500" /> },
  ];
  
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Welcome, Ananya!</h1>
        <p className="text-gray-500">Here's your personalized dashboard to guide you.</p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Quiz Progress */}
          <Card className="p-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-800">Your Career Quiz</h2>
              <p className="text-gray-600">You're 60% of the way there. Keep going!</p>
              <div className="w-full bg-gray-200 rounded-full h-2.5 mt-3">
                <div className="bg-sky-600 h-2.5 rounded-full" style={{ width: '60%' }}></div>
              </div>
            </div>
            <Link to="/quiz" className="bg-sky-600 text-white px-6 py-2 rounded-md hover:bg-sky-700 transition-colors font-semibold">
              Resume
            </Link>
          </Card>
          
          {/* Suggested Paths */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Suggested Paths</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {suggestedPaths.map(path => (
                <Card key={path.name} className="p-4 text-center hover:shadow-xl transition-shadow">
                  <div className="flex justify-center mb-2">{path.icon}</div>
                  <h3 className="font-semibold">{path.name}</h3>
                  <p className="text-sm text-sky-600 font-medium">{path.path}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Nearby Colleges */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Nearby Colleges</h2>
            <div className="space-y-4">
              {MOCK_COLLEGES.slice(0, 2).map(college => (
                <Card key={college.id} className="p-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-gray-800">{college.name}</h3>
                    <p className="text-sm text-gray-500 flex items-center"><MapPinIcon className="w-4 h-4 mr-1"/>{college.distance} km away</p>
                  </div>
                  <Link to={`/colleges/${college.id}`} className="text-sky-600 font-semibold hover:underline">
                    View
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (Deadlines) */}
        <div className="space-y-8">
          <Card className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <BellIcon className="w-6 h-6 mr-2 text-red-500" /> Deadlines
            </h2>
            <ul className="space-y-4">
              {MOCK_TIMELINE_EVENTS.slice(0, 3).map(event => (
                <li key={event.id} className="border-l-4 border-sky-500 pl-4">
                  <p className="font-semibold text-gray-800">{event.title}</p>
                  <p className="text-sm text-gray-500">Ends on: {new Date(event.end_date).toLocaleDateString()}</p>
                </li>
              ))}
            </ul>
             <Link to="/timeline" className="text-sky-600 font-semibold hover:underline mt-4 block text-center">
              View All
            </Link>
          </Card>

           <Card className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <BookOpenIcon className="w-6 h-6 mr-2 text-green-500" /> Continue Learning
            </h2>
            <ul className="space-y-3">
               <li className="flex items-center space-x-3">
                  <div className="bg-gray-100 p-2 rounded-md"><BookOpenIcon className="w-5 h-5 text-gray-600"/></div>
                   <div>
                    <p className="font-semibold text-sm text-gray-800">NCERT Physics Class 12</p>
                     <p className="text-xs text-gray-500">You are on Chapter 3</p>
                   </div>
               </li>
                <li className="flex items-center space-x-3">
                  <div className="bg-gray-100 p-2 rounded-md"><BookOpenIcon className="w-5 h-5 text-gray-600"/></div>
                   <div>
                    <p className="font-semibold text-sm text-gray-800">SEEE 2023 Question Paper</p>
                     <p className="text-xs text-gray-500">Resume solving</p>
                   </div>
               </li>
            </ul>
             <Link to="/library" className="text-sky-600 font-semibold hover:underline mt-4 block text-center">
              Go to Library
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
