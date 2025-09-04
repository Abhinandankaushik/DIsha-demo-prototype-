
import React from 'react';
import { useParams } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { MOCK_COLLEGES } from '../constants';
import Card from '../components/Card';
import { MapPinIcon } from '../components/icons/MapPinIcon';

const CollegeDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const college = MOCK_COLLEGES.find(c => c.id === parseInt(id || '0'));

    if (!college) {
        return <div className="text-center text-gray-500">College not found.</div>;
    }

    const cutoffData = Object.entries(college.cutoffs['2023']).map(([name, value]) => ({ name, cutoff: value }));

    const facilities = Object.entries(college.facilities)
      .filter(([, value]) => value)
      .map(([key]) => key.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()));

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <img src={college.imageUrl} alt={college.name} className="w-full h-64 object-cover rounded-lg shadow-lg" />
                <div className="mt-[-4rem] ml-8 bg-white p-6 rounded-lg shadow-xl inline-block">
                    <h1 className="text-4xl font-extrabold text-gray-800">{college.name}</h1>
                    <p className="text-gray-500 flex items-center mt-1"><MapPinIcon className="w-5 h-5 mr-2" />{college.distance} km from your location</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    {/* Programs & Seats */}
                    <Card>
                        <div className="p-6">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Programs & Seats</h2>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="border-b bg-gray-50">
                                        <tr>
                                            <th className="p-3 text-sm font-semibold text-gray-600">Program Name</th>
                                            <th className="p-3 text-sm font-semibold text-gray-600">Seats</th>
                                            <th className="p-3 text-sm font-semibold text-gray-600">Medium</th>
                                            <th className="p-3 text-sm font-semibold text-gray-600">Annual Fees</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {college.programs.map(p => (
                                            <tr key={p.course_id} className="border-b">
                                                <td className="p-3 font-medium text-gray-800">{p.name}</td>
                                                <td className="p-3 text-gray-600">{p.seats}</td>
                                                <td className="p-3 text-gray-600">{p.medium || 'N/A'}</td>
                                                <td className="p-3 text-gray-600">{p.fees ? `₹${p.fees.annual.toLocaleString()}` : 'N/A'}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </Card>

                    {/* Historical Cut-offs */}
                    <Card>
                        <div className="p-6">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">2023 Cut-offs (%)</h2>
                            <div style={{ width: '100%', height: 300 }}>
                                <ResponsiveContainer>
                                    <BarChart data={cutoffData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="name" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Bar dataKey="cutoff" fill="#0ea5e9" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Right Sidebar */}
                <div className="space-y-8">
                    <Card>
                        <div className="p-6">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Facilities</h2>
                            <div className="grid grid-cols-2 gap-4">
                                {facilities.map(facility => (
                                    <div key={facility} className="flex items-center text-gray-700">
                                        <span className="text-green-500 mr-2">✓</span>
                                        <span>{facility}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Card>
                    <Card>
                        <div className="p-6">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact</h2>
                            <p className="text-gray-600">Details about contact person, address, and directions would go here.</p>
                            <button className="mt-4 w-full bg-sky-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-sky-700 transition-colors">
                                Apply Now
                            </button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default CollegeDetailPage;
