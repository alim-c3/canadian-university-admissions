import Link from 'next/link';
import { University } from '@/lib/universities';
import { MapPin, ExternalLink } from 'lucide-react';

interface Props {
  university: University;
}

export default function UniversityCard({ university }: Props) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-100 overflow-hidden">
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-semibold text-gray-900">{university.name}</h3>
          <span className={`text-xs px-2 py-1 rounded-full ${
            university.type === 'Public' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
          }`}>
            {university.type}
          </span>
        </div>
        <div className="flex items-center text-gray-600 text-sm mb-3">
          <MapPin className="w-4 h-4 mr-1" />
          {university.city}, {university.province}
        </div>
        <p className="text-gray-700 text-sm mb-4 line-clamp-3">{university.description}</p>
        <div className="flex flex-wrap gap-1 mb-4">
          {university.keyPrograms.slice(0, 3).map((prog) => (
            <span key={prog} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
              {prog}
            </span>
          ))}
        </div>
        <div className="flex justify-between items-center">
          <Link
            href={`/universities/${university.slug}`}
            className="text-red-600 hover:text-red-700 font-medium text-sm"
          >
            View Details →
          </Link>
          <a
            href={university.admissionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-gray-700"
            title="Official Admissions"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
