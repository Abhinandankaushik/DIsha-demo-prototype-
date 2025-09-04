
import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCapIcon } from '../components/icons/GraduationCapIcon';
import { SearchIcon } from '../components/icons/SearchIcon';
import { CalendarIcon } from '../components/icons/CalendarIcon';
import { ChevronDownIcon } from '../components/icons/ChevronDownIcon';


const ValueCard: React.FC<{ icon: React.ReactNode, title: string, description: string }> = ({ icon, title, description }) => (
    <div className="bg-white p-6 rounded-lg shadow-lg text-center transform hover:scale-105 transition-transform duration-300">
        <div className="flex items-center justify-center h-16 w-16 rounded-full bg-sky-100 mx-auto mb-4">
            {icon}
        </div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
    </div>
);

const LandingPage: React.FC = () => {
    return (
        <div className="bg-gray-50 text-gray-800">
            {/* Header */}
            <header className="absolute top-0 left-0 right-0 z-10">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <img
                        src="../public/logo.jpeg"
                        alt="logo"
                        style={{ width: "100px", borderRadius: "8px" }}
                    />

                    <h1 className="text-3xl font-bold text-sky-600">DISHA</h1>
                    <div className="flex items-center space-x-4">
                        <button className="flex items-center text-gray-600 hover:text-sky-600">
                            <span>Language</span>
                            <ChevronDownIcon className="w-4 h-4 ml-1" />
                        </button>
                        <Link to="/auth" className="bg-sky-600 text-white px-4 py-2 rounded-md hover:bg-sky-700 transition-colors">
                            Login
                        </Link>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative bg-sky-50 pt-32 pb-20 md:pt-48 md:pb-32 text-center">
                <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://picsum.photos/seed/bg/1920/1080')" }}></div>
                <div className="container mx-auto px-6 relative">
                    <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
                        Choose Right. Learn Local. Build Your Future.
                    </h2>
                    <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                        Disha is your personalized guide from Class 10 to college, helping you find the perfect career path.
                    </p>
                    <div className="mt-8 flex justify-center space-x-4">
                        <Link to="/auth" className="bg-sky-600 text-white text-lg px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-sky-700 transform hover:scale-105 transition-transform">
                            Get Started
                        </Link>
                        <Link to="/quiz" className="bg-white text-sky-600 text-lg px-8 py-3 rounded-full font-semibold shadow-lg border border-sky-600 hover:bg-sky-50 transform hover:scale-105 transition-transform">
                            Try the Quiz
                        </Link>
                    </div>
                </div>
            </section>

            {/* Value Props Section */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <h3 className="text-3xl font-bold text-center mb-12">Everything You Need To Succeed</h3>
                    <div className="grid md:grid-cols-3 gap-8">
                        <ValueCard
                            icon={<GraduationCapIcon className="w-8 h-8 text-sky-600" />}
                            title="Personalized Recommendations"
                            description="Take our aptitude and interest quiz to find the streams and courses that best match your personality and skills."
                        />
                        <ValueCard
                            icon={<SearchIcon className="w-8 h-8 text-sky-600" />}
                            title="Explore Local Colleges"
                            description="Discover nearby government colleges, their programs, cut-offs, and facilities to make an informed choice."
                        />
                        <ValueCard
                            icon={<CalendarIcon className="w-8 h-8 text-sky-600" />}
                            title="Never Miss a Deadline"
                            description="Track all important dates for admissions, scholarships, and exams in one place with personalized reminders."
                        />
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="bg-white py-20">
                <div className="container mx-auto px-6">
                    <h3 className="text-3xl font-bold text-center mb-12">From Students Like You</h3>
                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        <div className="bg-gray-50 p-6 rounded-lg">
                            <p className="text-gray-600 italic">"Disha helped me discover a career path I never knew existed. The college information was super helpful and accurate!"</p>
                            <p className="mt-4 font-semibold text-gray-800">- Ananya, Class 12 Student</p>
                        </div>
                        <div className="bg-gray-50 p-6 rounded-lg">
                            <p className="text-gray-600 italic">"As a parent, I was worried about my son's future. The quiz and detailed career maps gave us the clarity we needed."</p>
                            <p className="mt-4 font-semibold text-gray-800">- Mr. Sharma, Parent</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
