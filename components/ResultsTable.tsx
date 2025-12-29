
import React, { useState } from 'react';
import { UserRole, Student, Faculty, Staff } from '../types';

interface ResultsTableProps {
  role: UserRole;
  data: any[];
  onSelectItem?: (item: any) => void;
}

const ResultsTable: React.FC<ResultsTableProps> = ({ role, data, onSelectItem }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;
  const totalPages = Math.ceil(data.length / itemsPerPage);
  const currentItems = data.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const renderStudentRows = () => (
    <>
      <thead className="bg-[#f2f7ff] border-b border-gray-300 text-[10px] font-black uppercase text-gray-600">
        <tr>
          <th className="px-4 py-3">Student Name</th>
          <th className="px-4 py-3">Batch</th>
          <th className="px-4 py-3 text-center">Sem</th>
          <th className="px-4 py-3 text-center">Credits</th>
          <th className="px-4 py-3 text-center bg-blue-100 text-blue-700">GPA</th>
          <th className="px-4 py-3 text-center">Att %</th>
          <th className="px-4 py-3 text-center">Proj</th>
          <th className="px-4 py-3 text-center">Status</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-100">
        {currentItems.map((s: Student, idx) => (
          <tr key={s.id} onClick={() => onSelectItem?.(s)} className="hover:bg-blue-50 cursor-pointer transition-colors group">
            <td className="px-4 py-2 font-bold text-gray-900 group-hover:text-blue-600">{s.name}</td>
            <td className="px-4 py-2 text-gray-500 font-bold">{s.batch}</td>
            <td className="px-4 py-2 text-center text-gray-900 font-black">{s.semester}</td>
            <td className="px-4 py-2 text-center text-gray-900 font-black">{s.creditsCompleted}</td>
            <td className="px-4 py-2 text-center text-gray-900 font-black bg-blue-50 group-hover:bg-blue-100">{s.gpa.toFixed(2)}</td>
            <td className="px-4 py-2 text-center text-gray-900 font-black">{s.attendance}%</td>
            <td className="px-4 py-2 text-center text-gray-900 font-black">{s.projects}</td>
            <td className="px-4 py-2 text-center">
              <span className={`px-2 py-0.5 rounded-[2px] text-[9px] font-black uppercase ${s.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {s.status}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </>
  );

  const renderFacultyRows = () => (
    <>
      <thead className="bg-[#f2f7ff] border-b border-gray-300 text-[10px] font-black uppercase text-gray-600">
        <tr>
          <th className="px-4 py-3">Faculty Name</th>
          <th className="px-4 py-3">Rank</th>
          <th className="px-4 py-3 text-center">Joined</th>
          <th className="px-4 py-3 text-center">Pubs</th>
          <th className="px-4 py-3 text-center">Courses</th>
          <th className="px-4 py-3 text-center bg-blue-100 text-blue-700">Rating</th>
          <th className="px-4 py-3 text-center">Dept</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-100">
        {currentItems.map((f: Faculty, idx) => (
          <tr key={f.id} onClick={() => onSelectItem?.(f)} className="hover:bg-blue-50 cursor-pointer transition-colors group text-[11px]">
            <td className="px-4 py-2 font-bold text-gray-900 group-hover:text-blue-600">{f.name}</td>
            <td className="px-4 py-2 text-gray-500 font-bold uppercase text-[9px]">{f.rank}</td>
            <td className="px-4 py-2 text-center text-gray-900 font-black">{f.joinedYear}</td>
            <td className="px-4 py-2 text-center text-gray-900 font-black">{f.publications}</td>
            <td className="px-4 py-2 text-center text-gray-900 font-black">{f.coursesTaught}</td>
            <td className="px-4 py-2 text-center text-gray-900 font-black bg-blue-50 group-hover:bg-blue-100">{f.rating.toFixed(1)}/5</td>
            <td className="px-4 py-2 text-center text-gray-500 font-bold">{f.department.substring(0, 10)}...</td>
          </tr>
        ))}
      </tbody>
    </>
  );

  const renderStaffRows = () => (
    <>
      <thead className="bg-[#f2f7ff] border-b border-gray-300 text-[10px] font-black uppercase text-gray-600">
        <tr>
          <th className="px-4 py-3">Staff Name</th>
          <th className="px-4 py-3">Role</th>
          <th className="px-4 py-3 text-center">Shift</th>
          <th className="px-4 py-3 text-center">Service</th>
          <th className="px-4 py-3 text-center">Tier</th>
          <th className="px-4 py-3 text-center bg-blue-100 text-blue-700">Perf. Rating</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-100">
        {currentItems.map((st: Staff, idx) => (
          <tr key={st.id} onClick={() => onSelectItem?.(st)} className="hover:bg-blue-50 cursor-pointer transition-colors group text-[11px]">
            <td className="px-4 py-2 font-bold text-gray-900 group-hover:text-blue-600">{st.name}</td>
            <td className="px-4 py-2 text-gray-500 font-bold uppercase text-[9px]">{st.jobRole}</td>
            <td className="px-4 py-2 text-center font-bold">
               <span className={`px-1.5 py-0.5 rounded text-[9px] ${st.shift === 'Morning' ? 'bg-orange-50 text-orange-600' : 'bg-indigo-50 text-indigo-600'}`}>
                 {st.shift}
               </span>
            </td>
            <td className="px-4 py-2 text-center text-gray-900 font-black">{st.yearsOfService}y</td>
            <td className="px-4 py-2 text-center text-gray-900 font-black">Tier {st.salaryTier}</td>
            <td className="px-4 py-2 text-center text-gray-900 font-black bg-blue-50 group-hover:bg-blue-100">{st.performanceRating.toFixed(1)}/5</td>
          </tr>
        ))}
      </tbody>
    </>
  );

  return (
    <div className="border border-gray-200 rounded overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          {role === UserRole.STUDENT && renderStudentRows()}
          {role === UserRole.FACULTY && renderFacultyRows()}
          {role === UserRole.STAFF && renderStaffRows()}
        </table>
      </div>
      
      {/* Pagination */}
      <div className="bg-gray-50 px-4 py-3 flex items-center justify-between border-t border-gray-200">
        <div className="text-[10px] font-bold text-gray-400 uppercase">
          Displaying {currentItems.length} of {data.length} records
        </div>
        <div className="flex space-x-1">
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => prev - 1)}
            className="px-3 py-1 bg-white border border-gray-300 rounded text-[10px] font-bold disabled:opacity-30"
          >
            PREV
          </button>
          <button 
            disabled={currentPage === totalPages || totalPages === 0}
            onClick={() => setCurrentPage(prev => prev + 1)}
            className="px-3 py-1 bg-white border border-gray-300 rounded text-[10px] font-bold disabled:opacity-30"
          >
            NEXT
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultsTable;
