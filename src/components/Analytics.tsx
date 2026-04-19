import React from 'react';
import { BarChart3, TrendingUp, Users, Award } from 'lucide-react';
import { useData } from '../contexts/DataContext';

const Analytics: React.FC = () => {
  const { students, evaluations } = useData();

  // Calculate statistics
  const totalStudents = students.length;
  const evaluatedStudents = evaluations.filter(e => e.totalScore > 0).length;
  const evaluationRate = totalStudents > 0 ? (evaluatedStudents / totalStudents) * 100 : 0;

  // Calculate average scores
  const validEvaluations = evaluations.filter(e => e.totalScore > 0);
  const averageAcademic = validEvaluations.length > 0 
    ? validEvaluations.reduce((sum, e) => sum + Object.values(e.academics).reduce((a, b) => a + b, 0), 0) / validEvaluations.length 
    : 0;
  const averageSports = validEvaluations.length > 0 
    ? validEvaluations.reduce((sum, e) => sum + Object.values(e.sports).reduce((a, b) => a + b, 0), 0) / validEvaluations.length 
    : 0;
  const averageExtracurricular = validEvaluations.length > 0 
    ? validEvaluations.reduce((sum, e) => sum + Object.values(e.extracurricular).reduce((a, b) => a + b, 0), 0) / validEvaluations.length 
    : 0;
  const averageOverall = averageAcademic + averageSports + averageExtracurricular;

  // Grade distribution
  const getGradeDistribution = () => {
    const distribution = { excellent: 0, good: 0, average: 0, needsImprovement: 0 };
    
    validEvaluations.forEach(evaluation => {
      const percentage = (evaluation.totalScore / 300) * 100;
      if (percentage >= 85) distribution.excellent++;
      else if (percentage >= 70) distribution.good++;
      else if (percentage >= 50) distribution.average++;
      else distribution.needsImprovement++;
    });
    
    return distribution;
  };

  const gradeDistribution = getGradeDistribution();

  // Top performers
  const topPerformers = validEvaluations
    .sort((a, b) => b.totalScore - a.totalScore)
    .slice(0, 5)
    .map(evaluation => {
      const student = students.find(s => s.id === evaluation.studentId);
      return student ? { ...student, totalScore: evaluation.totalScore } : null;
    })
    .filter(Boolean);

  return (
    <div>
      <div className="flex items-center space-x-3 mb-6">
        <BarChart3 className="h-6 w-6 text-blue-600" />
        <h2 className="text-xl font-semibold text-gray-800">Analytics Dashboard</h2>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Students</p>
              <p className="text-2xl font-bold text-gray-900">{totalStudents}</p>
            </div>
            <Users className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Evaluation Rate</p>
              <p className="text-2xl font-bold text-gray-900">{evaluationRate.toFixed(1)}%</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Average Score</p>
              <p className="text-2xl font-bold text-gray-900">{averageOverall.toFixed(1)}/300</p>
            </div>
            <Award className="h-8 w-8 text-orange-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Success Rate</p>
              <p className="text-2xl font-bold text-gray-900">
                {validEvaluations.length > 0 
                  ? (((gradeDistribution.excellent + gradeDistribution.good) / validEvaluations.length) * 100).toFixed(1)
                  : 0}%
              </p>
            </div>
            <BarChart3 className="h-8 w-8 text-purple-600" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Average Scores by Category */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Average Scores by Category</h3>
          
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Academics</span>
                <span className="text-sm font-bold text-gray-900">{averageAcademic.toFixed(1)}/100</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-blue-500 h-3 rounded-full transition-all duration-300" 
                  style={{ width: `${(averageAcademic / 100) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Sports</span>
                <span className="text-sm font-bold text-gray-900">{averageSports.toFixed(1)}/100</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-green-500 h-3 rounded-full transition-all duration-300" 
                  style={{ width: `${(averageSports / 100) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Extracurricular</span>
                <span className="text-sm font-bold text-gray-900">{averageExtracurricular.toFixed(1)}/100</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-orange-500 h-3 rounded-full transition-all duration-300" 
                  style={{ width: `${(averageExtracurricular / 100) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Grade Distribution */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Grade Distribution</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-sm font-medium text-green-700">Excellent (85-100%)</span>
              <span className="text-lg font-bold text-green-600">{gradeDistribution.excellent}</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <span className="text-sm font-medium text-blue-700">Good (70-84%)</span>
              <span className="text-lg font-bold text-blue-600">{gradeDistribution.good}</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <span className="text-sm font-medium text-yellow-700">Average (50-69%)</span>
              <span className="text-lg font-bold text-yellow-600">{gradeDistribution.average}</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
              <span className="text-sm font-medium text-red-700">Needs Improvement (&lt;50%)</span>
              <span className="text-lg font-bold text-red-600">{gradeDistribution.needsImprovement}</span>
            </div>
          </div>
        </div>

        {/* Top Performers */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Top Performers</h3>
          
          {topPerformers.length === 0 ? (
            <div className="text-center py-8">
              <Award className="h-12 w-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500">No evaluations completed yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {topPerformers.map((student, index) => (
                <div key={student!.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                      index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : index === 2 ? 'bg-orange-500' : 'bg-blue-500'
                    }`}>
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{student!.name}</p>
                      <p className="text-sm text-gray-600">{student!.grade} - {student!.rollNumber}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">{student!.totalScore.toFixed(1)}</p>
                    <p className="text-sm text-gray-600">{((student!.totalScore / 300) * 100).toFixed(1)}%</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;