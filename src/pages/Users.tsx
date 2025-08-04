import React, { useState } from 'react';
import styled from 'styled-components';
import UserForms from '../components/UserForms';
import { 
  Users as UsersIcon, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit, 
  Trash2, 
  Eye, 
  UserPlus,
  Mail,
  Phone,
  Calendar,
  Shield,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react';
import { User, UserFilter } from '../types/models';

const UsersContainer = styled.div`
  padding: 24px;
  background: #f8fafc;
  min-height: 100vh;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
`;

const AddButton = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  padding: 12px 24px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
  }
`;

const FiltersSection = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
`;

const FiltersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 20px;
`;

const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const FilterLabel = styled.label`
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
`;

const FilterInput = styled.input`
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 0.875rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const FilterSelect = styled.select`
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 0.875rem;
  background: white;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const FilterActions = styled.div`
  display: flex;
  gap: 12px;
  justify-content: flex-end;
`;

const FilterButton = styled.button<{ variant?: 'primary' | 'secondary' }>`
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid ${props => props.variant === 'primary' ? 'transparent' : '#d1d5db'};
  background: ${props => props.variant === 'primary' ? '#3b82f6' : 'white'};
  color: ${props => props.variant === 'primary' ? 'white' : '#374151'};

  &:hover {
    background: ${props => props.variant === 'primary' ? '#2563eb' : '#f9fafb'};
  }
`;

const UsersTable = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
`;

const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 60px 2fr 2fr 1fr 1fr 1fr 100px;
  gap: 16px;
  padding: 16px 24px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  font-weight: 600;
  font-size: 0.875rem;
  color: #374151;
`;

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 60px 2fr 2fr 1fr 1fr 1fr 100px;
  gap: 16px;
  padding: 16px 24px;
  border-bottom: 1px solid #f1f5f9;
  align-items: center;
  transition: all 0.3s ease;

  &:hover {
    background: #f8fafc;
  }

  &:last-child {
    border-bottom: none;
  }
`;

const TableCell = styled.div`
  font-size: 0.875rem;
  color: #374151;
`;

const UserAvatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 0.875rem;
`;

const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const UserName = styled.div`
  font-weight: 600;
  color: #1e293b;
`;

const UserEmail = styled.div`
  font-size: 0.75rem;
  color: #64748b;
`;

const StatusBadge = styled.div<{ status: string }>`
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
  text-align: center;
  background: ${props => {
    switch (props.status) {
      case 'active': return '#dcfce7';
      case 'inactive': return '#fef3c7';
      case 'suspended': return '#fee2e2';
      default: return '#f3f4f6';
    }
  }};
  color: ${props => {
    switch (props.status) {
      case 'active': return '#166534';
      case 'inactive': return '#92400e';
      case 'suspended': return '#991b1b';
      default: return '#374151';
    }
  }};
`;

const RoleBadge = styled.div<{ role: string }>`
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
  text-align: center;
  background: ${props => {
    switch (props.role) {
      case 'admin': return '#dbeafe';
      case 'moderator': return '#fef3c7';
      case 'user': return '#f3f4f6';
      default: return '#f3f4f6';
    }
  }};
  color: ${props => {
    switch (props.role) {
      case 'admin': return '#1e40af';
      case 'moderator': return '#92400e';
      case 'user': return '#374151';
      default: return '#374151';
    }
  }};
`;

const UserActions = styled.div`
  display: flex;
  gap: 8px;
