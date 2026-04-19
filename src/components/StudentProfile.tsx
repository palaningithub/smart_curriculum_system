import React from 'react';
import { ArrowLeft, BookOpen, Trophy, Star, Calendar, Mail, Phone, MapPin } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';

interface Props {
  onBack: () => void;
}

const StudentProfile: React.FC<Props> = ({ onBack }) => {
  const { currentStudent } = useAuth();
  const { getStudentEvaluation } = useData();

  if (!currentStudent) {
    return null;
  }

  const evaluation = getStudentEvaluation(currentStudent.id);
  const academicTotal = evaluation ? Object.values(evaluation.academics).reduce((sum, val) => sum + val, 0) : 0;
  const sportsTotal = evaluation ? Object.values(evaluation.sports).reduce((sum, val) => sum + val, 0) : 0;
  const extracurricularTotal = evaluation ? Object.values(evaluation.extracurricular).reduce((sum, val) => sum + val, 0) : 0;
  const overallTotal = academicTotal + sportsTotal + extracurricularTotal;

  const getGradeColor = (score: number, maxScore: number) => {
    const percentage = (score / maxScore) * 100;
    if (percentage >= 85) return 'text-green-600 bg-green-100';
    if (percentage >= 70) return 'text-blue-600 bg-blue-100';
    if (percentage >= 50) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getGradeLabel = (score: number, maxScore: number) => {
    const percentage = (score / maxScore) * 100;
    if (percentage >= 85) return 'Excellent';
    if (percentage >= 70) return 'Good';
    if (percentage >= 50) return 'Average';
    return 'Needs Improvement';
  };

  return (
    <div>
      <div className="flex items-center space-x-4 mb-6">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h2 className="text-xl font-semibold text-gray-800">Student Profile</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Student Information */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
                {currentStudent.name.charAt(0).toUpperCase()}
              </div>
              <h3 className="text-xl font-semibold text-gray-800">{currentStudent.name}</h3>
              <p className="text-gray-600">{currentStudent.grade}</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-semibold text-sm">#</span>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Roll Number</p>
                  <p className="font-medium">{currentStudent.rollNumber}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <Mail className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium text-sm">{currentStudent.email}</p>
                </div>
              </div>

              {currentStudent.contactNumber && (
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <Phone className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Contact</p>
                    <p className="font-medium">{currentStudent.contactNumber}</p>
                  </div>
                </div>
              )}

              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <Calendar className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Date of Birth</p>
                  <p className="font-medium">{new Date(currentStudent.dateOfBirth).toLocaleDateString()}</p>
                </div>
              </div>

              {currentStudent.address && (
                <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <MapPin className="h-5 w-5 text-gray-400 mt-1" />
                  <div>
                    <p className="text-sm text-gray-600">Address</p>
                    <p className="font-medium text-sm">{currentStudent.address}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Performance Overview */}
        <div className="lg:col-span-2">
          <div className="grid gap-6">
            {/* Overall Score Card */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Overall Performance</h3>
                <div className="text-right">
                  <p className="text-2xl font-bold">{overallTotal.toFixed(1)}/300</p>
                  <p className="text-blue-200 text-sm">{((overallTotal / 300) * 100).toFixed(1)}%</p>
                </div>
              </div>
              <div className="w-full bg-blue-500 rounded-full h-3">
                <div 
                  className="bg-white h-3 rounded-full transition-all duration-500" 
                  style={{ width: `${(overallTotal / 300) * 100}%` }}
                />
              </div>
              <p className="text-blue-100 text-sm mt-2">
                {getGradeLabel(overallTotal, 300)} Performance
              </p>
            </div>

            {/* Individual Scores */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Academics */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <BookOpen className="h-5 w-5 text-blue-600" />
                    <h4 className="font-semibold text-gray-800">Academics</h4>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getGradeColor(academicTotal, 100)}`}>
                    {getGradeLabel(academicTotal, 100)}
                  </span>
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-2">{academicTotal}/100</div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-300" 
                    style={{ width: `${(academicTotal / 100) * 100}%` }}
                  />
                </div>
                {evaluation && (
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subject Performance:</span>
                      <span className="font-medium">{evaluation.academics.subjectPerformance}/50</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Participation:</span>
                      <span className="font-medium">{evaluation.academics.participation}/20</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Achievements:</span>
                      <span className="font-medium">{evaluation.academics.achievements}/15</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Sports */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Trophy className="h-5 w-5 text-green-600" />
                    <h4 className="font-semibold text-gray-800">Sports</h4>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getGradeColor(sportsTotal, 100)}`}>
                    {getGradeLabel(sportsTotal, 100)}
                  </span>
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-2">{sportsTotal}/100</div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                  <div 
                    className="bg-green-500 h-2 rounded-full transition-all duration-300" 
                    style={{ width: `${(sportsTotal / 100) * 100}%` }}
                  />
                </div>
                {evaluation && (
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Skills Level:</span>
                      <span className="font-medium">{evaluation.sports.skillsLevel}/30</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Participation:</span>
                      <span className="font-medium">{evaluation.sports.participation}/25</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Achievements:</span>
                      <span className="font-medium">{evaluation.sports.achievements}/25</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Extracurricular */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Star className="h-5 w-5 text-orange-600" />
                    <h4 className="font-semibold text-gray-800">Extra Curricular</h4>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getGradeColor(extracurricularTotal, 100)}`}>
                    {getGradeLabel(extracurricularTotal, 100)}
                  </span>
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-2">{extracurricularTotal}/100</div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                  <div 
                    className="bg-orange-500 h-2 rounded-full transition-all duration-300" 
                    style={{ width: `${(extracurricularTotal / 100) * 100}%` }}
                  />
                </div>
                {evaluation && (
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Participation:</span>
                      <span className="font-medium">{evaluation.extracurricular.participation}/30</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Skill Level:</span>
                      <span className="font-medium">{evaluation.extracurricular.skillLevel}/25</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Achievements:</span>
                      <span className="font-medium">{evaluation.extracurricular.achievements}/25</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {evaluation && evaluation.lastUpdated && (
              <div className="text-center text-sm text-gray-500 mt-4">
                Last updated: {new Date(evaluation.lastUpdated).toLocaleString()}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;