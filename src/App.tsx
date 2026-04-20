import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navigation } from './components/Navigation';
import { DepartmentManagement } from './pages/DepartmentManagement';
import './App.css'

function App() {
  return (
    <AppProvider>
      <Router>
        <Navigation />
        <Routes>
          <Route path="/" element={<DepartmentManagement />} />
          <Route path="/departments" element={<DepartmentManagement />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;
