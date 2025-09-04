
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Disha</h3>
            <p className="text-gray-500 mt-2 text-sm">Your guide to a bright future.</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-700">Explore</h4>
            <ul className="mt-2 space-y-1">
              <li><Link to="/discover" className="text-gray-500 hover:text-sky-600 text-sm">Courses</Link></li>
              <li><Link to="/discover" className="text-gray-500 hover:text-sky-600 text-sm">Colleges</Link></li>
              <li><Link to="/discover" className="text-gray-500 hover:text-sky-600 text-sm">Careers</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-700">Resources</h4>
            <ul className="mt-2 space-y-1">
              <li><Link to="/timeline" className="text-gray-500 hover:text-sky-600 text-sm">Timeline</Link></li>
              <li><Link to="/library" className="text-gray-500 hover:text-sky-600 text-sm">Library</Link></li>
              <li><Link to="/quiz" className="text-gray-500 hover:text-sky-600 text-sm">Aptitude Quiz</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-700">Legal</h4>
            <ul className="mt-2 space-y-1">
              <li><a href="#" className="text-gray-500 hover:text-sky-600 text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-500 hover:text-sky-600 text-sm">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Disha Initiative. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
