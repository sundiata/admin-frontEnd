import React, { useState } from 'react';
import styled from 'styled-components';
import EventForms from '../components/EventForms';
import { 
  Calendar, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye, 
  Users,
  DollarSign,
  MapPin,
  Clock,
  Star,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { Event, EventBooking, EventCategory } from '../types/models';

const EventsContainer = styled.div`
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

const EventsStatLabel = styled.div`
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

const EventsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 24px;
`;

const EventCard = styled.div`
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

const EventImage = styled.div`
  width: 100%;
  height: 200px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: white;
`;

const EventContent = styled.div`
  padding: 20px;
`;

const EventHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
`;

const EventTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
  flex: 1;
`;

const EventStatus = styled.div<{ status: string }>`
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
  background: ${props => {
    switch (props.status) {
      case 'published': return '#dcfce7';
      case 'draft': return '#fef3c7';
      case 'cancelled': return '#fee2e2';
      case 'completed': return '#dbeafe';
      default: return '#f3f4f6';
    }
  }};
  color: ${props => {
    switch (props.status) {
      case 'published': return '#166534';
      case 'draft': return '#92400e';
      case 'cancelled': return '#991b1b';
      case 'completed': return '#1e40af';
      default: return '#374151';
    }
  }};
`;

const EventDescription = styled.p`
  color: #64748b;
  font-size: 0.875rem;
  line-height: 1.5;
  margin-bottom: 16px;
`;

const EventDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
`;

const EventDetail = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.875rem;
  color: #64748b;
`;

const EventStats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 16px;
`;

const Stat = styled.div`
  text-align: center;
  padding: 8px;
  background: #f8fafc;
  border-radius: 8px;
`;

const StatNumber = styled.div`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1e293b;
`;

const StatLabel = styled.div`
  font-size: 0.75rem;
  color: #64748b;
`;

const EventActions = styled.div`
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

// Mock data
const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Islamic Conference 2024',
    description: 'Join us for a day of spiritual growth, lectures from renowned scholars, and community building.',
    shortDescription: 'Annual Islamic conference with renowned scholars',
    image: '🕌',
    category: {
      id: '1',
      name: 'Conference',
      description: 'Large scale events and conferences',
      color: '#3b82f6',
      icon: '🎤',
      eventCount: 5
    },
    date: new Date('2024-04-15'),
    startTime: '09:00',
    endTime: '18:00',
    location: 'Islamic Center of Greater City',
    address: '123 Main Street, City, State 12345',
    capacity: 200,
    price: 25,
    currency: 'USD',
    status: 'published',
    organizer: 'Islamic Center',
    contactEmail: 'events@islamiccenter.com',
    contactPhone: '+1 234 567 8900',
    tags: ['conference', 'scholars', 'community'],
    featured: true,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-03-10'),
    stats: {
      totalBookings: 156,
      confirmedBookings: 142,
      totalRevenue: 3550,
      averageRating: 4.8,
      reviewCount: 23
    }
  },
  {
    id: '2',
    title: 'Quran Recitation Workshop',
    description: 'Learn the art of beautiful Quran recitation with expert teachers and practice sessions.',
    shortDescription: 'Learn Quran recitation techniques',
    image: '📖',
    category: {
      id: '2',
      name: 'Workshop',
      description: 'Educational workshops and classes',
      color: '#10b981',
      icon: '🎓',
      eventCount: 8
    },
    date: new Date('2024-03-20'),
    startTime: '14:00',
    endTime: '17:00',
    location: 'Masjid Al-Noor',
    address: '456 Oak Avenue, City, State 12345',
    capacity: 50,
    price: 15,
    currency: 'USD',
    status: 'published',
    organizer: 'Masjid Al-Noor',
    contactEmail: 'info@masjidalnoor.com',
    contactPhone: '+1 234 567 8901',
    tags: ['quran', 'workshop', 'education'],
    featured: false,
    createdAt: new Date('2024-02-20'),
    updatedAt: new Date('2024-03-05'),
    stats: {
      totalBookings: 42,
      confirmedBookings: 38,
      totalRevenue: 570,
      averageRating: 4.9,
      reviewCount: 15
    }
  },
  {
    id: '3',
    title: 'Islamic Art Exhibition',
    description: 'Experience beautiful Islamic calligraphy, architecture, and traditional arts.',
    shortDescription: 'Exhibition of Islamic art and culture',
    image: '🎨',
    category: {
      id: '3',
      name: 'Exhibition',
      description: 'Cultural exhibitions and displays',
      color: '#8b5cf6',
      icon: '🎨',
      eventCount: 3
    },
    date: new Date('2024-03-25'),
    startTime: '10:00',
    endTime: '20:00',
    location: 'Cultural Center',
    address: '789 Pine Street, City, State 12345',
    capacity: 150,
    price: 10,
    currency: 'USD',
    status: 'draft',
    organizer: 'Cultural Center',
    contactEmail: 'events@culturalcenter.com',
    contactPhone: '+1 234 567 8902',
    tags: ['art', 'culture', 'exhibition'],
    featured: true,
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date('2024-03-08'),
    stats: {
      totalBookings: 0,
      confirmedBookings: 0,
      totalRevenue: 0,
      averageRating: 0,
      reviewCount: 0
    }
  }
];

