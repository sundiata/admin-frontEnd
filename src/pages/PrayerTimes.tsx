import React, { useState } from 'react';
import styled from 'styled-components';
import { 
  Clock, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye, 
  MapPin,
  Calendar,
  Settings,
  Globe,
  Sun,
  Moon,
  Sunrise,
  Sunset,
  AlertCircle,
  CheckCircle,
  XCircle,
  Download,
  Upload
} from 'lucide-react';
import { PrayerTime, PrayerLocation } from '../types/models';

const PrayerTimesContainer = styled.div`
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

const PrayerStatLabel = styled.div`
  font-size: 0.875rem;
  color: #64748b;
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

const TabsContainer = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
`;

const Tab = styled.button<{ active: boolean }>`
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid ${props => props.active ? '#3b82f6' : '#d1d5db'};
  background: ${props => props.active ? '#3b82f6' : 'white'};
  color: ${props => props.active ? 'white' : '#374151'};

  &:hover {
    background: ${props => props.active ? '#2563eb' : '#f9fafb'};
  }
`;

const LocationsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 24px;
`;

const LocationCard = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
`;

const LocationHeader = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
`;

const LocationTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0 0 8px 0;
`;

const LocationAddress = styled.p`
  font-size: 0.875rem;
  opacity: 0.9;
  margin: 0;
`;

const LocationContent = styled.div`
  padding: 20px;
`;

const LocationDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
`;

const LocationDetail = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.875rem;
  color: #64748b;
`;

const PrayerTimesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 12px;
  margin-bottom: 20px;
`;

const PrayerTimeCard = styled.div`
  background: #f8fafc;
  border-radius: 8px;
  padding: 12px;
  text-align: center;
  border: 1px solid #e2e8f0;
`;

const PrayerName = styled.div`
  font-size: 0.75rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 4px;
  text-transform: uppercase;
`;

const PrayerTimeValue = styled.div`
  font-size: 1rem;
  font-weight: 700;
  color: #1e293b;
`;

const LocationActions = styled.div`
  display: flex;
  gap: 8px;
`;

const ActionButton = styled.button<{ variant?: 'primary' | 'secondary' | 'danger' }>`
  flex: 1;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid ${props => {
    switch (props.variant) {
      case 'primary': return 'transparent';
      case 'danger': return '#ef4444';
      default: return '#d1d5db';
    }
  }};
  background: ${props => {
    switch (props.variant) {
      case 'primary': return '#3b82f6';
      case 'danger': return '#ef4444';
      default: return 'white';
    }
  }};
  color: ${props => {
    switch (props.variant) {
      case 'primary': return 'white';
      case 'danger': return 'white';
      default: return '#374151';
    }
  }};

  &:hover {
    background: ${props => {
      switch (props.variant) {
        case 'primary': return '#2563eb';
        case 'danger': return '#dc2626';
        default: return '#f9fafb';
      }
    }};
  }
`;

const PrayerTimesTable = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
`;

const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr 100px;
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
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr 100px;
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

const StatusBadge = styled.div<{ status: string }>`
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
  text-align: center;
  background: ${props => {
    switch (props.status) {
      case 'active': return '#dcfce7';
      case 'inactive': return '#fee2e2';
      default: return '#f3f4f6';
    }
  }};
  color: ${props => {
    switch (props.status) {
      case 'active': return '#166534';
      case 'inactive': return '#991b1b';
      default: return '#374151';
    }
  }};
