import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ProtectedRoutes from './helpers/ProtectedRoutes';
import { useSelector } from 'react-redux';
import { RootState } from './libs/state/store';
import { Role } from './types/auth/type';
import SystemLayout from './layouts/SystemLayout';
import HomePage from './pages/HomePage';

const App = () => {
  const allowedRoles = ['SUPER_ADMIN'] as Role[];
  // const allowedRoles = useSelector((state: RootState) => state.auth.roles as Role[]);

  return (
    <BrowserRouter>
      <div className='App'>
        <ProtectedRoutes
          isAuthenticated={true}
          allowedRoles={allowedRoles}
        />
      </div>
    </BrowserRouter>
  );
};

export default App;
