
import React, { useState, useMemo } from 'react';
import { QueryFilters, Student, Faculty, Staff, UserRole, Department, StudentStatus } from './types';
import { generateStudentData, generateFacultyData, generateStaffData } from './mockData';
import FilterForm from './components/FilterForm';
import ResultsTable from './components/ResultsTable';
import StudentDetailModal from './components/StudentDetailModal';

const App: React.FC = () => {
  const [activeRole, setActiveRole] = useState<UserRole>(UserRole.STUDENT);
  const [view, setView] = useState<'filter' | 'results'>('filter');
  const [selectedItem, setSelectedItem] = useState<any | null>(null);
  
  const [filters, setFilters] = useState<QueryFilters>({
    department: 'all',
    batch: 'all',
    minScore: 0,
    maxScore: 5.0,
    status: [],
    ranks: [],
    minPubs: 0,
    maxPubs: 100,
    minCourses: 0,
    shifts: [],
    salaryTiers: [],
    minService: 0,
    maxService: 40,
    viewFormat: 'overall'
  });

  const studentData = useMemo(() => generateStudentData(), []);
  const facultyData = useMemo(() => generateFacultyData(), []);
  const staffData = useMemo(() => generateStaffData(), []);

  const filteredResults = useMemo(() => {
    if (activeRole === UserRole.STUDENT) {
      return studentData.filter(s => {
        const deptMatch = filters.department === 'all' || s.department === filters.department;
        const batchMatch = filters.batch === 'all' || s.batch.toString() === filters.batch;
        const gpaMatch = s.gpa >= filters.minScore && s.gpa <= filters.maxScore;
        const statusMatch = filters.status.length === 0 || filters.status.includes(s.status);
        return deptMatch && batchMatch && gpaMatch && statusMatch;
      });
    } else if (activeRole === UserRole.FACULTY) {
      return facultyData.filter(f => {
        const deptMatch = filters.department === 'all' || f.department === filters.department;
        const yearMatch = filters.batch === 'all' || f.joinedYear.toString() === filters.batch;
        const ratingMatch = f.rating >= filters.minScore && f.rating <= filters.maxScore;
        const rankMatch = filters.ranks.length === 0 || filters.ranks.includes(f.rank);
        const pubMatch = f.publications >= filters.minPubs && f.publications <= filters.maxPubs;
        const courseMatch = f.coursesTaught >= filters.minCourses;
        return deptMatch && yearMatch && ratingMatch && rankMatch && pubMatch && courseMatch;
      });
    } else {
      return staffData.filter(st => {
        const deptMatch = filters.department === 'all' || st.department === filters.department;
        const yearMatch = filters.batch === 'all' || st.hiredYear.toString() === filters.batch;
        const ratingMatch = st.performanceRating >= filters.minScore && st.performanceRating <= filters.maxScore;
        const shiftMatch = filters.shifts.length === 0 || filters.shifts.includes(st.shift);
        const tierMatch = filters.salaryTiers.length === 0 || filters.salaryTiers.includes(st.salaryTier);
        const serviceMatch = st.yearsOfService >= filters.minService && st.yearsOfService <= filters.maxService;
        return deptMatch && yearMatch && ratingMatch && shiftMatch && tierMatch && serviceMatch;
      });
    }
  }, [activeRole, filters, studentData, facultyData, staffData]);

  const handleFilterSubmit = (newFilters: QueryFilters) => {
    setFilters(newFilters);
    setView('results');
  };

  const switchRole = (role: UserRole) => {
    setActiveRole(role);
    setView('filter');
    setFilters({
      department: 'all',
      batch: 'all',
      minScore: 0,
      maxScore: role === UserRole.STUDENT ? 4.0 : 5.0,
      status: [],
      ranks: [],
      minPubs: 0,
      maxPubs: 100,
      minCourses: 0,
      shifts: [],
      salaryTiers: [],
      minService: 0,
      maxService: 40,
      viewFormat: 'overall'
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-12">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xl shadow-lg">H</div>
            <h1 className="text-xl font-bold text-gray-800 tracking-tight">HU Stats <span className="text-blue-600">Guru</span></h1>
          </div>
          
          <div className="flex bg-gray-100 p-1 rounded-lg border border-gray-200">
            {Object.values(UserRole).map(role => (
              <button
                key={role}
                onClick={() => switchRole(role)}
                className={`px-6 py-1.5 rounded-md text-sm font-bold transition-all ${
                  activeRole === role 
                    ? 'bg-white text-blue-600 shadow-sm border border-gray-200 scale-105' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          <nav className="flex space-x-6">
            <button onClick={() => setView('filter')} className={`text-xs font-bold uppercase tracking-wider ${view === 'filter' ? 'text-blue-600 underline' : 'text-gray-400'}`}>Engine</button>
            <button onClick={() => setView('results')} className={`text-xs font-bold uppercase tracking-wider ${view === 'results' ? 'text-blue-600 underline' : 'text-gray-400'}`}>Reports</button>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 mt-8">
        <div className="bg-white shadow-xl border border-gray-200 rounded-xl overflow-hidden">
          <div className="bg-gradient-to-r from-gray-50 to-white px-6 py-2 border-b border-gray-200 flex items-center justify-between">
            <span className="text-[10px] font-black uppercase text-blue-500 tracking-widest">
              Live Module: {activeRole.toUpperCase()} ANALYTICS
            </span>
          </div>
          
          {view === 'filter' ? (
            <div className="p-6">
              <h2 className="text-xl font-black text-gray-900 mb-6 flex items-center">
                <span className="w-2 h-6 bg-blue-600 rounded mr-3"></span>
                Filter Query Engine
              </h2>
              <FilterForm role={activeRole} initialFilters={filters} onSubmit={handleFilterSubmit} />
            </div>
          ) : (
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-black text-gray-900 uppercase">Statistical Result Set</h2>
                  <p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">Validated Hardware: Multi-Core Simulation Active</p>
                </div>
                <button onClick={() => setView('filter')} className="px-6 py-2 bg-blue-600 text-white text-[10px] font-black uppercase rounded-lg shadow-blue-200 shadow-lg hover:bg-blue-700 transition-all">Refine Search</button>
              </div>
              <ResultsTable role={activeRole} data={filteredResults} onSelectItem={(item) => setSelectedItem(item)} />
            </div>
          )}
        </div>
      </main>

      {selectedItem && activeRole === UserRole.STUDENT && (
        <StudentDetailModal student={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
      
      {selectedItem && activeRole !== UserRole.STUDENT && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={() => setSelectedItem(null)}>
           <div className="bg-white p-8 rounded-2xl shadow-2xl border border-gray-100 w-96 transform scale-100 transition-transform" onClick={e => e.stopPropagation()}>
              <div className="w-16 h-1 bg-blue-600 rounded mb-4"></div>
              <h3 className="text-2xl font-black text-gray-900">{selectedItem.name}</h3>
              <div className="mt-4 space-y-2 text-sm text-gray-600">
                <p><strong>Department:</strong> {selectedItem.department}</p>
                <p><strong>ID:</strong> {selectedItem.id}</p>
                {activeRole === UserRole.FACULTY ? (
                  <>
                    <p><strong>Rank:</strong> {selectedItem.rank}</p>
                    <p><strong>Publications:</strong> {selectedItem.publications}</p>
                    <p><strong>Joined Year:</strong> {selectedItem.joinedYear}</p>
                  </>
                ) : (
                  <>
                    <p><strong>Job Role:</strong> {selectedItem.jobRole}</p>
                    <p><strong>Shift:</strong> {selectedItem.shift}</p>
                    <p><strong>Hired Year:</strong> {selectedItem.hiredYear}</p>
                  </>
                )}
              </div>
              <button onClick={() => setSelectedItem(null)} className="mt-8 w-full py-3 bg-gray-900 text-white rounded-xl font-black uppercase text-xs tracking-widest hover:bg-black">Dismiss</button>
           </div>
        </div>
      )}
    </div>
  );
};

export default App;