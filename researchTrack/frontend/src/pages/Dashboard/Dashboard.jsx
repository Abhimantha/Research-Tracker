import { useAuth } from '../../context/AuthContext';
import AdminDashboard from './AdminDashboard';
import UserDashboard from './UserDashboard';

const Dashboard = () => {
  const { user } = useAuth();

  // Route to role-specific dashboard
  if (user?.role === 'ADMIN') {
    return <AdminDashboard />;
  }

  // For PI, MEMBER, and VIEWER roles, show user dashboard
  return <UserDashboard />;
};

export default Dashboard;
