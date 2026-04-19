import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, BookOpen, Trophy, Star } from 'lucide-react';
import { Student, StudentEvaluation, AcademicScore, SportsScore, ExtracurricularScore } from '../types';
import { useData } from '../contexts/DataContext';

interface Props {
  student: Student;
  onBack: () => void;
}

type EvaluationType = 'academics' | 'sports' | 'extracurricular';

const EvaluationForm: React.FC<Props> = ({ student, onBack }) => {
  const { getStudentEvaluation, updateEvaluation } = useData();
  const [activeTab, setActiveTab] = useState<EvaluationType>('academics');
  const [evaluation, setEvaluation] = useState<StudentEvaluation>(() => {
    const existing = getStudentEvaluation(student.id);
    return existing || {
      studentId: student.id,
      academics: {
        subjectPerformance: 0,
        participation: 0,
        achievements: 0,
        discipline: 0,
        innovation: 0
      },
      sports: {
        skillsLevel: 0,
        participation: 0,
        achievements: 0,
        teamwork: 0,
        fitness: 0
      },
      extracurricular: {
        participation: 0,
        skillLevel: 0,
        achievements: 0,
        creativity: 0,
        teamwork: 0
      },
      totalScore: 0,
      lastUpdated: new Date().toISOString()
    };
  });

  const updateAcademics = (field: keyof AcademicScore, value: number) => {
    setEvaluation(prev => ({
      ...prev,
      academics: { ...prev.academics, [field]: value }
    }));
  };

  const updateSports = (field: keyof SportsScore, value: number) => {
    setEvaluation(prev => ({
      ...prev,
      sports: { ...prev.sports, [field]: value }
    }));
  };

  const updateExtracurricular = (field: keyof ExtracurricularScore, value: number) => {
    setEvaluation(prev => ({
      ...prev,
      extracurricular: { ...prev.extracurricular, [field]: value }
    }));
  };

  const handleSave = () => {
    updateEvaluation(evaluation);
    onBack();
  };

  const getAcademicTotal = () => {
    return Object.values(evaluation.academics).reduce((sum, val) => sum + val, 0);
  };

  const getSportsTotal = () => {
    return Object.values(evaluation.sports).reduce((sum, val) => sum + val, 0);
  };

  const getExtracurricularTotal = () => {
    return Object.values(evaluation.extracurricular).reduce((sum, val) => sum + val, 0);
  };

  const tabs = [
    { id: 'academics' as EvaluationType, label: 'academics', icon: BookOpen, total: getAcademicTotal(), max: 100 },
    { id: 'sports' as EvaluationType, label: 'Sports', icon: Trophy, total: getSportsTotal(), max: 100 },
    { id: 'extracurricular' as EvaluationType, label: 'Extra Curricular', icon: Star, total: getExtracurricularTotal(), max: 100 }
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Evaluate Student</h2>
            <p className="text-gray-600">{student.name} - {student.rollNumber}</p>
          </div>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Save className="h-4 w-4" />
          <span>Save Evaluation</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const percentage = (tab.total / tab.max) * 100;
          return (
            <div key={tab.id} className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <Icon className="h-5 w-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-600">{tab.total}/{tab.max}</span>
              </div>
              <p className="text-sm font-medium text-gray-800 mb-2">{tab.label}</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Total Score</span>
            <span className="text-lg font-bold">{getAcademicTotal() + getSportsTotal() + getExtracurricularTotal()}/300</span>
          </div>
          <div className="w-full bg-green-400 rounded-full h-2">
            <div 
              className="bg-white h-2 rounded-full transition-all duration-300" 
              style={{ width: `${((getAcademicTotal() + getSportsTotal() + getExtracurricularTotal()) / 300) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="flex border-b border-gray-200">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium transition-colors flex-1 ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
                <span className="ml-auto bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                  {tab.total}/{tab.max}
                </span>
              </button>
            );
          })}
        </div>

        <div className="p-6">
          {activeTab === 'academics' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Academic Evaluation</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject Performance (Max: 50 marks)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="50"
                    value={evaluation.academics.subjectPerformance}
                    onChange={(e) => updateAcademics('subjectPerformance', Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">Below Avg (20-29) | Average (30-39) | Good (40-44) | Excellent (45-50)</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Participation (Max: 20 marks)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="20"
                    value={evaluation.academics.participation}
                    onChange={(e) => updateAcademics('participation', Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">Rare (5-8) | Moderate (9-14) | Frequent (15-20)</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Achievements (Max: 15 marks)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="15"
                    value={evaluation.academics.achievements}
                    onChange={(e) => updateAcademics('achievements', Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">School Level (5-7) | District Level (8-11) | State/National (12-15)</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Discipline & Study Habits (Max: 10 marks)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    value={evaluation.academics.discipline}
                    onChange={(e) => updateAcademics('discipline', Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">Poor (2-4) | Average (5-7) | Excellent (8-10)</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Innovation & Critical Thinking (Max: 5 marks)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="5"
                    value={evaluation.academics.innovation}
                    onChange={(e) => updateAcademics('innovation', Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">Low (1-2) | Moderate (3-4) | High (5)</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'sports' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Sports Evaluation</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Skills Level (Max: 30 marks)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="30"
                    value={evaluation.sports.skillsLevel}
                    onChange={(e) => updateSports('skillsLevel', Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">Beginner (10-15) | Intermediate (16-24) | Advanced (25-30)</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Participation (Max: 25 marks)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="25"
                    value={evaluation.sports.participation}
                    onChange={(e) => updateSports('participation', Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">Rare (5-10) | Moderate (11-18) | Frequent (19-25)</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Achievements (Max: 25 marks)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="25"
                    value={evaluation.sports.achievements}
                    onChange={(e) => updateSports('achievements', Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">Local Level (8-12) | District Level (13-18) | State/National (19-25)</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Teamwork & Discipline (Max: 10 marks)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    value={evaluation.sports.teamwork}
                    onChange={(e) => updateSports('teamwork', Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">Poor (0-3) | Average (4-7) | Excellent (8-10)</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Physical Fitness & Stamina (Max: 10 marks)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    value={evaluation.sports.fitness}
                    onChange={(e) => updateSports('fitness', Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">Low (0-3) | Moderate (4-7) | High (8-10)</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'extracurricular' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Extracurricular Activities Evaluation</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Participation & Involvement (Max: 30 marks)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="30"
                    value={evaluation.extracurricular.participation}
                    onChange={(e) => updateExtracurricular('participation', Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">Rare (5-10) | Moderate (11-20) | Frequent (21-30)</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Skill/Talent Level (Max: 25 marks)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="25"
                    value={evaluation.extracurricular.skillLevel}
                    onChange={(e) => updateExtracurricular('skillLevel', Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">Beginner (8-12) | Intermediate (13-20) | Advanced (21-25)</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Achievements (Max: 25 marks)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="25"
                    value={evaluation.extracurricular.achievements}
                    onChange={(e) => updateExtracurricular('achievements', Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">School Level (8-12) | District Level (13-18) | State/National (19-25)</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Creativity & Innovation (Max: 10 marks)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    value={evaluation.extracurricular.creativity}
                    onChange={(e) => updateExtracurricular('creativity', Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">Low (2-4) | Moderate (5-7) | High (8-10)</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Teamwork & Leadership (Max: 10 marks)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    value={evaluation.extracurricular.teamwork}
                    onChange={(e) => updateExtracurricular('teamwork', Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">Poor (2-4) | Average (5-7) | Excellent (8-10)</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EvaluationForm;