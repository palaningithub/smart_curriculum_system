import React, { useState } from 'react';
import { Award, Search, Edit3 } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import EvaluationForm from './EvaluationForm';

const EvaluationManager: React.FC = () => {
  const { students, evaluations } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.grade.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStudentEvaluation = (studentId: string) => {
    return evaluations.find(evaluation => evaluation.studentId === studentId);
  };

  if (selectedStudent) {
    const student = students.find(s => s.id === selectedStudent);
    return (
      <EvaluationForm
        student={student!}
        onBack={() => setSelectedStudent(null)}
      />
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Award className="h-6 w-6 text-blue-600" />
          <h2 className="text-xl font-semibold text-gray-800">Evaluate Students</h2>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-64"
          />
        </div>
      </div>

      {filteredStudents.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Award className="h-6 w-6 text-gray-400" />
          </div>
          <p className="text-gray-500 text-lg">
            {students.length === 0 ? 'No students to evaluate' : 'No students found matching your search'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudents.map((student) => {
            const evaluation = getStudentEvaluation(student.id);
            const hasEvaluation = evaluation && evaluation.totalScore > 0;
            
            return (
              <div key={student.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                    {student.name.charAt(0).toUpperCase()}
                  </div>
                  <button
                    onClick={() => setSelectedStudent(student.id)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Evaluate Student"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                </div>

                <h3 className="text-lg font-semibold text-gray-800 mb-2">{student.name}</h3>
                
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center justify-between">
                    <span>Roll Number:</span>
                    <span className="font-medium">{student.rollNumber}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Grade:</span>
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-md text-xs font-medium">
                      {student.grade}
                    </span>
                  </div>
                </div>

                {hasEvaluation ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Total Score:</span>
                      <span className="font-bold text-lg text-green-600">
                        {evaluation!.totalScore.toFixed(1)}/300
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full transition-all duration-300" 
                        style={{ width: `${(evaluation!.totalScore / 300) * 100}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      Last updated: {new Date(evaluation!.lastUpdated).toLocaleDateString()}
                    </p>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-gray-500 text-sm">Not evaluated yet</p>
                    <div className="w-full bg-gray-100 rounded-full h-2 mt-2">
                      <div className="bg-gray-300 h-2 rounded-full w-0" />
                    </div>
                  </div>
                )}

                <button
                  onClick={() => setSelectedStudent(student.id)}
                  className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                  {hasEvaluation ? 'Update Evaluation' : 'Start Evaluation'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default EvaluationManager;