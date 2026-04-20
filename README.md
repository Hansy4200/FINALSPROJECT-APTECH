# 📋 Management System - Department & Issue Work Order Management

A comprehensive, full-featured management system for handling departments, issues, work orders, and user role-based access control. Built with React 19, TypeScript, and Vite.

## 🎯 Features Overview

### Department/Agency Management (CRUD)
- ✅ Create new departments with manager assignments
- ✅ View all departments in organized table format
- ✅ Update department information and contacts
- ✅ Delete departments from the system

### Issue Assignment & Work Order Management (CRUD)
- ✅ Report and track issues with priority levels
- ✅ View all issues with assignment status
- ✅ Update issue status and priority
- ✅ Assign issues to departments and personnel
- ✅ Generate work orders from issues
- ✅ Track progress with notes and dates

### Work Order System (CRUD)
- ✅ Create work orders with full assignment details
- ✅ Monitor all active work orders
- ✅ Update progress, notes, and completion dates
- ✅ Cancel or archive completed work orders
- ✅ Priority-based work order management

### Admin Dashboard with Role-Based Access
- ✅ User management (Create, Read, Update, Delete)
- ✅ 4-Tier Role System:
  - **Admin**: Full system access
  - **Manager**: Work order & issue assignment access
  - **Staff**: View assigned work orders
  - **Viewer**: Read-only access
- ✅ Permission-based UI and operations
- ✅ User switching for testing

## 🚀 Quick Start

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser

### Production Build
```bash
npm run build
```

## 📊 Dashboard & Statistics

The Home page displays:
- **Total Issues** with open count
- **Active Work Orders** with in-progress count
- **Department Count**
- **Completed Work Orders**
- Recent issues list
- Active work orders list

## 🔐 Role-Based Access Control

| Role | Departments | Issues | Work Orders | Users | Admin |
|------|:-----------:|:------:|:-----------:|:-----:|:-----:|
| Admin | ✅ | ✅ | ✅ | ✅ | ✅ |
| Manager | 🔍 | ✅ | ✅ | 🔍 | ❌ |
| Staff | 🔍 | ✅ | 🔍 | 🔍 | ❌ |
| Viewer | 🔍 | 🔍 | 🔍 | 🔍 | ❌ |

✅ = Full CRUD | 🔍 = Read-only | ❌ = No access

## 📁 Project Structure

```
src/
├── components/
│   └── Navigation.tsx              # Navigation bar
├── context/
│   └── AppContext.tsx              # Global state management
├── hooks/
│   └── useAppContext.ts            # Context hook
├── pages/
│   ├── Home.tsx                    # Dashboard
│   ├── DepartmentManagement.tsx    # Department CRUD
│   ├── IssueAssignment.tsx         # Issue tracking
│   ├── WorkOrderManagement.tsx     # Work order CRUD
│   └── AdminDashboard.tsx          # Admin panel
├── styles/
│   ├── Navigation.css
│   ├── Management.css
│   └── Home.css
├── types/
│   └── index.ts                    # TypeScript definitions
└── App.tsx                         # Main app with routing
```

## 🎨 UI Features

- **Gradient Headers**: Modern gradient design
- **Badge System**: Color-coded priority and status
- **Responsive Tables**: Easy-to-read data display
- **Form Validation**: Required field validation
- **Status Indicators**: Visual status representations
- **Confirmation Dialogs**: Safe delete operations
- **User Badge**: Current logged-in user display

## 📝 Data Models

### User
- ID, Name, Email, Role, Department, Created Date

### Department  
- ID, Name, Description, Manager, Contact Email, Created Date

### Issue
- ID, Title, Description, Status, Priority, Reported By, Date

### Work Order
- ID, Issue ID, Assigned To, Department, Status, Priority, Progress Notes, Dates

## 🔄 Workflow Examples

### Report and Track an Issue
1. Go to **Issues** page
2. Click **"Report New Issue"**
3. Fill in issue details
4. View issue in the table
5. Edit or update status

### Create a Work Order
1. Report an issue first
2. Go to **Work Orders** page
3. Click **"Create Work Order"**
4. Select the issue
5. Assign to personnel/department
6. Set priority and dates
7. Track progress

### Manage Users (Admin Only)
1. Go to **Admin** page
2. Click **"Add User"**
3. Enter user details
4. Select role
5. Edit or delete users
6. Switch users to test roles

## 🛠 Technologies

- **React 19** - Modern UI library
- **TypeScript** - Type safety
- **React Router 7** - SPA routing
- **Vite** - Lightning-fast build tool
- **CSS3** - Modern styling

## 📖 Documentation

- **[PROJECT_DOCS.md](PROJECT_DOCS.md)** - Comprehensive technical documentation
- **[QUICK_START.md](QUICK_START.md)** - Step-by-step usage guide
- **[IMPLEMENTATION.md](IMPLEMENTATION.md)** - Implementation details and file structure

## 🎓 Default Test Data

The application comes pre-loaded with:
- **Admin User** (admin@example.com) - Full access for testing
- **Public Works Department** - Sample department
- Ready-to-use sample data for all features

## 💡 Key Highlights

✨ **Complete CRUD Operations** - All entities fully supported
✨ **Type-Safe** - Full TypeScript implementation
✨ **State Management** - Context API for global state
✨ **No Backend Required** - Works standalone
✨ **User Testing** - Switch between roles easily
✨ **Modern UI** - Beautiful gradient design
✨ **Responsive** - Works on different screen sizes
✨ **Production Ready** - Clean, maintainable code

## 🔄 Workflow States

### Issue Status Flow
Open → Assigned → In Progress → Resolved → Closed

### Work Order Status Flow
Pending → Assigned → In Progress → Completed / Cancelled

### Priority Levels
🔴 Critical | 🟠 High | 🔵 Medium | 🟢 Low

## 📱 Component Hierarchy

```
App (with Router)
├── Navigation
└── Routes
    ├── Home
    ├── DepartmentManagement
    ├── IssueAssignment
    ├── WorkOrderManagement
    └── AdminDashboard
```

## 🔑 Key Features by Page

### Home
- Dashboard statistics
- Recent issues feed
- Active work orders list
- User selection interface

### Departments
- Create/Edit/Delete departments
- Manager assignment
- Contact information tracking

### Issues
- Report new issues
- Track issue status
- View assignments count
- Priority management

### Work Orders
- Assign issues to personnel
- Department selection
- Progress tracking
- Date management
- Status workflow

### Admin
- User management
- Role assignment
- Permission reference
- User switching

## 🎯 Testing Tips

1. **Start as Admin** - Full feature access
2. **Create Sample Data** - Add departments, issues, work orders
3. **Switch Users** - Test different roles
4. **Test Permissions** - Observe role-based restrictions
5. **Update Records** - Practice CRUD operations

## 📈 Scalability

Ready for enhancement with:
- Backend API integration
- Database persistence
- User authentication
- Email notifications
- Advanced reporting
- Real-time updates

## 📄 License

This project is part of a finals project for educational purposes.

---

## Getting Help

### Quick Setup Issues?
See **[QUICK_START.md](QUICK_START.md)** for step-by-step instructions

### Need Technical Details?
Check **[PROJECT_DOCS.md](PROJECT_DOCS.md)** for comprehensive documentation

### Implementation Questions?
Review **[IMPLEMENTATION.md](IMPLEMENTATION.md)** for architecture details

---

**Version**: 1.0.0  
**Status**: ✅ Complete - All requirements implemented  
**Built with**: React 19 + TypeScript + Vite

**Happy managing!** 📋✅

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
