import { Navigate, useLocation } from 'react-router-dom';
import { authService } from '../services/authService';

export default function ProtectedRoute({ children, requireAdmin=false }){
  const user = authService.getCurrentUser();
  const loc = useLocation();
  if(!user){
    return <Navigate to="/login" state={{ from: loc.pathname + loc.search, msg: 'Please login to continue. You need to register first if you do not have an account.' }} replace />;
  }
  if(requireAdmin && user.role!=='admin'){
    return <Navigate to="/" replace />;
  }
  return children;
}
