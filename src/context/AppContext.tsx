import { createContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Department, Issue, WorkOrder, User } from '../types';

interface AppContextType {
  // User Management
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  users: User[];
  addUser: (user: User) => void;
  updateUser: (userId: string, updates: Partial<User>) => void;
  deleteUser: (userId: string) => void;

  // Department Management
  departments: Department[];
  addDepartment: (dept: Department) => void;
  updateDepartment: (deptId: string, updates: Partial<Department>) => void;
  deleteDepartment: (deptId: string) => void;

  // Issue Management
  issues: Issue[];
  addIssue: (issue: Issue) => void;
  updateIssue: (issueId: string, updates: Partial<Issue>) => void;
  deleteIssue: (issueId: string) => void;

  // Work Order Management
  workOrders: WorkOrder[];
  addWorkOrder: (workOrder: WorkOrder) => void;
  updateWorkOrder: (workOrderId: string, updates: Partial<WorkOrder>) => void;
  deleteWorkOrder: (workOrderId: string) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      name: 'Admin User',
      email: 'admin@example.com',
      role: 'admin',
      createdAt: new Date(),
    },
  ]);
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
  const [issues, setIssues] = useState<Issue[]>([]);
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>([]);

  const addUser = (user: User) => setUsers([...users, user]);
  const updateUser = (userId: string, updates: Partial<User>) => {
    setUsers(users.map((u) => (u.id === userId ? { ...u, ...updates } : u)));
  };
  const deleteUser = (userId: string) => setUsers(users.filter((u) => u.id !== userId));

  const addDepartment = (dept: Department) => setDepartments([...departments, dept]);
  const updateDepartment = (deptId: string, updates: Partial<Department>) => {
    setDepartments(departments.map((d) => (d.id === deptId ? { ...d, ...updates } : d)));
  };
  const deleteDepartment = (deptId: string) => setDepartments(departments.filter((d) => d.id !== deptId));

  const addIssue = (issue: Issue) => setIssues([...issues, issue]);
  const updateIssue = (issueId: string, updates: Partial<Issue>) => {
    setIssues(issues.map((i) => (i.id === issueId ? { ...i, ...updates } : i)));
  };
  const deleteIssue = (issueId: string) => setIssues(issues.filter((i) => i.id !== issueId));

  const addWorkOrder = (workOrder: WorkOrder) => setWorkOrders([...workOrders, workOrder]);
  const updateWorkOrder = (workOrderId: string, updates: Partial<WorkOrder>) => {
    setWorkOrders(workOrders.map((wo) => (wo.id === workOrderId ? { ...wo, ...updates } : wo)));
  };
  const deleteWorkOrder = (workOrderId: string) => setWorkOrders(workOrders.filter((wo) => wo.id !== workOrderId));

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        users,
        addUser,
        updateUser,
        deleteUser,
        departments,
        addDepartment,
        updateDepartment,
        deleteDepartment,
        issues,
        addIssue,
        updateIssue,
        deleteIssue,
        workOrders,
        addWorkOrder,
        updateWorkOrder,
        deleteWorkOrder,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
