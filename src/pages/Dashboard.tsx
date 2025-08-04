import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { 
  Users, 
  Calendar, 
  DollarSign, 
  Play, 
  TrendingUp, 
  TrendingDown,
  Eye,
  Clock,
  Activity,
  AlertCircle,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { 
  DashboardData, 
  DashboardOverview, 
  RecentActivity, 
  QuickStats, 
  ChartData 
} from '../types/models';

// ============================================================================
// STYLED COMPONENTS
// ============================================================================

const DashboardContainer = styled.div`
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

const DateDisplay = styled.div`
  color: #64748b;
  font-size: 0.875rem;
`;

const OverviewGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
`;

const StatCard = styled.div<{ trend?: 'up' | 'down' | 'neutral' }>`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
`;

const StatHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

const StatIcon = styled.div<{ color: string }>`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: ${props => props.color};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
`;

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 8px;
`;

const StatLabel = styled.div`
  color: #64748b;
  font-size: 0.875rem;
  margin-bottom: 8px;
`;

const StatTrend = styled.div<{ trend: 'up' | 'down' | 'neutral' }>`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  color: ${props => {
    switch (props.trend) {
      case 'up': return '#10b981';
      case 'down': return '#ef4444';
      default: return '#64748b';
    }
  }};
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
  margin-bottom: 32px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const ChartSection = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
`;

const SectionTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const ChartContainer = styled.div`
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8fafc;
  border-radius: 8px;
  border: 2px dashed #cbd5e1;
  color: #64748b;
  font-size: 0.875rem;
`;

const ActivitySection = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
`;

const ActivityList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ActivityItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px;
  border-radius: 8px;
  background: #f8fafc;
  transition: all 0.3s ease;

  &:hover {
    background: #f1f5f9;
  }
`;

const ActivityIcon = styled.div<{ type: string }>`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 0.875rem;
  background: ${props => {
    switch (props.type) {
      case 'user_registered': return '#3b82f6';
      case 'event_created': return '#10b981';
      case 'booking_made': return '#f59e0b';
      case 'audio_uploaded': return '#8b5cf6';
      case 'news_published': return '#ef4444';
      default: return '#64748b';
    }
  }};
`;

const ActivityContent = styled.div`
  flex: 1;
`;

const ActivityTitle = styled.div`
  font-weight: 500;
  color: #1e293b;
  margin-bottom: 4px;
`;

const ActivityDescription = styled.div`
  font-size: 0.875rem;
  color: #64748b;
  margin-bottom: 4px;
`;

const ActivityTime = styled.div`
  font-size: 0.75rem;
  color: #94a3b8;
`;

const QuickStatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 32px;
`;

const QuickStatCard = styled.div`
  background: white;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
  text-align: center;
`;

const QuickStatValue = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 4px;
`;

const QuickStatLabel = styled.div`
  font-size: 0.875rem;
  color: #64748b;
`;

const AlertSection = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
  margin-bottom: 32px;
`;

const AlertList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const AlertItem = styled.div<{ type: 'warning' | 'error' | 'info' }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: 8px;
  background: ${props => {
    switch (props.type) {
      case 'warning': return '#fef3c7';
      case 'error': return '#fee2e2';
      case 'info': return '#dbeafe';
      default: return '#f8fafc';
    }
  }};
  border: 1px solid ${props => {
    switch (props.type) {
      case 'warning': return '#f59e0b';
      case 'error': return '#ef4444';
      case 'info': return '#3b82f6';
      default: return '#e2e8f0';
    }
  }};
`;

const AlertIcon = styled.div<{ type: 'warning' | 'error' | 'info' }>`
  color: ${props => {
    switch (props.type) {
      case 'warning': return '#d97706';
      case 'error': return '#dc2626';
      case 'info': return '#2563eb';
      default: return '#64748b';
    }
  }};
`;

const AlertText = styled.div`
  font-size: 0.875rem;
  color: #1e293b;
`;

// ============================================================================
// MOCK DATA
// ============================================================================

const mockDashboardData: DashboardData = {
  overview: {
    totalUsers: 1247,
    totalEvents: 89,
    totalRevenue: 45678,
    totalAudioPlays: 23456,
    growth: {
      users: 12.5,
      events: 8.3,
      revenue: 15.7,
      audio: 22.1,
    },
  },
  quickStats: {
    todayBookings: 23,
    todayRevenue: 1245,
    todayAudioPlays: 456,
    todayNewUsers: 8,
  },
  recentActivity: [
    {
      id: '1',
      type: 'user_registered',
      title: 'New User Registration',
      description: 'Ahmed Hassan registered as a new user',
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      userId: 'user-123',
      userName: 'Ahmed Hassan',
    },
    {
      id: '2',
      type: 'event_created',
      title: 'New Event Created',
      description: 'Islamic Conference 2024 event was created',
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      userId: 'admin-456',
      userName: 'Admin User',
    },
    {
      id: '3',
      type: 'booking_made',
      title: 'Event Booking',
      description: 'Booking confirmed for Islamic Conference 2024',
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      userId: 'user-789',
      userName: 'Fatima Ali',
    },
    {
      id: '4',
      type: 'audio_uploaded',
      title: 'Audio Upload',
      description: 'New Quran recitation track uploaded',
      timestamp: new Date(Date.now() - 45 * 60 * 1000),
      userId: 'admin-456',
      userName: 'Admin User',
    },
    {
      id: '5',
      type: 'news_published',
      title: 'News Published',
      description: 'Eid al-Fitr announcement published',
      timestamp: new Date(Date.now() - 60 * 60 * 1000),
      userId: 'admin-456',
      userName: 'Admin User',
    },
  ],
  charts: {
    userGrowth: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        label: 'Users',
        data: [850, 920, 1050, 1120, 1180, 1247],
        backgroundColor: '#3b82f6',
        borderColor: '#2563eb',
      }],
    },
    revenueTrend: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        label: 'Revenue',
        data: [32000, 35000, 38000, 42000, 44000, 45678],
        backgroundColor: '#10b981',
        borderColor: '#059669',
      }],
    },
    eventBookings: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{
        label: 'Bookings',
        data: [12, 19, 15, 25, 22, 18, 23],
        backgroundColor: '#f59e0b',
        borderColor: '#d97706',
      }],
    },
    audioPlays: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{
        label: 'Plays',
        data: [320, 450, 380, 520, 480, 390, 456],
        backgroundColor: '#8b5cf6',
        borderColor: '#7c3aed',
      }],
    },
  },
};

const mockAlerts = [
  {
    id: '1',
    type: 'warning' as const,
    message: 'Low storage space on audio server (15% remaining)',
  },
  {
    id: '2',
    type: 'info' as const,
    message: 'System maintenance scheduled for tomorrow at 2 AM',
  },
  {
    id: '3',
    type: 'error' as const,
    message: 'Payment gateway connection timeout - investigating',
  },
];

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
};

const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

const formatTimeAgo = (date: Date): string => {
  const now = new Date();
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
  
  if (diffInMinutes < 1) return 'Just now';
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h ago`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays}d ago`;
};

const getActivityIcon = (type: string) => {
  switch (type) {
    case 'user_registered': return <Users size={16} />;
    case 'event_created': return <Calendar size={16} />;
    case 'booking_made': return <DollarSign size={16} />;
    case 'audio_uploaded': return <Play size={16} />;
    case 'news_published': return <Eye size={16} />;
    default: return <Activity size={16} />;
  }
};

// ============================================================================
// DASHBOARD COMPONENT
// ============================================================================

const Dashboard: React.FC = () => {
  const [dashboardData, setDashboardData] = useState<DashboardData>(mockDashboardData);
  const [currentDate] = useState(new Date());

  useEffect(() => {
    // In a real app, you would fetch dashboard data here
    // fetchDashboardData().then(setDashboardData);
  }, []);

  const { overview, quickStats, recentActivity, charts } = dashboardData;

  return (
    <DashboardContainer>
      <Header>
        <Title>Dashboard</Title>
        <DateDisplay>
          {currentDate.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </DateDisplay>
      </Header>

      {/* Overview Stats */}
      <OverviewGrid>
        <StatCard>
          <StatHeader>
            <StatIcon color="#3b82f6">
              <Users size={24} />
            </StatIcon>
            <StatTrend trend={overview.growth.users > 0 ? 'up' : 'down'}>
              {overview.growth.users > 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              {Math.abs(overview.growth.users)}%
            </StatTrend>
          </StatHeader>
          <StatValue>{formatNumber(overview.totalUsers)}</StatValue>
          <StatLabel>Total Users</StatLabel>
        </StatCard>

        <StatCard>
          <StatHeader>
            <StatIcon color="#10b981">
              <Calendar size={24} />
            </StatIcon>
            <StatTrend trend={overview.growth.events > 0 ? 'up' : 'down'}>
              {overview.growth.events > 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              {Math.abs(overview.growth.events)}%
            </StatTrend>
          </StatHeader>
          <StatValue>{formatNumber(overview.totalEvents)}</StatValue>
          <StatLabel>Total Events</StatLabel>
        </StatCard>

        <StatCard>
          <StatHeader>
            <StatIcon color="#f59e0b">
              <DollarSign size={24} />
            </StatIcon>
            <StatTrend trend={overview.growth.revenue > 0 ? 'up' : 'down'}>
              {overview.growth.revenue > 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              {Math.abs(overview.growth.revenue)}%
            </StatTrend>
          </StatHeader>
          <StatValue>{formatCurrency(overview.totalRevenue)}</StatValue>
          <StatLabel>Total Revenue</StatLabel>
        </StatCard>

        <StatCard>
          <StatHeader>
            <StatIcon color="#8b5cf6">
              <Play size={24} />
            </StatIcon>
            <StatTrend trend={overview.growth.audio > 0 ? 'up' : 'down'}>
              {overview.growth.audio > 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              {Math.abs(overview.growth.audio)}%
            </StatTrend>
          </StatHeader>
          <StatValue>{formatNumber(overview.totalAudioPlays)}</StatValue>
          <StatLabel>Audio Plays</StatLabel>
        </StatCard>
      </OverviewGrid>

      {/* Quick Stats */}
      <QuickStatsGrid>
        <QuickStatCard>
          <QuickStatValue>{quickStats.todayBookings}</QuickStatValue>
          <QuickStatLabel>Today's Bookings</QuickStatLabel>
        </QuickStatCard>
        <QuickStatCard>
          <QuickStatValue>{formatCurrency(quickStats.todayRevenue)}</QuickStatValue>
          <QuickStatLabel>Today's Revenue</QuickStatLabel>
        </QuickStatCard>
        <QuickStatCard>
          <QuickStatValue>{formatNumber(quickStats.todayAudioPlays)}</QuickStatValue>
          <QuickStatLabel>Today's Audio Plays</QuickStatLabel>
        </QuickStatCard>
        <QuickStatCard>
          <QuickStatValue>{quickStats.todayNewUsers}</QuickStatValue>
          <QuickStatLabel>New Users Today</QuickStatLabel>
        </QuickStatCard>
      </QuickStatsGrid>

      {/* Alerts */}
      <AlertSection>
        <SectionTitle>
          <AlertCircle size={20} />
          System Alerts
        </SectionTitle>
        <AlertList>
          {mockAlerts.map((alert) => (
            <AlertItem key={alert.id} type={alert.type}>
              <AlertIcon type={alert.type}>
                {alert.type === 'warning' && <AlertCircle size={16} />}
                {alert.type === 'error' && <XCircle size={16} />}
                {alert.type === 'info' && <CheckCircle size={16} />}
              </AlertIcon>
              <AlertText>{alert.message}</AlertText>
            </AlertItem>
          ))}
        </AlertList>
      </AlertSection>

      {/* Charts and Activity */}
      <ContentGrid>
        <ChartSection>
          <SectionTitle>
            <TrendingUp size={20} />
            User Growth Trend
          </SectionTitle>
          <ChartContainer>
            Chart Component - User Growth (6 months)
          </ChartContainer>
        </ChartSection>

        <ActivitySection>
          <SectionTitle>
            <Clock size={20} />
            Recent Activity
          </SectionTitle>
          <ActivityList>
            {recentActivity.map((activity) => (
              <ActivityItem key={activity.id}>
                <ActivityIcon type={activity.type}>
                  {getActivityIcon(activity.type)}
                </ActivityIcon>
                <ActivityContent>
                  <ActivityTitle>{activity.title}</ActivityTitle>
                  <ActivityDescription>{activity.description}</ActivityDescription>
                  <ActivityTime>{formatTimeAgo(activity.timestamp)}</ActivityTime>
                </ActivityContent>
              </ActivityItem>
            ))}
          </ActivityList>
        </ActivitySection>
      </ContentGrid>

      {/* Additional Charts */}
      <ContentGrid>
        <ChartSection>
          <SectionTitle>
            <DollarSign size={20} />
            Revenue Trend
          </SectionTitle>
          <ChartContainer>
            Chart Component - Revenue Trend (6 months)
          </ChartContainer>
        </ChartSection>

        <ChartSection>
          <SectionTitle>
            <Calendar size={20} />
            Event Bookings (This Week)
          </SectionTitle>
          <ChartContainer>
            Chart Component - Weekly Bookings
          </ChartContainer>
        </ChartSection>
      </ContentGrid>

      <ContentGrid>
        <ChartSection>
          <SectionTitle>
            <Play size={20} />
            Audio Plays (This Week)
          </SectionTitle>
          <ChartContainer>
            Chart Component - Weekly Audio Plays
          </ChartContainer>
        </ChartSection>

        <ChartSection>
          <SectionTitle>
            <Activity size={20} />
            System Performance
          </SectionTitle>
          <ChartContainer>
            Chart Component - System Metrics
          </ChartContainer>
        </ChartSection>
      </ContentGrid>
    </DashboardContainer>
  );
};

export default Dashboard; 