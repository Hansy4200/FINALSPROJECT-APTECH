import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navigation } from './components/Navigation';
import { Home } from './pages/Home';
import { DepartmentManagement } from './pages/DepartmentManagement';
import { IssueAssignment } from './pages/IssueAssignment';
import { WorkOrderManagement } from './pages/WorkOrderManagement';
import { AdminDashboard } from './pages/AdminDashboard';
import './App.css'

function App() {
  return (
    <AppProvider>
      <Router>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/departments" element={<DepartmentManagement />} />
          <Route path="/issues" element={<IssueAssignment />} />
          <Route path="/work-orders" element={<WorkOrderManagement />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;
