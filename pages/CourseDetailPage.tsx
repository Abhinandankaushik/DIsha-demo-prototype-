
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_COURSES, MOCK_COLLEGES, MOCK_CAREERS } from '../constants';
import { Stream } from '../types';
import Card from '../components/Card';
import { ArtsIcon } from '../components/icons/ArtsIcon';
import { ScienceIcon } from '../components/icons/ScienceIcon';
import { CommerceIcon } from '../components/icons/CommerceIcon';
import { VocationalIcon } from '../components/icons/VocationalIcon';
import { MapPinIcon } from '../components/icons/MapPinIcon';
import { BriefcaseIcon } from '../components/icons/BriefcaseIcon';

const streamIcons: Record<Stream, React.ReactNode> = {
  [Stream.Arts]: <ArtsIcon className="w-10 h-10 text-red-500" />,
  [Stream.Science]: <ScienceIcon className="w-10 h-10 text-blue-500" />,
  [Stream.Commerce]: <CommerceIcon className="w-10 h-10 text-green-500" />,
  [Stream.Vocational]: <VocationalIcon className="w-10 h-10 text-yellow-500" />,
};

const CourseDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const course = MOCK_COURSES.find(c => c.id === parseInt(id || '0'));

    if (!course) {
        return <div className="text-center text-gray-500">Course not found.</div>;
    }

    const collegesOffering = MOCK_COLLEGES.filter(college => college.programs.some(p => p.course_id === course.id));
    const relatedCareers = MOCK_CAREERS.slice(0,2); // Mock related careers

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center p-6 bg-white rounded-lg shadow-md">
                <div className="p-4 bg-gray-100 rounded-full mr-6">
                    {streamIcons[course.stream]}
                </div>
                <div>
                    <span className="text-sm font-bold uppercase tracking-wider text-sky-600">{course.stream}</span>
                    <h1 className="text-4xl font-extrabold text-gray-800">{course.name}</h1>
                    <p className="text-gray-500 mt-1">Duration: {course.duration}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    {/* Overview */}
                    <Card>
                        <div className="p-6">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Overview</h2>
                            <p className="text-gray-600 leading-relaxed">{course.overview}</p>
                        </div>
                    </Card>

                    {/* Eligibility */}
                    <Card>
                        <div className="p-6">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Eligibility</h2>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                {course.eligibility.map((req, i) => <li key={i}>{req}</li>)}
                            </ul>
                        </div>
                    </Card>
                     {/* Nearby Colleges */}
                    <Card>
                        <div className="p-6">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Colleges Offering This Course</h2>
                            <div className="space-y-4">
                               {collegesOffering.map(college => (
                                    <div key={college.id} className="p-4 rounded-md border border-gray-200 flex justify-between items-center">
                                        <div>
                                            <h3 className="font-bold text-gray-800">{college.name}</h3>
                                            <p className="text-sm text-gray-500 flex items-center"><MapPinIcon className="w-4 h-4 mr-1"/>{college.distance} km away</p>
                                        </div>
                                        <Link to={`/colleges/${college.id}`} className="text-sky-600 font-semibold hover:underline">View</Link>
                                    </div>
                               ))}
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Right Sidebar */}
                <div className="space-y-8">
                    <Card>
                        <div className="p-6">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center"><BriefcaseIcon className="w-6 h-6 mr-2"/>Career Map</h2>
                            <div className="space-y-3">
                                {relatedCareers.map(career => (
                                    <div key={career.id} className="p-3 bg-gray-50 rounded-md">
                                        <h4 className="font-semibold text-gray-800">{career.name}</h4>
                                        <p className="text-sm text-green-600">{career.salaryRange}</p>
                                    </div>
                                ))}
                            </div>
                             <Link to="/discover" className="text-sky-600 font-semibold hover:underline mt-4 block">Explore more careers &rarr;</Link>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default CourseDetailPage;
