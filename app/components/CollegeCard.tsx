'use client';
import React from 'react';
import { useRouter } from 'next/navigation';

interface CollegeProps {
  college: {
    name: string;
    logo: string;
    fees: string;
    duration: string;
    mode: string;
    accreditations?: string[];
  };
  isCompared?: boolean;
  onCompareToggle?: (college: any) => void;
}

export default function CollegeCard({ college, isCompared, onCompareToggle }: CollegeProps) {
  const router = useRouter();

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition flex flex-col sm:flex-row items-center justify-between p-4">
      <div className="flex items-start gap-4 w-full sm:w-2/5">
        <img
          src={college.logo}
          alt={college.name}
          className="w-20 h-20 object-contain rounded border p-1"
        />
        <div>
          <h2 className="text-lg font-semibold text-gray-800">{college.name}</h2>
          {college.accreditations && (
            <p className="text-xs text-gray-500 mt-1">
              {college.accreditations.join(' | ')}
            </p>
          )}
          <button className="mt-2 text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200">
            Know University in 2 mins
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center mt-4 sm:mt-0 sm:w-1/5">
        <p className="text-lg font-bold text-orange-600">{college.fees}</p>
        <p className="text-xs text-gray-500">per semester</p>
        <p className="text-green-600 text-xs mt-1">Save ₹4,000</p>
      </div>

      <div className="flex flex-col sm:w-1/3 mt-4 sm:mt-0">
        <p className="text-sm text-gray-600">
          Duration: <span className="font-medium">{college.duration}</span>
        </p>
        <p className="text-sm text-gray-600">
          Mode: <span className="font-medium">{college.mode}</span>
        </p>
        <div className="flex gap-2 mt-3">
          <button
            onClick={() => router.push(`/apply/${encodeURIComponent(college.name)}`)}
            className="bg-orange-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-orange-600"
          >
            Apply Now
          </button>
          <button
            onClick={() => onCompareToggle && onCompareToggle(college)}
            className={`border px-4 py-2 rounded-lg text-sm transition ${
              isCompared
                ? 'bg-green-500 text-white border-green-500'
                : 'border-blue-600 text-blue-600 hover:bg-blue-50'
            }`}
          >
            {isCompared ? '✓ Added' : 'Add to Compare'}
          </button>
        </div>
      </div>
    </div>
  );
}
