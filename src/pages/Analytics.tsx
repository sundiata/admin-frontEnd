import React, { useState } from 'react';
import styled from 'styled-components';
import { 
  TrendingUp, 
  Users, 
  Calendar, 
  FileText, 
  Music, 
  Clock,
  Eye,
  Download,
  Heart,
  Star,
  Activity,
  BarChart3,
  PieChart,
  LineChart,
  Filter,
  Download as DownloadIcon,
  RefreshCw,
  Calendar as CalendarIcon,
  Globe,
  MapPin,
  Smartphone,
  Monitor,
  Tablet
} from 'lucide-react';
// Local types for Analytics component
interface AnalyticsData {
  overview: {
    totalUsers: number;
    activeUsers: number;
    totalEvents: number;
    totalNews: number;
    totalAudio: number;
    totalPrayerTimes: number;
  };
  trends: {
    userGrowth: number;
    eventEngagement: number;
    contentViews: number;
    audioDownloads: number;
  };
  userAnalytics: {
    newUsers: number;
    returningUsers: number;
    userRetention: number;
    averageSessionDuration: number;
    deviceUsage: {
      mobile: number;
      desktop: number;
      tablet: number;
    };
  };
  contentAnalytics: {
    mostViewedContent: string;
    topEvent: string;
    popularNews: string;
    trendingAudio: string;
  };
  performanceMetrics: {
    pageLoadTime: number;
    serverResponseTime: number;
    errorRate: number;
    uptime: number;
  };
}

const AnalyticsContainer = styled.div`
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

const HeaderActions = styled.div`
  display: flex;
  gap: 12px;
`;

const ActionButton = styled.button<{ variant?: 'primary' | 'secondary' }>`
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid ${props => props.variant === 'primary' ? 'transparent' : '#d1d5db'};
  background: ${props => props.variant === 'primary' ? '#3b82f6' : 'white'};
  color: ${props => props.variant === 'primary' ? 'white' : '#374151'};
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    background: ${props => props.variant === 'primary' ? '#2563eb' : '#f9fafb'};
  }
`;

const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 32px;
`;

const MetricCard = styled.div<{ trend?: 'up' | 'down' | 'neutral' }>`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: ${props => {
      switch (props.trend) {
        case 'up': return 'linear-gradient(90deg, #10b981, #059669)';
        case 'down': return 'linear-gradient(90deg, #ef4444, #dc2626)';
        default: return 'linear-gradient(90deg, #6b7280, #4b5563)';
      }
    }};
  }
`;

const MetricHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
`;

const MetricIcon = styled.div<{ color: string }>`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: ${props => props.color};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
`;

const MetricValue = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 8px;
`;

const MetricLabel = styled.div`
  font-size: 0.875rem;
  color: #64748b;
  margin-bottom: 12px;
`;

const MetricTrend = styled.div<{ trend: 'up' | 'down' | 'neutral' }>`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  color: ${props => {
    switch (props.trend) {
      case 'up': return '#10b981';
      case 'down': return '#ef4444';
      default: return '#6b7280';
    }
  }};
`;

const ChartSection = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
`;

const ChartHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

const ChartTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
`;

const ChartFilters = styled.div`
  display: flex;
  gap: 12px;
`;

const FilterSelect = styled.select`
  padding: 6px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.875rem;
  background: white;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const ChartPlaceholder = styled.div`
  height: 300px;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #64748b;
  font-size: 1.125rem;
  font-weight: 500;
  border: 2px dashed #cbd5e1;
`;

const ChartGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 24px;
  margin-bottom: 24px;
`;

const ChartCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
`;

const ChartCardTitle = styled.h4`
  font-size: 1rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 16px 0;
`;

const DataTable = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
`;

const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
  gap: 16px;
  padding: 16px 20px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  font-weight: 600;
  font-size: 0.875rem;
  color: #374151;
`;

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
  gap: 16px;
  padding: 16px 20px;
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

const Badge = styled.div<{ variant: 'success' | 'warning' | 'danger' | 'info' }>`
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
  background: ${props => {
    switch (props.variant) {
      case 'success': return '#dcfce7';
      case 'warning': return '#fef3c7';
      case 'danger': return '#fee2e2';
      default: return '#dbeafe';
    }
  }};
  color: ${props => {
    switch (props.variant) {
      case 'success': return '#166534';
      case 'warning': return '#92400e';
      case 'danger': return '#991b1b';
      default: return '#1e40af';
    }
  }};
