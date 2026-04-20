import { createContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Department } from '../types';

interface AppContextType {
  departments: Department[];
  addDepartment: (dept: Department) => void;
  updateDepartment: (deptId: string, updates: Partial<Department>) => void;
  deleteDepartment: (deptId: string) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [departments, setDepartments] = useState<Department[]>([
    {
      id: '1',
      name: 'Public Works',
      description: 'Infrastructure and maintenance',
      manager: 'John Doe',
      contactEmail: 'pw@example.com',
      createdAt: new Date(),
    },
  ]);

  const addDepartment = (dept: Department) => setDepartments([...departments, dept]);
  const updateDepartment = (deptId: string, updates: Partial<Department>) => {
    setDepartments(departments.map((d) => (d.id === deptId ? { ...d, ...updates } : d)));
  };
  const deleteDepartment = (deptId: string) => setDepartments(departments.filter((d) => d.id !== deptId));

  return (
    <AppContext.Provider
      value={{
        departments,
        addDepartment,
        updateDepartment,
        deleteDepartment,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
