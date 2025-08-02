'use client';
import React, { useEffect, useState } from 'react';
import CollegeCard from './CollegeCard';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

export default function CollegeList() {
  const [colleges, setColleges] = useState<any[]>([]);
  const [filteredColleges, setFilteredColleges] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [compareList, setCompareList] = useState<any[]>([]);
  const [showComparePopup, setShowComparePopup] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All Programs');
  const [durationFilters, setDurationFilters] = useState<string[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('https://admin.collegevidya.com/menu/');
        if (!res.ok) throw new Error('Failed to fetch university data');
        const data = await res.json();

        let formattedData: any[] = [];
        if (Array.isArray(data)) {
          data.forEach((menu) => {
            if (Array.isArray(menu.courses)) {
              menu.courses.forEach((course: any) => {
                formattedData.push({
                  name: course.display_name || course.name,
                  logo: course.icon || '/default-logo.png',
                  fees: course.fee_schema ? `₹${course.fee_schema}` : 'N/A',
                  duration: course.duration || '2 Years',
                  mode: course.domain_name || 'Online',
                  accreditations: ['UGC', 'AICTE'],
                });
              });
            }
          });
        }

        const uniqueDurations = Array.from(new Set(formattedData.map((c) => c.duration)));

        setColleges(formattedData);
        setFilteredColleges(formattedData);
        setDurationFilters(['All Programs', ...uniqueDurations]);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleFilter = (filter: string) => {
    setActiveFilter(filter);
    if (filter === 'All Programs') {
      setFilteredColleges(colleges);
    } else {
      setFilteredColleges(colleges.filter((c) => c.duration === filter));
    }
  };

  const handleCompareToggle = (college: any) => {
    const exists = compareList.find((c) => c.name === college.name);
    if (exists) {
      setCompareList(compareList.filter((c) => c.name !== college.name));
    } else {
      if (compareList.length >= 3) {
        alert('You can only compare up to 3 universities');
        return;
      }
      setCompareList([...compareList, college]);
    }
  };

  const handleRemoveFromCompare = (collegeName: string) => {
    setCompareList(compareList.filter((c) => c.name !== collegeName));
  };

  if (loading) return <p className="text-gray-500">Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className={compareList.length > 0 ? 'lg:col-span-3' : 'lg:col-span-4'}>
        <div className="flex gap-4 mb-6 border-b pb-2 overflow-x-auto whitespace-nowrap scrollbar-hide">
          {durationFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => handleFilter(filter)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition flex-shrink-0 ${activeFilter === filter
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-blue-100'
                }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4">
          {filteredColleges.map((college, index) => (
            <CollegeCard
              key={index}
              college={college}
              isCompared={!!compareList.find((c) => c.name === college.name)}
              onCompareToggle={handleCompareToggle}
            />
          ))}
        </div>
      </div>

      {compareList.length > 0 && (
        <div className="lg:col-span-1">
          <div className="sticky top-4 p-4 border rounded-lg shadow bg-gray-50">
            <h2 className="text-lg font-semibold mb-3">
              Compare Universities ({compareList.length}/3)
            </h2>
            <div className="flex flex-col gap-3 mb-3">
              {compareList.map((uni) => (
                <div
                  key={uni.name}
                  className="flex items-center justify-between bg-white p-2 rounded-lg border shadow-sm"
                >
                  <div className="flex items-center gap-2">
                    <img src={uni.logo} alt={uni.name} className="w-10 h-10 object-contain" />
                    <span className="text-sm font-medium">{uni.name}</span>
                  </div>
                  <button
                    onClick={() => handleRemoveFromCompare(uni.name)}
                    className="text-red-500 hover:text-red-700 text-lg font-bold"
                    title="Remove"
                  >
                    ❌
                  </button>
                </div>
              ))}
            </div>

            {compareList.length >= 2 && (
              <Dialog open={showComparePopup} onOpenChange={setShowComparePopup}>
                <DialogTrigger asChild>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 w-full">
                    Compare Now
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl bg-white rounded-lg shadow-lg p-6 border border-gray-200">
                  <DialogHeader>
                    <DialogTitle className="text-xl font-bold mb-4">University Comparison</DialogTitle>
                  </DialogHeader>
                  <div className="overflow-x-auto">
                    <table className="w-full border bg-white text-black">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border p-2">University</th>
                          <th className="border p-2">Duration</th>
                          <th className="border p-2">Mode</th>
                          <th className="border p-2">Semester Fee</th>
                          <th className="border p-2">Accreditations</th>
                        </tr>
                      </thead>
                      <tbody>
                        {compareList.map((uni) => (
                          <tr key={uni.name} className="text-center">
                            <td className="border p-2 font-medium">{uni.name}</td>
                            <td className="border p-2">{uni.duration}</td>
                            <td className="border p-2">{uni.mode}</td>
                            <td className="border p-2 text-orange-600 font-semibold">{uni.fees}</td>
                            <td className="border p-2">{uni.accreditations.join(', ')}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </DialogContent>

              </Dialog>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
