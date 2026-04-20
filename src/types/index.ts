// User Roles and Access Control
export type UserRole = 'admin' | 'manager' | 'staff' | 'viewer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string;
  createdAt: Date;
}

// Department/Agency Management
export interface Department {
  id: string;
  name: string;
  description: string;
  manager: string;
  contactEmail: string;
  createdAt: Date;
}

// Issue Management
export type IssueStatus = 'open' | 'assigned' | 'in-progress' | 'resolved' | 'closed';
export type IssuePriority = 'low' | 'medium' | 'high' | 'critical';

export interface Issue {
  id: string;
  title: string;
  description: string;
  status: IssueStatus;
  priority: IssuePriority;
  reportedBy: string;
  reportedDate: Date;
  department?: string;
}

// Work Order Management
export type WorkOrderStatus = 'pending' | 'assigned' | 'in-progress' | 'completed' | 'cancelled' | 'archived';

export interface WorkOrder {
  id: string;
  issueId: string;
  assignedTo: string;
  assignedBy: string;
  department: string;
  status: WorkOrderStatus;
  priority: IssuePriority;
  progressNotes: string;
  estimatedCompletionDate: Date;
  actualCompletionDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Assignment Details
export interface Assignment {
  id: string;
  workOrderId: string;
  issueId: string;
  assignedPersonnel: string;
  assignmentDate: Date;
  targetResolutionDate: Date;
  progressPercentage: number;
  notes: string[];
  status: WorkOrderStatus;
}