`;

const ActionButton = styled.button`
  background: none;
  border: none;
  color: #64748b;
  cursor: pointer;
  padding: 8px;
  border-radius: 6px;
  transition: all 0.3s ease;

  &:hover {
    background: #f1f5f9;
    color: #374151;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
`;

const StatCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
`;

const StatHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
`;

const StatIcon = styled.div<{ color: string }>`
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: ${props => props.color};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
`;

const StatValue = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 4px;
`;

const StatLabel = styled.div`
  font-size: 0.875rem;
  color: #64748b;
`;

// Mock data
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Ahmed Hassan',
    email: 'ahmed.hassan@email.com',
    phone: '+1 234 567 8900',
    role: 'user',
    status: 'active',
    createdAt: new Date('2024-01-15'),
    lastLoginAt: new Date('2024-03-10'),
    preferences: {
      notifications: { email: true, push: true, sms: false },
      privacy: { profileVisibility: 'public', showEmail: true, showPhone: false },
      audio: { autoPlay: false, downloadQuality: 'medium' }
    },
    stats: {
      eventsAttended: 12,
      audioPlayed: 47,
      favorites: 8,
      totalPlayTime: 320,
      lastActivity: new Date('2024-03-10')
    }
  },
  {
    id: '2',
    name: 'Fatima Ali',
    email: 'fatima.ali@email.com',
    phone: '+1 234 567 8901',
    role: 'user',
    status: 'active',
    createdAt: new Date('2024-02-20'),
    lastLoginAt: new Date('2024-03-09'),
    preferences: {
      notifications: { email: true, push: false, sms: true },
      privacy: { profileVisibility: 'friends', showEmail: false, showPhone: true },
      audio: { autoPlay: true, downloadQuality: 'high' }
    },
    stats: {
      eventsAttended: 8,
      audioPlayed: 23,
      favorites: 5,
      totalPlayTime: 180,
      lastActivity: new Date('2024-03-09')
    }
  },
  {
    id: '3',
    name: 'Omar Khalil',
    email: 'omar.khalil@email.com',
    phone: '+1 234 567 8902',
    role: 'moderator',
    status: 'active',
    createdAt: new Date('2024-01-10'),
    lastLoginAt: new Date('2024-03-10'),
    preferences: {
      notifications: { email: true, push: true, sms: true },
      privacy: { profileVisibility: 'public', showEmail: true, showPhone: true },
      audio: { autoPlay: false, downloadQuality: 'low' }
    },
    stats: {
      eventsAttended: 25,
      audioPlayed: 89,
      favorites: 15,
      totalPlayTime: 650,
      lastActivity: new Date('2024-03-10')
    }
  },
  {
    id: '4',
    name: 'Aisha Rahman',
    email: 'aisha.rahman@email.com',
    phone: '+1 234 567 8903',
    role: 'user',
    status: 'inactive',
    createdAt: new Date('2024-03-01'),
    lastLoginAt: new Date('2024-03-05'),
    preferences: {
      notifications: { email: false, push: false, sms: false },
      privacy: { profileVisibility: 'private', showEmail: false, showPhone: false },
      audio: { autoPlay: false, downloadQuality: 'medium' }
    },
    stats: {
      eventsAttended: 3,
      audioPlayed: 12,
      favorites: 2,
      totalPlayTime: 45,
      lastActivity: new Date('2024-03-05')
    }
  },
  {
    id: '5',
    name: 'Yusuf Ahmed',
    email: 'yusuf.ahmed@email.com',
    phone: '+1 234 567 8904',
    role: 'user',
    status: 'suspended',
    createdAt: new Date('2024-02-15'),
    lastLoginAt: new Date('2024-03-08'),
    preferences: {
      notifications: { email: true, push: true, sms: false },
      privacy: { profileVisibility: 'public', showEmail: true, showPhone: true },
      audio: { autoPlay: true, downloadQuality: 'high' }
    },
    stats: {
      eventsAttended: 6,
      audioPlayed: 18,
      favorites: 3,
      totalPlayTime: 120,
      lastActivity: new Date('2024-03-08')
    }
  }
];

