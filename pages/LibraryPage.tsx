
import React from 'react';
import Card from '../components/Card';
import { MOCK_LIBRARY_ITEMS } from '../constants';
import { LibraryItemType } from '../types';
import { BookOpenIcon } from '../components/icons/BookOpenIcon';

const typeInfo: Record<LibraryItemType, { label: string, color: string }> = {
    [LibraryItemType.Ebook]: { label: 'E-Book', color: 'bg-blue-100 text-blue-800' },
    [LibraryItemType.PYQ]: { label: 'Past Paper', color: 'bg-yellow-100 text-yellow-800' },
    [LibraryItemType.PDF]: { label: 'Document', color: 'bg-red-100 text-red-800' },
    [LibraryItemType.Video]: { label: 'Video', color: 'bg-purple-100 text-purple-800' },
};

const formatBytes = (bytes?: number, decimals = 2) => {
  if (!bytes || bytes === 0) return 'N/A';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};


const LibraryPage: React.FC = () => {
    return (
        <div>
            <div className="text-center mb-8">
                <h1 className="text-4xl font-extrabold text-gray-800">Resource Library</h1>
                <p className="text-lg text-gray-600 mt-2">Access e-books, past question papers, and other helpful materials.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MOCK_LIBRARY_ITEMS.map(item => {
                    const info = typeInfo[item.type];
                    return (
                        <Card key={item.id} className="flex flex-col">
                            <div className="p-6 flex-grow">
                                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${info.color}`}>{info.label}</span>
                                <h3 className="text-lg font-bold text-gray-800 mt-3 mb-2">{item.title}</h3>
                                <p className="text-sm text-gray-500">Source: {item.source}</p>
                            </div>
                            <div className="border-t border-gray-200 bg-gray-50 px-6 py-4 flex items-center justify-between">
                               <span className="text-sm font-medium text-gray-600">{formatBytes(item.size_bytes)}</span>
                                <a href={item.link} target="_blank" rel="noopener noreferrer" className="bg-sky-600 text-white px-4 py-2 rounded-md hover:bg-sky-700 transition-colors text-sm font-semibold">
                                    {item.type === 'video' ? 'Watch' : 'Download'}
                                </a>
                            </div>
                        </Card>
                    )
                })}
            </div>
        </div>
    );
};

export default LibraryPage;
