
import React, { useState, useEffect } from 'react';
import { QueryFilters, StudentStatus, Department, UserRole } from '../types';

interface FilterFormProps {
  role: UserRole;
  initialFilters: QueryFilters;
  onSubmit: (filters: QueryFilters) => void;
}

const FilterForm: React.FC<FilterFormProps> = ({ role, initialFilters, onSubmit }) => {
  const [filters, setFilters] = useState<QueryFilters>(initialFilters);

  useEffect(() => {
    setFilters(initialFilters);
  }, [initialFilters]);

  const handleReset = () => {
    setFilters({
      department: 'all',
      batch: 'all',
      minScore: 0,
      maxScore: role === UserRole.STUDENT ? 4.0 : 5.0,
      status: [],
      ranks: [],
      minPubs: 0,
      maxPubs: 150,
      minCourses: 0,
      shifts: [],
      salaryTiers: [],
      minService: 0,
      maxService: 40,
      viewFormat: 'overall'
    });
  };

  const toggleList = (key: keyof QueryFilters, value: string) => {
    const list = (filters[key] as string[]) || [];
    setFilters(prev => ({
      ...prev,
      [key]: list.includes(value) ? list.filter(x => x !== value) : [...list, value]
    }));
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-y-8 gap-x-12">
        
        {/* Core Filters */}
        <div className="space-y-1">
          <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Department Unit</label>
          <select 
            className="w-full border-2 border-gray-100 rounded-lg px-3 py-2 bg-gray-50 text-gray-900 text-xs font-black focus:border-blue-500 transition-colors"
            value={filters.department}
            onChange={(e) => setFilters({...filters, department: e.target.value})}
          >
            <option value="all">ALL DEPARTMENTS</option>
            {Object.values(Department).map(d => (
              <option key={d} value={d}>{d.toUpperCase()}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">
            {role === UserRole.STUDENT ? 'Academic Batch' : 'Registry Year'}
          </label>
          <select 
            className="w-full border-2 border-gray-100 rounded-lg px-3 py-2 bg-gray-50 text-gray-900 text-xs font-black focus:border-blue-500"
            value={filters.batch}
            onChange={(e) => setFilters({...filters, batch: e.target.value})}
          >
            <option value="all">ALL YEARS</option>
            {(role === UserRole.STUDENT ? [2020, 2021, 2022, 2023, 2024] : Array.from({length: 15}, (_,i)=>2010+i)).map(y => (
              <option key={y} value={y.toString()}>{y}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2 space-y-1">
          <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">
            {role === UserRole.STUDENT ? 'GPA Performance Threshold' : 'Merit Rating Scale'}
          </label>
          <div className="flex items-center space-x-4">
            <input 
              type="range" min="0" max="5" step="0.1"
              className="flex-1 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              value={filters.minScore}
              onChange={(e) => setFilters({...filters, minScore: parseFloat(e.target.value)})}
            />
            <span className="text-xs font-black text-gray-900 w-12 text-center bg-blue-50 py-1 rounded border border-blue-100">{filters.minScore.toFixed(1)}+</span>
          </div>
        </div>

        {/* Specialized Filters: Student */}
        {role === UserRole.STUDENT && (
          <div className="md:col-span-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
             <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest block mb-3">Enrolment Status Profile</label>
             <div className="flex flex-wrap gap-3">
               {Object.values(StudentStatus).map(s => (
                 <button 
                  key={s}
                  onClick={() => toggleList('status', s)}
                  className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                    filters.status.includes(s) ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-gray-500 border border-gray-200 hover:border-blue-300'
                  }`}
                 >
                   {s}
                 </button>
               ))}
             </div>
          </div>
        )}

        {/* Specialized Filters: Faculty */}
        {role === UserRole.FACULTY && (
          <>
            <div className="md:col-span-2 space-y-3">
              <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest block">Academic Rank Hierarchy</label>
              <div className="grid grid-cols-2 gap-2">
                {['Professor', 'Associate Professor', 'Assistant Professor', 'Lecturer'].map(r => (
                  <label key={r} className="flex items-center space-x-2 p-2 rounded-lg border border-gray-100 hover:bg-gray-50 cursor-pointer">
                    <input type="checkbox" checked={filters.ranks.includes(r)} onChange={() => toggleList('ranks', r)} className="w-4 h-4 rounded text-blue-600 border-gray-300" />
                    <span className="text-[10px] font-black text-gray-600 uppercase">{r}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="md:col-span-2 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Research Output (Min Pubs)</label>
                <input type="number" value={filters.minPubs} onChange={e => setFilters({...filters, minPubs: parseInt(e.target.value)||0})} className="w-full border-2 border-gray-100 rounded-lg px-3 py-2 bg-gray-50 text-xs font-black" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Load Capacity (Min Courses)</label>
                <input type="number" value={filters.minCourses} onChange={e => setFilters({...filters, minCourses: parseInt(e.target.value)||0})} className="w-full border-2 border-gray-100 rounded-lg px-3 py-2 bg-gray-50 text-xs font-black" />
              </div>
            </div>
          </>
        )}

        {/* Specialized Filters: Staff */}
        {role === UserRole.STAFF && (
          <>
            <div className="md:col-span-2 space-y-3">
              <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest block">Operational Shifts</label>
              <div className="flex gap-2">
                {['Morning', 'Evening', 'Night'].map(s => (
                  <button key={s} onClick={() => toggleList('shifts', s)} className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase border transition-all ${filters.shifts.includes(s) ? 'bg-orange-500 text-white border-orange-600' : 'bg-white text-gray-400 border-gray-200'}`}>{s}</button>
                ))}
              </div>
            </div>
            <div className="md:col-span-1 space-y-3">
              <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest block">Salary Structure Tier</label>
              <div className="flex gap-2">
                {['A', 'B', 'C', 'D'].map(t => (
                  <button key={t} onClick={() => toggleList('salaryTiers', t)} className={`w-10 h-10 rounded-full flex items-center justify-center text-[10px] font-black border transition-all ${filters.salaryTiers.includes(t) ? 'bg-green-600 text-white border-green-700' : 'bg-white text-gray-400 border-gray-200'}`}>{t}</button>
                ))}
              </div>
            </div>
            <div className="md:col-span-1 space-y-1">
              <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Service Longevity (Years)</label>
              <div className="flex space-x-2">
                <input type="number" placeholder="Min" className="w-full border-2 border-gray-100 rounded-lg px-2 py-2 bg-gray-50 text-xs font-black" onChange={e => setFilters({...filters, minService: parseInt(e.target.value)||0})} />
                <input type="number" placeholder="Max" className="w-full border-2 border-gray-100 rounded-lg px-2 py-2 bg-gray-50 text-xs font-black" onChange={e => setFilters({...filters, maxService: parseInt(e.target.value)||40})} />
              </div>
            </div>
          </>
        )}
      </div>

      <div className="flex items-center space-x-4 pt-10 border-t border-gray-100">
        <button 
          onClick={() => onSubmit(filters)}
          className="flex-1 md:flex-none bg-blue-600 hover:bg-blue-700 text-white font-black py-4 px-12 rounded-2xl shadow-xl shadow-blue-100 transition-all text-xs uppercase tracking-[0.2em] transform hover:-translate-y-1 active:translate-y-0"
        >
          Execute Analytics Report
        </button>
        <button 
          onClick={handleReset}
          className="bg-gray-100 hover:bg-gray-200 text-gray-500 font-black py-4 px-8 rounded-2xl text-xs uppercase tracking-widest transition-all"
        >
          Reset Engine
        </button>
      </div>
    </div>
  );
};

export default FilterForm;
