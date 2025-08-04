import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  Newspaper, 
  Music, 
  Clock, 
  BarChart3, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const SidebarContainer = styled.div<{ isCollapsed: boolean }>`
  width: ${props => props.isCollapsed ? '80px' : '280px'};
  background: white;
  border-right: 1px solid #e2e8f0;
  transition: width 0.3s ease;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const SidebarHeader = styled.div`
  padding: 24px;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled.div<{ isCollapsed: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: ${props => props.isCollapsed ? '1.5rem' : '1.25rem'};
  font-weight: 700;
  color: #1e293b;
`;

const LogoText = styled.span<{ isCollapsed: boolean }>`
  display: ${props => props.isCollapsed ? 'none' : 'block'};
`;

const ToggleButton = styled.button`
  background: none;
  border: none;
  color: #64748b;
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  transition: all 0.3s ease;

  &:hover {
    background: #f1f5f9;
    color: #3b82f6;
  }
`;

const NavSection = styled.div`
  padding: 16px 0;
`;

const SectionTitle = styled.div<{ isCollapsed: boolean }>`
  padding: 0 24px 8px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  display: ${props => props.isCollapsed ? 'none' : 'block'};
`;

const NavList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const NavItem = styled.li``;

const NavLinkStyled = styled(NavLink)<{ isCollapsed: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  color: #64748b;
  text-decoration: none;
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    background: #f8fafc;
    color: #3b82f6;
  }

  &.active {
    background: #eff6ff;
    color: #3b82f6;
    border-right: 3px solid #3b82f6;

    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 3px;
      background: #3b82f6;
    }
  }

  span {
    display: ${props => props.isCollapsed ? 'none' : 'block'};
  }
`;

const NavIcon = styled.div`
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const SidebarFooter = styled.div`
  margin-top: auto;
  padding: 16px 24px;
  border-top: 1px solid #e2e8f0;
`;

const LogoutButton = styled.button<{ isCollapsed: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 12px;
  background: none;
  border: none;
  color: #ef4444;
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.3s ease;

  &:hover {
    background: #fef2f2;
  }

  span {
    display: ${props => props.isCollapsed ? 'none' : 'block'};
  }
`;

const UserInfo = styled.div<{ isCollapsed: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  margin-bottom: 8px;
  border-radius: 8px;
  background: #f8fafc;
  display: ${props => props.isCollapsed ? 'none' : 'flex'};
`;

const UserAvatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 0.875rem;
`;

const UserDetails = styled.div`
  flex: 1;
`;

const UserName = styled.div`
  font-size: 0.875rem;
  font-weight: 600;
  color: #1e293b;
`;

const UserRole = styled.div`
  font-size: 0.75rem;
  color: #64748b;
  text-transform: capitalize;
`;

const navigationItems = [
  {
    section: 'Main',
    items: [
      { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    ]
  },
  {
    section: 'Content',
    items: [
      { path: '/users', icon: Users, label: 'Users' },
      { path: '/events', icon: Calendar, label: 'Events' },
      { path: '/news', icon: Newspaper, label: 'News' },
      { path: '/audio', icon: Music, label: 'Audio' },
      { path: '/prayer-times', icon: Clock, label: 'Prayer Times' },
    ]
  },
  {
    section: 'Analytics',
    items: [
      { path: '/analytics', icon: BarChart3, label: 'Analytics' },
    ]
  },
  {
    section: 'Settings',
    items: [
      { path: '/settings', icon: Settings, label: 'Settings' },
    ]
  }
];

const Sidebar: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  return (
    <SidebarContainer isCollapsed={isCollapsed}>
      <SidebarHeader>
        <Logo isCollapsed={isCollapsed}>
          <span>🕌</span>
          <LogoText isCollapsed={isCollapsed}>Admin Panel</LogoText>
        </Logo>
        <ToggleButton onClick={() => setIsCollapsed(!isCollapsed)}>
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </ToggleButton>
      </SidebarHeader>

      <NavSection>
        {navigationItems.map((section) => (
          <div key={section.section}>
            <SectionTitle isCollapsed={isCollapsed}>
              {section.section}
            </SectionTitle>
            <NavList>
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavItem key={item.path}>
                    <NavLinkStyled 
                      to={item.path} 
                      isCollapsed={isCollapsed}
                      className={location.pathname === item.path ? 'active' : ''}
                    >
                      <NavIcon>
                        <Icon size={20} />
                      </NavIcon>
                      <span>{item.label}</span>
                    </NavLinkStyled>
                  </NavItem>
                );
              })}
            </NavList>
          </div>
        ))}
      </NavSection>

      <SidebarFooter>
        {user && (
          <UserInfo isCollapsed={isCollapsed}>
            <UserAvatar>{user.avatar}</UserAvatar>
            <UserDetails>
              <UserName>{user.name}</UserName>
              <UserRole>{user.role}</UserRole>
            </UserDetails>
          </UserInfo>
        )}
        
        <LogoutButton 
          onClick={logout} 
          isCollapsed={isCollapsed}
        >
          <NavIcon>
            <LogOut size={20} />
          </NavIcon>
          <span>Logout</span>
        </LogoutButton>
      </SidebarFooter>
    </SidebarContainer>
  );
};

export default Sidebar; 