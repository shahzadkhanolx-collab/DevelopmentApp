
import React from 'react';
import { Student } from '../types';

interface StudentDetailModalProps {
  student: Student;
  onClose: () => void;
}

const StudentDetailModal: React.FC<StudentDetailModalProps> = ({ student, onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border border-gray-200 flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="bg-blue-600 px-6 py-4 flex justify-between items-center text-white">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white text-blue-600 rounded-full flex items-center justify-center text-xl font-bold border-2 border-blue-400">
              {student.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-lg font-bold leading-tight">{student.name}</h2>
              <p className="text-xs opacity-80 uppercase tracking-widest">{student.id}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-blue-700 rounded-lg transition-colors"
            aria-label="Close"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          
          {/* Top Section: Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 flex flex-col items-center">
              <span className="text-[10px] text-blue-600 font-bold uppercase tracking-wider mb-1">GPA</span>
              <span className="text-2xl font-black text-blue-800">{student.gpa.toFixed(2)}</span>
            </div>
            <div className="p-4 bg-green-50 rounded-lg border border-green-100 flex flex-col items-center">
              <span className="text-[10px] text-green-600 font-bold uppercase tracking-wider mb-1">Attendance</span>
              <span className="text-2xl font-black text-green-800">{student.attendance}%</span>
            </div>
            <div className="p-4 bg-amber-50 rounded-lg border border-amber-100 flex flex-col items-center">
              <span className="text-[10px] text-amber-600 font-bold uppercase tracking-wider mb-1">Semester</span>
              <span className="text-2xl font-black text-amber-800">{student.semester}</span>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-100 flex flex-col items-center">
              <span className="text-[10px] text-purple-600 font-bold uppercase tracking-wider mb-1">Projects</span>
              <span className="text-2xl font-black text-purple-800">{student.projects}</span>
            </div>
          </div>

          {/* Middle Section: Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-gray-900 border-b pb-2">Academic Profile</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Department</span>
                  <span className="font-semibold text-gray-900">{student.department}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Batch Year</span>
                  <span className="font-semibold text-gray-900">{student.batch} - {student.batch + 4}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Credits Completed</span>
                  <span className="font-semibold text-gray-900">{student.creditsCompleted} Units</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Current Status</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    student.status === 'Active' ? 'bg-green-100 text-green-700' : 
                    student.status === 'Probation' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {student.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold text-gray-900 border-b pb-2">Engagement Summary</h3>
              <div className="space-y-2">
                <div className="w-full bg-gray-100 rounded-full h-2 mt-2">
                  <div 
                    className={`h-2 rounded-full ${student.attendance > 75 ? 'bg-green-500' : 'bg-red-500'}`} 
                    style={{ width: `${student.attendance}%` }}
                  ></div>
                </div>
                <p className="text-[10px] text-gray-500">Presence consistency: {student.attendance}% (Threshold 75%)</p>
                
                <div className="pt-4 space-y-2">
                   <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${student.projects > 4 ? 'bg-blue-500' : 'bg-gray-400'}`}></div>
                      <span className="text-xs text-gray-700">Research & Practical Application: {student.projects > 4 ? 'High' : 'Moderate'}</span>
                   </div>
                   <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${student.gpa > 3.5 ? 'bg-yellow-500' : 'bg-gray-400'}`}></div>
                      <span className="text-xs text-gray-700">Honors Eligibility: {student.gpa > 3.5 ? 'Candidate' : 'Not eligible'}</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-6 bg-gray-50 border-t border-gray-200 flex justify-end space-x-3">
          <button 
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
            onClick={onClose}
          >
            Close Profile
          </button>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded shadow-lg transition-all">
            Generate Full Transcript
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentDetailModal;
