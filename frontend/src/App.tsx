import React from 'react'; //TS6133
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './styles/theme'; // Import our custom theme

// Import actual page components
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import ProtectedRoute from './components/ProtectedRoute';


function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline /> {/* Apply global CSS resets and theme background */}
      <div className="App">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          {/* Protected Routes */}
          <Route path="/" element={<ProtectedRoute />}>
            <Route index element={<HomePage />} />
            {/* Add other protected routes here later */}
          </Route>
        </Routes>
      </div>
    </ThemeProvider>
  );
}

export default App;