const Events: React.FC = () => {
  const [events, setEvents] = useState<Event[]>(mockEvents);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<'add' | 'edit' | 'delete'>('add');
  const [selectedEvent, setSelectedEvent] = useState<Event | undefined>(undefined);

  const filteredEvents = events.filter(event => {
    const matchesSearch = !searchQuery || 
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = !statusFilter || event.status === statusFilter;
    const matchesCategory = !categoryFilter || event.category.id === categoryFilter;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const stats = {
    total: events.length,
    published: events.filter(e => e.status === 'published').length,
    draft: events.filter(e => e.status === 'draft').length,
    totalRevenue: events.reduce((sum, event) => sum + event.stats.totalRevenue, 0),
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  const formatTime = (time: string) => {
    return new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const handleAddEvent = () => {
    setFormMode('add');
    setSelectedEvent(undefined);
    setIsFormOpen(true);
  };

  const handleEditEvent = (event: Event) => {
    setFormMode('edit');
    setSelectedEvent(event);
    setIsFormOpen(true);
  };

  const handleDeleteEvent = (event: Event) => {
    setFormMode('delete');
    setSelectedEvent(event);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (data: any) => {
    if (formMode === 'add') {
      const newEvent: Event = {
        ...data,
        id: Date.now().toString(),
        createdAt: new Date(),
        updatedAt: new Date(),
        status: 'draft',
        stats: {
          totalBookings: 0,
          confirmedBookings: 0,
          totalRevenue: 0,
          averageRating: 0,
          reviewCount: 0
        }
      };
      setEvents([...events, newEvent]);
    } else if (formMode === 'edit' && selectedEvent) {
      setEvents(events.map(event => 
        event.id === selectedEvent.id 
          ? { ...event, ...data, updatedAt: new Date() }
          : event
      ));
    } else if (formMode === 'delete' && selectedEvent) {
      setEvents(events.filter(event => event.id !== selectedEvent.id));
    }
  };

  const eventCategories: EventCategory[] = [
    {
      id: '1',
      name: 'Conference',
      description: 'Large scale events and conferences',
      color: '#3b82f6',
      icon: '🎤',
      eventCount: 5
    },
    {
      id: '2',
      name: 'Workshop',
      description: 'Educational and skill-building sessions',
      color: '#10b981',
      icon: '📚',
      eventCount: 8
    },
    {
      id: '3',
      name: 'Community',
      description: 'Community gatherings and social events',
      color: '#f59e0b',
      icon: '🤝',
      eventCount: 12
    },
    {
      id: '4',
      name: 'Religious',
      description: 'Religious ceremonies and observances',
      color: '#8b5cf6',
      icon: '🕌',
      eventCount: 6
    }
  ];

  return (
    <EventsContainer>
      <Header>
        <Title>Events Management</Title>
        <AddButton onClick={handleAddEvent}>
          <Plus size={20} />
          Create Event
        </AddButton>
      </Header>

      <StatsGrid>
        <StatCard>
          <StatHeader>
            <StatIcon color="#3b82f6">
              <Calendar size={20} />
            </StatIcon>
            <div>
              <StatValue>{stats.total}</StatValue>
              <EventsStatLabel>Total Events</EventsStatLabel>
            </div>
          </StatHeader>
        </StatCard>
        <StatCard>
          <StatHeader>
            <StatIcon color="#10b981">
              <CheckCircle size={20} />
            </StatIcon>
            <div>
              <StatValue>{stats.published}</StatValue>
              <EventsStatLabel>Published</EventsStatLabel>
            </div>
          </StatHeader>
        </StatCard>
        <StatCard>
          <StatHeader>
            <StatIcon color="#f59e0b">
              <AlertCircle size={20} />
            </StatIcon>
            <div>
              <StatValue>{stats.draft}</StatValue>
              <EventsStatLabel>Draft</EventsStatLabel>
            </div>
          </StatHeader>
        </StatCard>
        <StatCard>
          <StatHeader>
            <StatIcon color="#10b981">
              <DollarSign size={20} />
            </StatIcon>
            <div>
              <StatValue>${stats.totalRevenue.toLocaleString()}</StatValue>
              <EventsStatLabel>Total Revenue</EventsStatLabel>
            </div>
          </StatHeader>
        </StatCard>
      </StatsGrid>

      <FiltersSection>
        <FiltersGrid>
          <FilterGroup>
            <FilterLabel>Search Events</FilterLabel>
            <FilterInput
              type="text"
              placeholder="Search by title or description..."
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
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="cancelled">Cancelled</option>
              <option value="completed">Completed</option>
            </FilterSelect>
          </FilterGroup>
          <FilterGroup>
            <FilterLabel>Category</FilterLabel>
            <FilterSelect
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="">All Categories</option>
              <option value="1">Conference</option>
              <option value="2">Workshop</option>
              <option value="3">Exhibition</option>
            </FilterSelect>
          </FilterGroup>
        </FiltersGrid>
        <FilterActions>
          <FilterButton onClick={() => {
            setSearchQuery('');
            setStatusFilter('');
            setCategoryFilter('');
          }}>
            Clear Filters
          </FilterButton>
          <FilterButton variant="primary">
            Apply Filters
          </FilterButton>
        </FilterActions>
      </FiltersSection>

      <EventsGrid>
        {filteredEvents.map((event) => (
          <EventCard key={event.id}>
            <EventImage>
              {event.image}
            </EventImage>
            <EventContent>
              <EventHeader>
                <EventTitle>{event.title}</EventTitle>
                <EventStatus status={event.status}>
                  {event.status}
                </EventStatus>
              </EventHeader>
              
              <EventDescription>{event.shortDescription}</EventDescription>
              
              <EventDetails>
                <EventDetail>
                  <Calendar size={14} />
                  {formatDate(event.date)}
                </EventDetail>
                <EventDetail>
                  <Clock size={14} />
                  {formatTime(event.startTime)} - {formatTime(event.endTime)}
                </EventDetail>
                <EventDetail>
                  <MapPin size={14} />
                  {event.location}
                </EventDetail>
                <EventDetail>
                  <DollarSign size={14} />
                  ${event.price} {event.currency}
                </EventDetail>
              </EventDetails>

              <EventStats>
                <Stat>
                  <StatNumber>{event.stats.confirmedBookings}</StatNumber>
                  <StatLabel>Bookings</StatLabel>
                </Stat>
                <Stat>
                  <StatNumber>{event.capacity}</StatNumber>
                  <StatLabel>Capacity</StatLabel>
                </Stat>
                <Stat>
                  <StatNumber>{event.stats.averageRating > 0 ? event.stats.averageRating.toFixed(1) : 'N/A'}</StatNumber>
                  <StatLabel>Rating</StatLabel>
                </Stat>
              </EventStats>

              <EventActions>
                <ActionButton>
                  <Eye size={14} />
                  View
                </ActionButton>
                <ActionButton variant="primary" onClick={() => handleEditEvent(event)}>
                  <Edit size={14} />
                  Edit
                </ActionButton>
                <ActionButton variant="danger" onClick={() => handleDeleteEvent(event)}>
                  <Trash2 size={14} />
                  Delete
                </ActionButton>
              </EventActions>
            </EventContent>
          </EventCard>
        ))}
      </EventsGrid>

      <EventForms
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        event={selectedEvent}
        mode={formMode}
        categories={eventCategories}
      />
    </EventsContainer>
  );
};

export default Events; 