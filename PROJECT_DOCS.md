# Management System - Department & Issue Work Order Management

A comprehensive management system built with React, TypeScript, and Vite for handling department management, issue assignment, work order tracking, and user role-based access control.

## Features

### 1. **Department/Agency Management**
- **Create**: Add new departments with manager and contact information
- **Read**: View all departments and their details
- **Update**: Edit department information
- **Delete**: Remove departments from the system

### 2. **Issue Assignment & Work Order Management**
- **Create**: Report new issues with priority levels
- **Read**: View all active issues and their assignments
- **Update**: Modify issue status, priority, and assignment details
- **Delete**: Remove or archive issues

### 3. **Work Order System**
- **Create**: Generate work orders by assigning issues to departments/personnel
- **Read**: Monitor all work orders and their progress
- **Update**: Track progress, update completion dates, and add notes
- **Delete**: Cancel or archive completed work orders

### 4. **Admin Dashboard**
- **User Management**: Create, edit, and manage users
- **Role-Based Access Control**: 4 role levels with specific permissions
  - **Admin**: Full system access
  - **Manager**: Create/update work orders, assign issues
  - **Staff**: View and update assigned work orders
  - **Viewer**: Read-only access
- **Role Permissions**: Clear role hierarchy with defined permissions

## User Roles & Permissions

| Role | Permissions |
|------|-------------|
| **Admin** | Full system access - manage users, departments, issues, work orders, and view reports |
| **Manager** | Create/update work orders, assign issues to staff, view department assignments |
| **Staff** | View assigned work orders, update progress notes, submit reports |
| **Viewer** | Read-only access to view issues, assignments, and reports |

## Project Structure

```
src/
├── components/
│   └── Navigation.tsx          # Navigation bar component
├── context/
│   └── AppContext.tsx          # Global state management
├── hooks/
│   └── useAppContext.ts        # Custom hook for context
├── pages/
│   ├── Home.tsx                # Dashboard homepage
│   ├── DepartmentManagement.tsx # Department CRUD operations
│   ├── IssueAssignment.tsx      # Issue tracking and assignment
│   ├── WorkOrderManagement.tsx  # Work order management
│   └── AdminDashboard.tsx       # Admin user and role management
├── styles/
│   ├── Navigation.css           # Navigation styling
│   ├── Management.css           # Management pages styling
│   └── Home.css                 # Home page styling
├── types/
│   └── index.ts                 # TypeScript type definitions
├── App.tsx                      # Main app component with routing
├── index.css                    # Global styles
└── main.tsx                     # React entry point
```

## Data Models

### User
```typescript
interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string;
  createdAt: Date;
}
```

### Department
```typescript
interface Department {
  id: string;
  name: string;
  description: string;
  manager: string;
  contactEmail: string;
  createdAt: Date;
}
```

### Issue
```typescript
interface Issue {
  id: string;
  title: string;
  description: string;
  status: IssueStatus;
  priority: IssuePriority;
  reportedBy: string;
  reportedDate: Date;
  department?: string;
}
```

### WorkOrder
```typescript
interface WorkOrder {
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
```

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

## Usage

### Navigation
The application features a sticky navigation bar with links to:
- Home (Dashboard)
- Departments
- Issues
- Work Orders
- Admin Dashboard

### Getting Started
1. Select a user from the home page (default users: Admin User)
2. Navigate to different sections using the navigation bar
3. Use the "Add/Create" buttons to add new records
4. Tables show all records with Edit and Delete actions
5. Admin Dashboard allows user role management

### Department Management
- Click "Add Department" to create new departments
- View all departments in a table format
- Edit department details or delete departments
- Track department managers and contact information

### Issue Assignment
- Report new issues with title, description, and priority
- Track issue status (Open, Assigned, In Progress, Resolved, Closed)
- View all reported issues and their assignment count
- Update issue status and details

### Work Order Management
- Create work orders by assigning issues to personnel/departments
- Track work order progress with notes
- Update completion dates and status
- View estimated and actual completion dates
- Priority-based sorting and filtering

### Admin Dashboard
- Switch between different users
- Create new users with specific roles
- Edit user roles and department assignments
- View role permissions and hierarchy
- Delete users (admin only)

## Features Highlights

✅ **State Management**: Context API for global state management
✅ **Type Safety**: Full TypeScript support with comprehensive types
✅ **Responsive Design**: Clean, modern UI with responsive layout
✅ **CRUD Operations**: Complete Create, Read, Update, Delete for all entities
✅ **Role-Based Access**: Permission-based UI and operations
✅ **Real-time Updates**: Instant feedback on data changes
✅ **Modern UI**: Gradient headers, badge system, and smooth transitions
✅ **Data Validation**: Form validation and error handling

## Technologies Used

- **React 19**: UI library
- **TypeScript**: Type safety
- **React Router 7**: Routing and navigation
- **Vite**: Fast build tool and dev server
- **CSS3**: Styling with gradients and transitions

## Future Enhancements

- Backend API integration
- Database persistence
- Advanced filtering and search
- Export to PDF/CSV
- Email notifications
- User authentication
- Audit logs
- Advanced reporting
- Mobile app version
- Real-time collaboration

## License

This project is part of a finals project for educational purposes.

---

**Note**: This is a frontend demonstration. For production use, integrate with a backend API for data persistence and security.
