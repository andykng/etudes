import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PrivateRoute, AdminRoute } from './components/PrivateRoute';

import { HomePage } from './pages/HomePage';
import { RegisterPage } from './pages/RegisterPage';
import { LoginPage } from './pages/LoginPage';
import { EmailVerificationPage } from './pages/EmailVerificationPage';
import { DashboardPage } from './pages/DashboardPage';
import { FormationsPage } from './pages/FormationsPage';
import { CalendrierPage } from './pages/CalendrierPage';
import { BudgetPage } from './pages/BudgetPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/inscription" element={<RegisterPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/verification" element={<EmailVerificationPage />} />
              <Route path="/formations" element={<FormationsPage />} />
              <Route path="/calendrier" element={<CalendrierPage />} />
              <Route path="/budget" element={<BudgetPage />} />
              <Route path="/contact" element={<ContactPage />} />
              
              <Route
                path="/tableau-de-bord"
                element={
                  <PrivateRoute>
                    <DashboardPage />
                  </PrivateRoute>
                }
              />

              <Route
                path="/admin"
                element={
                  <AdminRoute>
                    <AdminPage />
                  </AdminRoute>
                }
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