`;

const InsightsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 24px;
`;

const InsightCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
`;

const InsightHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
`;

const InsightIcon = styled.div<{ color: string }>`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: ${props => props.color};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
`;

const InsightTitle = styled.h4`
  font-size: 1rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
`;

const InsightText = styled.p`
  font-size: 0.875rem;
  color: #64748b;
  line-height: 1.5;
  margin: 0;
`;

// Mock data
const mockAnalytics: AnalyticsData = {
  overview: {
    totalUsers: 15420,
    activeUsers: 8920,
    totalEvents: 156,
    totalNews: 89,
    totalAudio: 234,
    totalPrayerTimes: 45
  },
  trends: {
    userGrowth: 12.5,
    eventEngagement: 8.3,
    contentViews: 15.7,
    audioDownloads: 22.1
  },
  userAnalytics: {
    newUsers: 1234,
    returningUsers: 7686,
    userRetention: 78.5,
    averageSessionDuration: 24.5,
    deviceUsage: {
      mobile: 65.2,
      desktop: 28.7,
      tablet: 6.1
    }
  },
  contentAnalytics: {
    mostViewedContent: 'Daily Adhan Collection',
    topEvent: 'Ramadan Iftar Gathering',
    popularNews: 'New Mosque Opening Announcement',
    trendingAudio: 'Quran Recitation - Juz Amma'
  },
  performanceMetrics: {
    pageLoadTime: 2.3,
    serverResponseTime: 180,
    errorRate: 0.8,
    uptime: 99.9
  }
};

const Analytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState('30d');
  const [chartType, setChartType] = useState('line');

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toLocaleString();
  };

  const formatPercentage = (num: number) => {
    return num.toFixed(1) + '%';
  };

  return (
    <AnalyticsContainer>
      <Header>
        <Title>Analytics Dashboard</Title>
        <HeaderActions>
          <ActionButton>
            <RefreshCw size={16} />
            Refresh
          </ActionButton>
          <ActionButton variant="primary">
            <DownloadIcon size={16} />
            Export Report
          </ActionButton>
        </HeaderActions>
      </Header>

      <MetricsGrid>
        <MetricCard trend="up">
          <MetricHeader>
            <MetricIcon color="#3b82f6">
              <Users size={24} />
            </MetricIcon>
            <MetricTrend trend="up">
              <TrendingUp size={16} />
              +12.5%
            </MetricTrend>
          </MetricHeader>
          <MetricValue>{formatNumber(mockAnalytics.overview.totalUsers)}</MetricValue>
          <MetricLabel>Total Users</MetricLabel>
        </MetricCard>

        <MetricCard trend="up">
          <MetricHeader>
            <MetricIcon color="#10b981">
              <Activity size={24} />
            </MetricIcon>
            <MetricTrend trend="up">
              <TrendingUp size={16} />
              +8.3%
            </MetricTrend>
          </MetricHeader>
          <MetricValue>{formatNumber(mockAnalytics.overview.activeUsers)}</MetricValue>
          <MetricLabel>Active Users</MetricLabel>
        </MetricCard>

        <MetricCard trend="up">
          <MetricHeader>
            <MetricIcon color="#f59e0b">
              <Calendar size={24} />
            </MetricIcon>
            <MetricTrend trend="up">
              <TrendingUp size={16} />
              +15.7%
            </MetricTrend>
          </MetricHeader>
          <MetricValue>{mockAnalytics.overview.totalEvents}</MetricValue>
          <MetricLabel>Total Events</MetricLabel>
        </MetricCard>

        <MetricCard trend="up">
          <MetricHeader>
            <MetricIcon color="#8b5cf6">
              <Music size={24} />
            </MetricIcon>
            <MetricTrend trend="up">
              <TrendingUp size={16} />
              +22.1%
            </MetricTrend>
          </MetricHeader>
          <MetricValue>{mockAnalytics.overview.totalAudio}</MetricValue>
          <MetricLabel>Audio Downloads</MetricLabel>
        </MetricCard>
      </MetricsGrid>

      <ChartGrid>
        <ChartCard>
          <ChartCardTitle>User Growth</ChartCardTitle>
          <ChartPlaceholder>
            <BarChart3 size={48} />
            <span style={{ marginLeft: '12px' }}>User Growth Chart</span>
          </ChartPlaceholder>
        </ChartCard>

        <ChartCard>
          <ChartCardTitle>Content Engagement</ChartCardTitle>
          <ChartPlaceholder>
            <PieChart size={48} />
            <span style={{ marginLeft: '12px' }}>Content Engagement Chart</span>
          </ChartPlaceholder>
        </ChartCard>
      </ChartGrid>

      <ChartSection>
        <ChartHeader>
          <ChartTitle>Traffic Overview</ChartTitle>
          <ChartFilters>
            <FilterSelect value={timeRange} onChange={(e) => setTimeRange(e.target.value)}>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </FilterSelect>
            <FilterSelect value={chartType} onChange={(e) => setChartType(e.target.value)}>
              <option value="line">Line Chart</option>
              <option value="bar">Bar Chart</option>
              <option value="area">Area Chart</option>
            </FilterSelect>
          </ChartFilters>
        </ChartHeader>
        <ChartPlaceholder>
          <LineChart size={48} />
          <span style={{ marginLeft: '12px' }}>Traffic Overview Chart</span>
        </ChartPlaceholder>
      </ChartSection>

      <InsightsGrid>
        <InsightCard>
          <InsightHeader>
            <InsightIcon color="#3b82f6">
              <Globe size={16} />
            </InsightIcon>
            <InsightTitle>Device Usage</InsightTitle>
          </InsightHeader>
          <InsightText>
            Mobile users dominate with {mockAnalytics.userAnalytics.deviceUsage.mobile}% of traffic, 
            followed by desktop ({mockAnalytics.userAnalytics.deviceUsage.desktop}%) and tablet ({mockAnalytics.userAnalytics.deviceUsage.tablet}%).
          </InsightText>
        </InsightCard>

        <InsightCard>
          <InsightHeader>
            <InsightIcon color="#10b981">
              <Users size={16} />
            </InsightIcon>
            <InsightTitle>User Retention</InsightTitle>
          </InsightHeader>
          <InsightText>
            {formatPercentage(mockAnalytics.userAnalytics.userRetention)} user retention rate with 
            an average session duration of {mockAnalytics.userAnalytics.averageSessionDuration} minutes.
          </InsightText>
        </InsightCard>

        <InsightCard>
          <InsightHeader>
            <InsightIcon color="#f59e0b">
              <Activity size={16} />
            </InsightIcon>
            <InsightTitle>Performance</InsightTitle>
          </InsightHeader>
          <InsightText>
            {mockAnalytics.performanceMetrics.uptime}% uptime with {mockAnalytics.performanceMetrics.pageLoadTime}s 
            average page load time and {mockAnalytics.performanceMetrics.errorRate}% error rate.
          </InsightText>
        </InsightCard>
      </InsightsGrid>

      <DataTable>
        <TableHeader>
          <div>Content Type</div>
          <div>Title</div>
          <div>Views/Downloads</div>
          <div>Engagement Rate</div>
          <div>Status</div>
        </TableHeader>
        <TableRow>
          <TableCell>Audio</TableCell>
          <TableCell>Daily Adhan Collection</TableCell>
          <TableCell>1,250 views</TableCell>
          <TableCell>89%</TableCell>
          <TableCell><Badge variant="success">Active</Badge></TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Event</TableCell>
          <TableCell>Ramadan Iftar Gathering</TableCell>
          <TableCell>890 registrations</TableCell>
          <TableCell>76%</TableCell>
          <TableCell><Badge variant="success">Active</Badge></TableCell>
        </TableRow>
        <TableRow>
          <TableCell>News</TableCell>
          <TableCell>New Mosque Opening Announcement</TableCell>
          <TableCell>2,340 views</TableCell>
          <TableCell>92%</TableCell>
          <TableCell><Badge variant="success">Published</Badge></TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Audio</TableCell>
          <TableCell>Quran Recitation - Juz Amma</TableCell>
          <TableCell>1,890 downloads</TableCell>
          <TableCell>85%</TableCell>
          <TableCell><Badge variant="success">Active</Badge></TableCell>
        </TableRow>
      </DataTable>
    </AnalyticsContainer>
  );
};

export default Analytics; 