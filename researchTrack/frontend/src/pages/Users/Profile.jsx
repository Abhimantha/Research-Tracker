import { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import Loading from '../../components/Loading';
import Card, { CardBody, CardHeader } from '../../components/Card';
import { userService } from '../../api/userService';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { FiUser, FiMail, FiShield, FiCalendar } from 'react-icons/fi';

const Profile = () => {
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchUserInfo();
  }, []);

  const fetchUserInfo = async () => {
    try {
      const data = await userService.getCurrentUserInfo();
      setUserInfo(data);
    } catch (error) {
      toast.error('Failed to fetch user information');
    } finally {
      setLoading(false);
    }
  };

  const getRoleBadgeColor = (role) => {
    const colors = {
      ADMIN: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
      PI: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
      MEMBER: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
      VIEWER: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    };
    return colors[role] || 'bg-gray-100 text-gray-800';
  };

  if (loading) return <Loading fullScreen />;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Profile</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your account information
          </p>
        </div>

        {/* Profile Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                {userInfo?.fullName?.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {userInfo?.fullName}
                </h2>
                <span className={`inline-block mt-2 px-3 py-1 text-sm rounded-full ${getRoleBadgeColor(userInfo?.role)}`}>
                  {userInfo?.role}
                </span>
              </div>
            </div>
          </CardHeader>

          <CardBody>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Username */}
              <div className="flex items-start gap-3">
                <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                  <FiUser className="w-6 h-6 text-blue-600 dark:text-blue-300" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Username</p>
                  <p className="text-lg font-medium text-gray-900 dark:text-white">
                    {userInfo?.username}
                  </p>
                </div>
              </div>

              {/* Full Name */}
              <div className="flex items-start gap-3">
                <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
                  <FiMail className="w-6 h-6 text-purple-600 dark:text-purple-300" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Full Name</p>
                  <p className="text-lg font-medium text-gray-900 dark:text-white">
                    {userInfo?.fullName}
                  </p>
                </div>
              </div>

              {/* Role */}
              <div className="flex items-start gap-3">
                <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
                  <FiShield className="w-6 h-6 text-green-600 dark:text-green-300" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Role</p>
                  <p className="text-lg font-medium text-gray-900 dark:text-white">
                    {userInfo?.role}
                  </p>
                </div>
              </div>

              {/* Created At */}
              <div className="flex items-start gap-3">
                <div className="p-3 bg-orange-100 dark:bg-orange-900 rounded-lg">
                  <FiCalendar className="w-6 h-6 text-orange-600 dark:text-orange-300" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Member Since</p>
                  <p className="text-lg font-medium text-gray-900 dark:text-white">
                    {new Date(userInfo?.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Role Permissions */}
        <Card>
          <CardHeader>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
              Role Permissions
            </h3>
          </CardHeader>
          <CardBody>
            <div className="space-y-3">
              {userInfo?.role === 'ADMIN' && (
                <>
                  <PermissionItem text="Full system access" />
                  <PermissionItem text="Manage all users" />
                  <PermissionItem text="Create, edit, and delete any project" />
                  <PermissionItem text="Manage milestones and documents" />
                </>
              )}
              {userInfo?.role === 'PI' && (
                <>
                  <PermissionItem text="Create and manage own projects" />
                  <PermissionItem text="Assign members to projects" />
                  <PermissionItem text="Manage project milestones" />
                  <PermissionItem text="Upload and manage documents" />
                </>
              )}
              {userInfo?.role === 'MEMBER' && (
                <>
                  <PermissionItem text="View assigned projects" />
                  <PermissionItem text="Update milestone status" />
                  <PermissionItem text="Upload documents" />
                  <PermissionItem text="Comment on projects" />
                </>
              )}
              {userInfo?.role === 'VIEWER' && (
                <>
                  <PermissionItem text="View all projects (read-only)" />
                  <PermissionItem text="View milestones and documents" />
                  <PermissionItem text="No editing permissions" />
                </>
              )}
            </div>
          </CardBody>
        </Card>
      </div>
    </Layout>
  );
};

const PermissionItem = ({ text }) => (
  <div className="flex items-center gap-2">
    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
    <span className="text-gray-700 dark:text-gray-300">{text}</span>
  </div>
);

export default Profile;
