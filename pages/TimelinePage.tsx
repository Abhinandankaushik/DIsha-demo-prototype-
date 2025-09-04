
import React, { useState } from 'react';
import Card from '../components/Card';
import { MOCK_TIMELINE_EVENTS } from '../constants';
import { EventType } from '../types';

const eventColors: Record<EventType, { bg: string, border: string, text: string }> = {
    [EventType.Admission]: { bg: 'bg-blue-50', border: 'border-blue-500', text: 'text-blue-800' },
    [EventType.Scholarship]: { bg: 'bg-green-50', border: 'border-green-500', text: 'text-green-800' },
    [EventType.Exam]: { bg: 'bg-red-50', border: 'border-red-500', text: 'text-red-800' },
    [EventType.Counseling]: { bg: 'bg-yellow-50', border: 'border-yellow-500', text: 'text-yellow-800' },
};

const TimelinePage: React.FC = () => {
    const [followedEvents, setFollowedEvents] = useState<Set<number>>(new Set());

    const toggleFollow = (id: number) => {
        setFollowedEvents(prev => {
            const newSet = new Set(prev);
            if (newSet.has(id)) {
                newSet.delete(id);
            } else {
                newSet.add(id);
            }
            return newSet;
        });
    };

    return (
        <div>
            <div className="text-center mb-8">
                <h1 className="text-4xl font-extrabold text-gray-800">Timeline Tracker</h1>
                <p className="text-lg text-gray-600 mt-2">Never miss an important deadline for admissions, scholarships, or exams.</p>
            </div>

            <div className="max-w-3xl mx-auto">
                {MOCK_TIMELINE_EVENTS.map(event => {
                    const colors = eventColors[event.type];
                    const isFollowed = followedEvents.has(event.id);
                    return (
                        <Card key={event.id} className={`mb-6 border-l-4 ${colors.border} ${colors.bg}`}>
                            <div className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${colors.bg} ${colors.text} border border-current`}>
                                        {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                                    </span>
                                    <h3 className="text-xl font-bold text-gray-800 mt-2">{event.title}</h3>
                                    <p className="text-gray-500 text-sm mt-1">
                                        {new Date(event.start_date).toLocaleDateString()} - {new Date(event.end_date).toLocaleDateString()}
                                    </p>
                                </div>
                                <div className="mt-4 sm:mt-0 flex flex-col items-start sm:items-end space-y-2">
                                    <a href={event.link} target="_blank" rel="noopener noreferrer" className="text-sky-600 font-semibold hover:underline">
                                        View Details
                                    </a>
                                    <button 
                                        onClick={() => toggleFollow(event.id)}
                                        className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                                            isFollowed 
                                                ? 'bg-sky-600 text-white' 
                                                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                                        }`}
                                    >
                                        {isFollowed ? '✓ Following' : '+ Follow'}
                                    </button>
                                </div>
                            </div>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
};

export default TimelinePage;
