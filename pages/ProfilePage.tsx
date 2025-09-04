
import React from 'react';
import Card from '../components/Card';
import { UserIcon } from '../components/icons/UserIcon';

const ProfilePage: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 rounded-full bg-sky-100 flex items-center justify-center mb-4">
              <UserIcon className="w-12 h-12 text-sky-600" />
          </div>
        <h1 className="text-3xl font-bold text-gray-800">Ananya Sharma</h1>
        <p className="text-gray-500">Class 12, Science</p>
      </div>

      <Card>
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Account Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-500">Full Name</label>
              <input type="text" value="Ananya Sharma" disabled className="mt-1 block w-full bg-gray-100 border-gray-300 rounded-md shadow-sm p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500">Phone Number</label>
              <input type="tel" value="+91 9876543210" disabled className="mt-1 block w-full bg-gray-100 border-gray-300 rounded-md shadow-sm p-2" />
            </div>
             <div>
              <label className="block text-sm font-medium text-gray-500">District</label>
              <input type="text" value="Bilaspur" disabled className="mt-1 block w-full bg-gray-100 border-gray-300 rounded-md shadow-sm p-2" />
            </div>
          </div>
        </div>
      </Card>

      <Card className="mt-8">
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Preferences</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-500">Language</label>
              <select className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 focus:ring-sky-500 focus:border-sky-500">
                <option>English</option>
                <option>Hindi</option>
              </select>
            </div>
             <div>
              <label className="block text-sm font-medium text-gray-500 mb-2">Notification Settings</label>
              <div className="flex items-center space-x-4">
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded text-sky-600" defaultChecked/>
                    <span className="ml-2 text-gray-700">Push Notifications</span>
                  </label>
                   <label className="flex items-center">
                    <input type="checkbox" className="rounded text-sky-600"/>
                    <span className="ml-2 text-gray-700">Email Notifications</span>
                  </label>
              </div>
            </div>
          </div>
        </div>
      </Card>

       <div className="mt-8 text-center">
        <button className="bg-sky-600 text-white px-6 py-2 rounded-md hover:bg-sky-700">Save Changes</button>
        <button className="text-red-600 hover:underline ml-6">Logout</button>
      </div>
    </div>
  );
};

export default ProfilePage;