const Users: React.FC = () => {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [filters, setFilters] = useState<UserFilter>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<'add' | 'edit' | 'delete'>('add');
  const [selectedUser, setSelectedUser] = useState<User | undefined>(undefined);

  const filteredUsers = users.filter(user => {
    const matchesSearch = !searchQuery || 
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesRole = !filters.role || user.role === filters.role;
    const matchesStatus = !filters.status || user.status === filters.status;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const stats = {
    total: users.length,
    active: users.filter(u => u.status === 'active').length,
    inactive: users.filter(u => u.status === 'inactive').length,
    suspended: users.filter(u => u.status === 'suspended').length,
  };

  const handleStatusChange = (userId: string, newStatus: User['status']) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, status: newStatus } : user
    ));
  };

  const handleRoleChange = (userId: string, newRole: User['role']) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, role: newRole } : user
    ));
  };

  const handleAddUser = () => {
    setFormMode('add');
    setSelectedUser(undefined);
    setIsFormOpen(true);
  };

  const handleEditUser = (user: User) => {
    setFormMode('edit');
    setSelectedUser(user);
    setIsFormOpen(true);
  };

  const handleDeleteUser = (user: User) => {
    setFormMode('delete');
    setSelectedUser(user);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (data: any) => {
    if (formMode === 'add') {
      const newUser: User = {
        ...data,
        avatar: data.name.charAt(0).toUpperCase(),
        createdAt: new Date(),
        lastLoginAt: undefined,
        preferences: {
          notifications: { email: true, push: true, sms: false },
          privacy: { profileVisibility: 'public', showEmail: true, showPhone: false },
          audio: { autoPlay: false, downloadQuality: 'medium' }
        },
        stats: {
          eventsAttended: 0,
          audioPlayed: 0,
          favorites: 0,
          totalPlayTime: 0,
          lastActivity: new Date()
        }
      };
      setUsers([...users, newUser]);
    } else if (formMode === 'edit' && selectedUser) {
      setUsers(users.map(user => 
        user.id === selectedUser.id 
          ? { ...user, ...data, updatedAt: new Date() }
          : user
      ));
    } else if (formMode === 'delete' && selectedUser) {
      setUsers(users.filter(user => user.id !== selectedUser.id));
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  return (
    <UsersContainer>
      <Header>
        <Title>Users Management</Title>
        <AddButton onClick={handleAddUser}>
          <UserPlus size={20} />
          Add User
        </AddButton>
      </Header>

      <StatsGrid>
        <StatCard>
          <StatHeader>
            <StatIcon color="#3b82f6">
              <UsersIcon size={20} />
            </StatIcon>
            <div>
              <StatValue>{stats.total}</StatValue>
              <StatLabel>Total Users</StatLabel>
            </div>
          </StatHeader>
        </StatCard>
        <StatCard>
          <StatHeader>
            <StatIcon color="#10b981">
              <CheckCircle size={20} />
            </StatIcon>
            <div>
              <StatValue>{stats.active}</StatValue>
              <StatLabel>Active Users</StatLabel>
            </div>
          </StatHeader>
        </StatCard>
        <StatCard>
          <StatHeader>
            <StatIcon color="#f59e0b">
              <Clock size={20} />
            </StatIcon>
            <div>
              <StatValue>{stats.inactive}</StatValue>
              <StatLabel>Inactive Users</StatLabel>
            </div>
          </StatHeader>
        </StatCard>
        <StatCard>
          <StatHeader>
            <StatIcon color="#ef4444">
              <XCircle size={20} />
            </StatIcon>
            <div>
              <StatValue>{stats.suspended}</StatValue>
              <StatLabel>Suspended Users</StatLabel>
            </div>
          </StatHeader>
        </StatCard>
      </StatsGrid>

      <FiltersSection>
        <FiltersGrid>
          <FilterGroup>
            <FilterLabel>Search</FilterLabel>
            <FilterInput
              type="text"
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </FilterGroup>
          <FilterGroup>
            <FilterLabel>Role</FilterLabel>
            <FilterSelect
              value={filters.role || ''}
              onChange={(e) => setFilters({ ...filters, role: e.target.value as User['role'] || undefined })}
            >
              <option value="">All Roles</option>
              <option value="user">User</option>
              <option value="moderator">Moderator</option>
              <option value="admin">Admin</option>
            </FilterSelect>
          </FilterGroup>
          <FilterGroup>
            <FilterLabel>Status</FilterLabel>
            <FilterSelect
              value={filters.status || ''}
              onChange={(e) => setFilters({ ...filters, status: e.target.value as User['status'] || undefined })}
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="suspended">Suspended</option>
            </FilterSelect>
          </FilterGroup>
        </FiltersGrid>
        <FilterActions>
          <FilterButton onClick={() => setFilters({})}>
            Clear Filters
          </FilterButton>
          <FilterButton variant="primary">
            Apply Filters
          </FilterButton>
        </FilterActions>
      </FiltersSection>

      <UsersTable>
        <TableHeader>
          <div>Avatar</div>
          <div>User</div>
          <div>Contact</div>
          <div>Role</div>
          <div>Status</div>
          <div>Joined</div>
          <div>Actions</div>
        </TableHeader>
        {filteredUsers.map((user) => (
          <TableRow key={user.id}>
            <TableCell>
              <UserAvatar>
                {user.name.split(' ').map(n => n[0]).join('')}
              </UserAvatar>
            </TableCell>
            <TableCell>
              <UserInfo>
                <UserName>{user.name}</UserName>
                <UserEmail>{user.email}</UserEmail>
              </UserInfo>
            </TableCell>
            <TableCell>
              <UserInfo>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Mail size={12} />
                  {user.email}
                </div>
                {user.phone && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Phone size={12} />
                    {user.phone}
                  </div>
                )}
              </UserInfo>
            </TableCell>
            <TableCell>
              <RoleBadge role={user.role}>
                {user.role}
              </RoleBadge>
            </TableCell>
            <TableCell>
              <StatusBadge status={user.status}>
                {user.status}
              </StatusBadge>
            </TableCell>
            <TableCell>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Calendar size={12} />
                {formatDate(user.createdAt)}
              </div>
            </TableCell>
            <TableCell>
              <UserActions>
                <ActionButton onClick={() => handleEditUser(user)}>
                  <Edit size={14} />
                </ActionButton>
                <ActionButton onClick={() => handleDeleteUser(user)}>
                  <Trash2 size={14} />
                </ActionButton>
              </UserActions>
            </TableCell>
          </TableRow>
        ))}
      </UsersTable>

      <UserForms
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        user={selectedUser}
        mode={formMode}
      />
    </UsersContainer>
  );
};

export default Users; 