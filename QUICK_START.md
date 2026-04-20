# Management System - Quick Start Guide

## Installation & Setup

### Step 1: Install Dependencies
```bash
npm install
```

This will install all required packages including:
- React 19
- React Router 7
- TypeScript
- Vite

### Step 2: Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in terminal)

### Step 3: Build for Production
```bash
npm run build
```

## Application Workflow

### First Time Usage
1. When you open the app, you'll see the dashboard with user selection
2. Click on a user (default: "Admin User") to log in
3. The navbar will show the currently logged-in user
4. Navigate using the menu bar

### Typical Workflows

#### Report an Issue
1. Go to **Issues** page
2. Click **"Report New Issue"**
3. Fill in the form:
   - Issue Title
   - Description
   - Reported By (your name)
   - Priority (Low/Medium/High/Critical)
4. Click **"Report Issue"**

#### Create a Work Order
1. Go to **Work Orders** page
2. Click **"Create Work Order"**
3. Select an issue to assign
4. Select personnel to assign to
5. Select department
6. Set priority and status
7. Set estimated completion date
8. Click **"Create"**

#### Manage Departments
1. Go to **Departments** page
2. Click **"Add Department"**
3. Fill in department details
4. Click **"Create"**
5. Edit or delete departments from the table

#### User Management (Admin Only)
1. Go to **Admin** page
2. Click **"Add User"** (only visible if logged in as Admin)
3. Fill in user details and select role
4. Click **"Create"**
5. View all users and manage their roles

### Features by Role

**Admin User:**
- ✅ View and edit all sections
- ✅ Create/edit/delete users
- ✅ Manage departments
- ✅ Create and manage work orders
- ✅ Report issues

**Manager:**
- ✅ Create and manage work orders
- ✅ Assign issues to staff
- ✅ View department assignments
- ✅ Report issues
- ❌ Cannot manage users

**Staff:**
- ✅ View assigned work orders
- ✅ Update progress notes
- ✅ Report issues
- ❌ Cannot create work orders
- ❌ Cannot manage users or departments

**Viewer:**
- ✅ View-only access to all sections
- ❌ Cannot create or edit anything

## Key Sections

### Dashboard (Home)
- Shows statistics: Total Issues, Work Orders, Departments, Completed Work
- Lists recent issues and active work orders
- User selection if not logged in

### Departments
- Full CRUD for departments
- Manager assignment
- Contact information

### Issues
- Report new issues
- Track issue status
- View assignment count
- Priority indicators

### Work Orders
- Assign issues to personnel
- Track progress
- Update completion status
- Priority badges

### Admin Dashboard
- User management
- Role assignment
- Current user information
- Role permissions reference

## Data Entry Tips

1. **Use meaningful titles**: Make issues and departments clearly identifiable
2. **Set appropriate priorities**: Use Critical for urgent items
3. **Add progress notes**: Keep work order notes updated
4. **Update status regularly**: Track work order progress
5. **Assign correct personnel**: Ensure work orders go to the right people

## Common Actions

### Edit a Record
1. Find the record in the table
2. Click the **"Edit"** button
3. Modify the information
4. Click **"Update"**

### Delete a Record
1. Find the record in the table
2. Click the **"Delete"** button
3. Confirm the deletion

### Switch Users
1. Go to **Admin** page
2. Click **"Switch"** next to a user
3. The navbar shows your new user and role

### View Details
- Hover over any badge to see color-coded priority/status
- Status colors indicate urgency (red=critical, yellow=high, blue=medium, green=low)

## Troubleshooting

**Issue: Page not loading?**
- Make sure you've selected a user first
- Check the browser console for errors
- Refresh the page

**Issue: Can't create something?**
- Check your user role has permission
- Fill in all required fields (marked with *)
- Check that referenced items exist (e.g., select an issue before creating work order)

**Issue: Data disappeared?**
- Data is stored in memory (browser session)
- Refreshing the page will reset the data
- For persistence, use the production build with a backend

## Next Steps

1. Explore each section with different users
2. Create sample data to test workflows
3. Switch between users to see role-based differences
4. Read PROJECT_DOCS.md for technical details

---

**Happy managing!** 📋✅