`;

// Mock data
const mockLocations: PrayerLocation[] = [
  {
    id: '1',
    name: 'Islamic Center of Greater City',
    address: '123 Main Street, City, State 12345',
    coordinates: {
      latitude: 40.7128,
      longitude: -74.0060
    },
    timezone: 'America/New_York',
    method: 'MWL',
    isActive: true
  },
  {
    id: '2',
    name: 'Masjid Al-Noor',
    address: '456 Oak Avenue, City, State 12345',
    coordinates: {
      latitude: 40.7589,
      longitude: -73.9851
    },
    timezone: 'America/New_York',
    method: 'ISNA',
    isActive: true
  },
  {
    id: '3',
    name: 'Community Mosque',
    address: '789 Pine Street, City, State 12345',
    coordinates: {
      latitude: 40.7505,
      longitude: -73.9934
    },
    timezone: 'America/New_York',
    method: 'Egypt',
    isActive: false
  }
];

const mockPrayerTimes: PrayerTime[] = [
  {
    id: '1',
    date: new Date('2024-03-15'),
    location: 'Islamic Center of Greater City',
    coordinates: {
      latitude: 40.7128,
      longitude: -74.0060
    },
    times: {
      fajr: '5:30 AM',
      sunrise: '7:15 AM',
      dhuhr: '1:15 PM',
      asr: '4:45 PM',
      maghrib: '7:30 PM',
      isha: '9:00 PM'
    },
    method: 'MWL',
    createdAt: new Date('2024-03-15'),
    updatedAt: new Date('2024-03-15')
  },
  {
    id: '2',
    date: new Date('2024-03-15'),
    location: 'Masjid Al-Noor',
    coordinates: {
      latitude: 40.7589,
      longitude: -73.9851
    },
    times: {
      fajr: '5:25 AM',
      sunrise: '7:10 AM',
      dhuhr: '1:10 PM',
      asr: '4:40 PM',
      maghrib: '7:25 PM',
      isha: '8:55 PM'
    },
    method: 'ISNA',
    createdAt: new Date('2024-03-15'),
    updatedAt: new Date('2024-03-15')
  }
];

const PrayerTimes: React.FC = () => {
  const [locations, setLocations] = useState<PrayerLocation[]>(mockLocations);
  const [prayerTimes, setPrayerTimes] = useState<PrayerTime[]>(mockPrayerTimes);
  const [activeTab, setActiveTab] = useState<'locations' | 'times'>('locations');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('');

  const filteredLocations = locations.filter(location => {
    const matchesSearch = !searchQuery || 
      location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      location.address.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = !statusFilter || 
      (statusFilter === 'active' && location.isActive) ||
      (statusFilter === 'inactive' && !location.isActive);
    
    return matchesSearch && matchesStatus;
  });

  const stats = {
    totalLocations: locations.length,
    activeLocations: locations.filter(l => l.isActive).length,
    totalPrayerTimes: prayerTimes.length,
    methods: ['MWL', 'ISNA', 'Egypt', 'Makkah', 'Karachi', 'Tehran', 'Jafari']
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  const getMethodName = (method: string) => {
    const methodNames: Record<string, string> = {
      'MWL': 'Muslim World League',
      'ISNA': 'Islamic Society of North America',
      'Egypt': 'Egyptian General Authority',
      'Makkah': 'Umm Al-Qura University, Makkah',
      'Karachi': 'University of Islamic Sciences, Karachi',
      'Tehran': 'Institute of Geophysics, Tehran',
      'Jafari': 'Shia Ithna Ashari, Leva Research Institute'
    };
    return methodNames[method] || method;
  };

  return (
    <PrayerTimesContainer>
      <Header>
        <Title>Prayer Times Management</Title>
        <AddButton>
          <Plus size={20} />
          Add Location
        </AddButton>
      </Header>

      <StatsGrid>
        <StatCard>
          <StatHeader>
            <StatIcon color="#3b82f6">
              <MapPin size={20} />
            </StatIcon>
            <div>
              <StatValue>{stats.totalLocations}</StatValue>
              <PrayerStatLabel>Total Locations</PrayerStatLabel>
            </div>
          </StatHeader>
        </StatCard>
        <StatCard>
          <StatHeader>
            <StatIcon color="#10b981">
              <CheckCircle size={20} />
            </StatIcon>
            <div>
              <StatValue>{stats.activeLocations}</StatValue>
              <PrayerStatLabel>Active Locations</PrayerStatLabel>
            </div>
          </StatHeader>
        </StatCard>
        <StatCard>
          <StatHeader>
            <StatIcon color="#f59e0b">
              <Clock size={20} />
            </StatIcon>
            <div>
              <StatValue>{stats.totalPrayerTimes}</StatValue>
              <PrayerStatLabel>Prayer Times</PrayerStatLabel>
            </div>
          </StatHeader>
        </StatCard>
        <StatCard>
          <StatHeader>
            <StatIcon color="#8b5cf6">
              <Settings size={20} />
            </StatIcon>
            <div>
              <StatValue>{stats.methods.length}</StatValue>
              <PrayerStatLabel>Calculation Methods</PrayerStatLabel>
            </div>
          </StatHeader>
        </StatCard>
      </StatsGrid>

      <FiltersSection>
        <FiltersGrid>
          <FilterGroup>
            <FilterLabel>Search Locations</FilterLabel>
            <FilterInput
              type="text"
              placeholder="Search by name or address..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </FilterGroup>
          <FilterGroup>
            <FilterLabel>Status</FilterLabel>
            <FilterSelect
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </FilterSelect>
          </FilterGroup>
        </FiltersGrid>
        <FilterActions>
          <FilterButton onClick={() => {
            setSearchQuery('');
            setStatusFilter('');
          }}>
            Clear Filters
          </FilterButton>
          <FilterButton variant="primary">
            Apply Filters
          </FilterButton>
        </FilterActions>
      </FiltersSection>

      <TabsContainer>
        <Tab 
          active={activeTab === 'locations'} 
          onClick={() => setActiveTab('locations')}
        >
          Locations ({locations.length})
        </Tab>
        <Tab 
          active={activeTab === 'times'} 
          onClick={() => setActiveTab('times')}
        >
          Prayer Times ({prayerTimes.length})
        </Tab>
      </TabsContainer>

      {activeTab === 'locations' && (
        <LocationsGrid>
          {filteredLocations.map((location) => (
            <LocationCard key={location.id}>
              <LocationHeader>
                <LocationTitle>{location.name}</LocationTitle>
                <LocationAddress>{location.address}</LocationAddress>
              </LocationHeader>
              <LocationContent>
                <LocationDetails>
                  <LocationDetail>
                    <Globe size={14} />
                    {location.timezone}
                  </LocationDetail>
                  <LocationDetail>
                    <Settings size={14} />
                    {getMethodName(location.method)}
                  </LocationDetail>
                  <LocationDetail>
                    <MapPin size={14} />
                    {location.coordinates.latitude.toFixed(4)}, {location.coordinates.longitude.toFixed(4)}
                  </LocationDetail>
                </LocationDetails>

                <PrayerTimesGrid>
                  {prayerTimes
                    .filter(pt => pt.location === location.name)
                    .slice(0, 1)
                    .map(prayerTime => (
                      <React.Fragment key={prayerTime.id}>
                        <PrayerTimeCard>
                          <PrayerName>Fajr</PrayerName>
                          <PrayerTimeValue>{prayerTime.times.fajr}</PrayerTimeValue>
                        </PrayerTimeCard>
                        <PrayerTimeCard>
                          <PrayerName>Dhuhr</PrayerName>
                          <PrayerTimeValue>{prayerTime.times.dhuhr}</PrayerTimeValue>
                        </PrayerTimeCard>
                        <PrayerTimeCard>
                          <PrayerName>Asr</PrayerName>
                          <PrayerTimeValue>{prayerTime.times.asr}</PrayerTimeValue>
                        </PrayerTimeCard>
                        <PrayerTimeCard>
                          <PrayerName>Maghrib</PrayerName>
                          <PrayerTimeValue>{prayerTime.times.maghrib}</PrayerTimeValue>
                        </PrayerTimeCard>
                        <PrayerTimeCard>
                          <PrayerName>Isha</PrayerName>
                          <PrayerTimeValue>{prayerTime.times.isha}</PrayerTimeValue>
                        </PrayerTimeCard>
                      </React.Fragment>
                    ))}
                </PrayerTimesGrid>

                <LocationActions>
                  <ActionButton>
                    <Eye size={14} />
                    View
                  </ActionButton>
                  <ActionButton variant="primary">
                    <Edit size={14} />
                    Edit
                  </ActionButton>
                  <ActionButton variant="danger">
                    <Trash2 size={14} />
                    Delete
                  </ActionButton>
                </LocationActions>
              </LocationContent>
            </LocationCard>
          ))}
        </LocationsGrid>
      )}

      {activeTab === 'times' && (
        <PrayerTimesTable>
          <TableHeader>
            <div>Date</div>
            <div>Location</div>
            <div>Fajr</div>
            <div>Dhuhr</div>
            <div>Asr</div>
            <div>Maghrib</div>
            <div>Isha</div>
            <div>Actions</div>
          </TableHeader>
          {prayerTimes.map((prayerTime) => (
            <TableRow key={prayerTime.id}>
              <TableCell>{formatDate(prayerTime.date)}</TableCell>
              <TableCell>{prayerTime.location}</TableCell>
              <TableCell>{prayerTime.times.fajr}</TableCell>
              <TableCell>{prayerTime.times.dhuhr}</TableCell>
              <TableCell>{prayerTime.times.asr}</TableCell>
              <TableCell>{prayerTime.times.maghrib}</TableCell>
              <TableCell>{prayerTime.times.isha}</TableCell>
              <TableCell>
                <ActionButton>
                  <Edit size={14} />
                </ActionButton>
              </TableCell>
            </TableRow>
          ))}
        </PrayerTimesTable>
      )}
    </PrayerTimesContainer>
  );
};

export default PrayerTimes; 