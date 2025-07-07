
import './App.scss';

// react router dom
import {
  BrowserRouter, 
  Routes,
  Route
} from "react-router-dom";


import { AuthProvider } from './context/AuthContext';     
import { SidebarProvider } from './context/sidebarContext'; 
import { MealProvider } from './context/mealContext';     

// pages 
import { Home, MealDetails, Error, Category } from "./pages/index"; 
import SignupPage from './pages/Auth/SignupPage';     
import LoginPage from './pages/Auth/LoginPage';       


// components
import Header from "./components/Header/Header";
import Sidebar from "./components/Sidebar/Sidebar";
import ProfilePage from './pages/ProfilePage'; 

function App() {
  return (
    <BrowserRouter> 
      <AuthProvider>
        <SidebarProvider>
          <MealProvider>

            <Header />
            <Sidebar />
           
            <Routes>
              
              <Route path="/" element={<Home />} />
              <Route path="/meal/:id" element={<MealDetails />} />
              <Route path="/meal/category/:name" element={<Category />} />

              
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/profile" element={<ProfilePage />} /> 

              <Route path="*" element={<Error />} />
            </Routes>

          </MealProvider>
        </SidebarProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;