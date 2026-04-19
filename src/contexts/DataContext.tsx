import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Student, StudentEvaluation } from '../types';

interface DataContextType {
  students: Student[];
  evaluations: StudentEvaluation[];
  addStudent: (student: Omit<Student, 'id' | 'createdAt'>) => void;
  updateEvaluation: (evaluation: StudentEvaluation) => void;
  getStudentEvaluation: (studentId: string) => StudentEvaluation | undefined;
  deleteStudent: (studentId: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [evaluations, setEvaluations] = useState<StudentEvaluation[]>([]);

  const addStudent = (studentData: Omit<Student, 'id' | 'createdAt'>) => {
    const newStudent: Student = {
      ...studentData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setStudents(prev => [...prev, newStudent]);

    // Create initial evaluation
    const initialEvaluation: StudentEvaluation = {
      studentId: newStudent.id,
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
    setEvaluations(prev => [...prev, initialEvaluation]);
  };

  const updateEvaluation = (evaluation: StudentEvaluation) => {
    const academicTotal = Object.values(evaluation.academics).reduce((sum, val) => sum + val, 0);
    const sportsTotal = Object.values(evaluation.sports).reduce((sum, val) => sum + val, 0);
    const extracurricularTotal = Object.values(evaluation.extracurricular).reduce((sum, val) => sum + val, 0);
    
    const updatedEvaluation = {
      ...evaluation,
      totalScore: academicTotal + sportsTotal + extracurricularTotal,
      lastUpdated: new Date().toISOString()
    };

    setEvaluations(prev => 
      prev.map(existingEval => 
        existingEval.studentId === evaluation.studentId ? updatedEvaluation : existingEval
      )
    );
  };

  const getStudentEvaluation = (studentId: string): StudentEvaluation | undefined => {
    return evaluations.find(evaluation => evaluation.studentId === studentId);
  };

  const deleteStudent = (studentId: string) => {
    setStudents(prev => prev.filter(student => student.id !== studentId));
    setEvaluations(prev => prev.filter(evaluation => evaluation.studentId !== studentId));
  };

  return (
    <DataContext.Provider value={{
      students,
      evaluations,
      addStudent,
      updateEvaluation,
      getStudentEvaluation,
      deleteStudent
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};