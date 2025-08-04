import React, { useState } from 'react';
import styled from 'styled-components';
import AudioForms from '../components/AudioForms';
import { 
  Music, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye, 
  Play,
  Pause,
  Download,
  Upload,
  Clock,
  Headphones,
  Star,
  Heart,
  Volume2,
  Disc,
  User,
  Calendar
} from 'lucide-react';
import { AudioAlbum, AudioTrack, AudioCategory } from '../types/models';

const AudioContainer = styled.div`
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

const AudioStatLabel = styled.div`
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

const AlbumsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 24px;
`;

const AlbumCard = styled.div`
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

const AlbumImage = styled.div`
  width: 100%;
  height: 200px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: white;
  position: relative;
`;

const AlbumOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: all 0.3s ease;

  ${AlbumCard}:hover & {
    opacity: 1;
  }
`;

const AlbumContent = styled.div`
  padding: 20px;
`;

const AlbumHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
`;

const AlbumTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
  flex: 1;
`;

const AlbumStatus = styled.div<{ status: string }>`
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
  background: ${props => {
    switch (props.status) {
      case 'published': return '#dcfce7';
      case 'draft': return '#fef3c7';
      case 'archived': return '#fee2e2';
      default: return '#f3f4f6';
    }
  }};
  color: ${props => {
    switch (props.status) {
      case 'published': return '#166534';
      case 'draft': return '#92400e';
      case 'archived': return '#991b1b';
      default: return '#374151';
    }
  }};
`;

const AlbumArtist = styled.p`
  color: #64748b;
  font-size: 0.875rem;
  margin-bottom: 12px;
`;

const AlbumDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
`;

const AlbumDetail = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.875rem;
  color: #64748b;
`;

const AlbumStats = styled.div`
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

const AlbumActions = styled.div`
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

const TracksList = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
`;

const TrackItem = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  border-bottom: 1px solid #f1f5f9;
  transition: all 0.3s ease;

  &:hover {
    background: #f8fafc;
  }

  &:last-child {
    border-bottom: none;
  }
`;

const TrackNumber = styled.div`
  width: 24px;
  height: 24px;
  background: #f1f5f9;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 600;
  color: #64748b;
`;

const TrackInfo = styled.div`
  flex: 1;
`;

const TrackTitle = styled.div`
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 4px;
`;

const TrackArtist = styled.div`
  font-size: 0.875rem;
  color: #64748b;
`;

const TrackDuration = styled.div`
  font-size: 0.875rem;
  color: #64748b;
`;

const TrackActions = styled.div`
  display: flex;
  gap: 8px;
`;

const TrackActionButton = styled.button`
  background: none;
  border: none;
  color: #64748b;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: all 0.3s ease;

  &:hover {
    background: #f1f5f9;
    color: #3b82f6;
  }
`;

// Mock data
const mockAlbums: AudioAlbum[] = [
  {
    id: '1',
    title: 'Daily Adhan Collection',
    artist: 'Various Scholars',
    description: 'Beautiful collection of daily adhan from renowned scholars',
    image: '🕌',
    category: {
      id: '1',
      name: 'Salah',
      description: 'Prayer-related audio content',
      color: '#3b82f6',
      icon: '🕌',
      trackCount: 15
    },
    duration: 1110, // 18:30 in seconds
    trackCount: 5,
    status: 'published',
    featured: true,
    tags: ['adhan', 'salah', 'prayer'],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-03-10'),
    stats: {
      totalPlays: 1250,
      totalDownloads: 89,
      totalLikes: 156,
      averageRating: 4.8,
      reviewCount: 23
    }
  },
  {
    id: '2',
    title: 'Quran Recitation - Juz Amma',
    artist: 'Sheikh Mishary Rashid Alafasy',
    description: 'Complete recitation of Juz Amma with beautiful tajweed',
    image: '📖',
    category: {
      id: '2',
      name: 'Quran',
      description: 'Quran recitation and tafsir',
      color: '#10b981',
      icon: '📖',
      trackCount: 8
    },
    duration: 8130, // 2:15:30 in seconds
    trackCount: 37,
    status: 'published',
    featured: true,
    tags: ['quran', 'recitation', 'tajweed'],
    createdAt: new Date('2024-02-20'),
    updatedAt: new Date('2024-03-05'),
    stats: {
      totalPlays: 890,
      totalDownloads: 234,
      totalLikes: 189,
      averageRating: 4.9,
      reviewCount: 45
    }
  },
  {
    id: '3',
    title: 'Morning & Evening Adhkar',
    artist: 'Various Scholars',
    description: 'Complete collection of morning and evening supplications',
    image: '🤲',
    category: {
      id: '3',
      name: 'Dua',
      description: 'Supplications and prayers',
      color: '#8b5cf6',
      icon: '🤲',
      trackCount: 12
    },
    duration: 2720, // 45:20 in seconds
    trackCount: 12,
    status: 'draft',
    featured: false,
    tags: ['adhkar', 'dua', 'supplication'],
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date('2024-03-08'),
    stats: {
      totalPlays: 0,
      totalDownloads: 0,
      totalLikes: 0,
      averageRating: 0,
      reviewCount: 0
    }
  }
];

const mockTracks: AudioTrack[] = [
  {
    id: '1-1',
    albumId: '1',
    title: 'Adhan - Fajr',
    artist: 'Sheikh Abdul Rahman Al-Sudais',
    duration: 225, // 3:45 in seconds
    fileUrl: '/audio/adhan-fajr.mp3',
    fileSize: 2048000, // 2MB
    quality: 'high',
    status: 'published',
    featured: true,
    lyrics: 'Allahu Akbar...',
    translation: 'God is the Greatest...',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-03-10'),
    stats: {
      plays: 450,
      downloads: 23,
      likes: 67,
      rating: 4.8,
      reviewCount: 12
    }
  },
  {
    id: '1-2',
    albumId: '1',
    title: 'Adhan - Dhuhr',
    artist: 'Sheikh Saad Al-Ghamdi',
    duration: 200, // 3:20 in seconds
    fileUrl: '/audio/adhan-dhuhr.mp3',
    fileSize: 1843200, // 1.8MB
    quality: 'high',
    status: 'published',
    featured: false,
    lyrics: 'Allahu Akbar...',
    translation: 'God is the Greatest...',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-03-10'),
    stats: {
      plays: 380,
      downloads: 18,
      likes: 45,
      rating: 4.7,
      reviewCount: 8
    }
  }
];

const Audio: React.FC = () => {
  const [albums, setAlbums] = useState<AudioAlbum[]>(mockAlbums);
  const [tracks, setTracks] = useState<AudioTrack[]>(mockTracks);
  const [activeTab, setActiveTab] = useState<'albums' | 'tracks'>('albums');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<'add' | 'edit' | 'delete'>('add');
  const [selectedAudio, setSelectedAudio] = useState<AudioAlbum | AudioTrack | undefined>(undefined);
  const [audioType, setAudioType] = useState<'track' | 'album'>('track');

  const filteredAlbums = albums.filter(album => {
    const matchesSearch = !searchQuery || 
      album.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      album.artist.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = !statusFilter || album.status === statusFilter;
    const matchesCategory = !categoryFilter || album.category.id === categoryFilter;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const stats = {
    totalAlbums: albums.length,
    totalTracks: tracks.length,
    published: albums.filter(a => a.status === 'published').length,
    totalPlays: albums.reduce((sum, album) => sum + album.stats.totalPlays, 0),
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const formatFileSize = (bytes: number) => {
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  };

  const handleAddAudio = (type: 'track' | 'album') => {
    setFormMode('add');
    setSelectedAudio(undefined);
    setAudioType(type);
    setIsFormOpen(true);
  };

  const handleEditAudio = (audio: AudioAlbum | AudioTrack, type: 'track' | 'album') => {
    setFormMode('edit');
    setSelectedAudio(audio);
    setAudioType(type);
    setIsFormOpen(true);
  };

  const handleDeleteAudio = (audio: AudioAlbum | AudioTrack, type: 'track' | 'album') => {
    setFormMode('delete');
    setSelectedAudio(audio);
    setAudioType(type);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (data: any) => {
    if (formMode === 'add') {
      if (audioType === 'album') {
        const newAlbum: AudioAlbum = {
          ...data,
          id: Date.now().toString(),
          createdAt: new Date(),
          updatedAt: new Date(),
          status: 'draft',
          trackCount: 0,
          stats: {
            totalPlays: 0,
            totalDownloads: 0,
            totalLikes: 0,
            averageRating: 0,
            reviewCount: 0
          }
        };
        setAlbums([...albums, newAlbum]);
      } else {
        const newTrack: AudioTrack = {
          ...data,
          id: Date.now().toString(),
          createdAt: new Date(),
          updatedAt: new Date(),
          status: 'draft',
          stats: {
            plays: 0,
            downloads: 0,
            likes: 0,
            rating: 0,
            reviewCount: 0
          }
        };
        setTracks([...tracks, newTrack]);
      }
    } else if (formMode === 'edit' && selectedAudio) {
      if (audioType === 'album') {
        setAlbums(albums.map(album => 
          album.id === selectedAudio.id 
            ? { ...album, ...data, updatedAt: new Date() }
            : album
        ));
      } else {
        setTracks(tracks.map(track => 
          track.id === selectedAudio.id 
            ? { ...track, ...data, updatedAt: new Date() }
            : track
        ));
      }
    } else if (formMode === 'delete' && selectedAudio) {
      if (audioType === 'album') {
        setAlbums(albums.filter(album => album.id !== selectedAudio.id));
      } else {
        setTracks(tracks.filter(track => track.id !== selectedAudio.id));
      }
    }
  };

  const audioCategories: AudioCategory[] = [
    {
      id: '1',
      name: 'Salah',
      description: 'Prayer-related audio content',
      color: '#3b82f6',
      icon: '🕌',
      trackCount: 15
    },
    {
      id: '2',
      name: 'Quran',
      description: 'Quran recitation and tafsir',
      color: '#10b981',
      icon: '📖',
      trackCount: 8
    },
    {
      id: '3',
      name: 'Dua',
      description: 'Supplications and prayers',
      color: '#8b5cf6',
      icon: '🤲',
      trackCount: 12
    },
    {
      id: '4',
      name: 'Nasheed',
      description: 'Islamic songs and hymns',
      color: '#f59e0b',
      icon: '🎵',
      trackCount: 20
    }
  ];

  return (
    <AudioContainer>
      <Header>
        <Title>Audio Management</Title>
        <AddButton onClick={() => handleAddAudio('track')}>
          <Plus size={20} />
          Upload Audio
        </AddButton>
      </Header>

      <StatsGrid>
        <StatCard>
          <StatHeader>
            <StatIcon color="#3b82f6">
              <Music size={20} />
            </StatIcon>
            <div>
              <StatValue>{stats.totalAlbums}</StatValue>
              <AudioStatLabel>Total Albums</AudioStatLabel>
            </div>
          </StatHeader>
        </StatCard>
        <StatCard>
          <StatHeader>
            <StatIcon color="#10b981">
              <Headphones size={20} />
            </StatIcon>
            <div>
              <StatValue>{stats.totalTracks}</StatValue>
              <AudioStatLabel>Total Tracks</AudioStatLabel>
            </div>
          </StatHeader>
        </StatCard>
        <StatCard>
          <StatHeader>
            <StatIcon color="#f59e0b">
              <Play size={20} />
            </StatIcon>
            <div>
              <StatValue>{stats.published}</StatValue>
              <AudioStatLabel>Published</AudioStatLabel>
            </div>
          </StatHeader>
        </StatCard>
        <StatCard>
          <StatHeader>
            <StatIcon color="#8b5cf6">
              <Volume2 size={20} />
            </StatIcon>
            <div>
              <StatValue>{stats.totalPlays.toLocaleString()}</StatValue>
              <AudioStatLabel>Total Plays</AudioStatLabel>
            </div>
          </StatHeader>
        </StatCard>
      </StatsGrid>

      <FiltersSection>
        <FiltersGrid>
          <FilterGroup>
            <FilterLabel>Search Audio</FilterLabel>
            <FilterInput
              type="text"
              placeholder="Search by title or artist..."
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
              <option value="archived">Archived</option>
            </FilterSelect>
          </FilterGroup>
          <FilterGroup>
            <FilterLabel>Category</FilterLabel>
            <FilterSelect
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="">All Categories</option>
              <option value="1">Salah</option>
              <option value="2">Quran</option>
              <option value="3">Dua</option>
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

      <TabsContainer>
        <Tab 
          active={activeTab === 'albums'} 
          onClick={() => setActiveTab('albums')}
        >
          Albums ({albums.length})
        </Tab>
        <Tab 
          active={activeTab === 'tracks'} 
          onClick={() => setActiveTab('tracks')}
        >
          Tracks ({tracks.length})
        </Tab>
      </TabsContainer>

      {activeTab === 'albums' && (
        <AlbumsGrid>
          {filteredAlbums.map((album) => (
            <AlbumCard key={album.id}>
              <AlbumImage>
                {album.image}
                <AlbumOverlay>
                  <Play size={48} color="white" />
                </AlbumOverlay>
              </AlbumImage>
              <AlbumContent>
                <AlbumHeader>
                  <AlbumTitle>{album.title}</AlbumTitle>
                  <AlbumStatus status={album.status}>
                    {album.status}
                  </AlbumStatus>
                </AlbumHeader>
                
                <AlbumArtist>{album.artist}</AlbumArtist>
                
                <AlbumDetails>
                  <AlbumDetail>
                    <Disc size={14} />
                    {album.trackCount} tracks
                  </AlbumDetail>
                  <AlbumDetail>
                    <Clock size={14} />
                    {formatDuration(album.duration)}
                  </AlbumDetail>
                  <AlbumDetail>
                    <User size={14} />
                    {album.category.name}
                  </AlbumDetail>
                </AlbumDetails>

                <AlbumStats>
                  <Stat>
                    <StatNumber>{album.stats.totalPlays}</StatNumber>
                    <StatLabel>Plays</StatLabel>
                  </Stat>
                  <Stat>
                    <StatNumber>{album.stats.totalDownloads}</StatNumber>
                    <StatLabel>Downloads</StatLabel>
                  </Stat>
                  <Stat>
                    <StatNumber>{album.stats.averageRating > 0 ? album.stats.averageRating.toFixed(1) : 'N/A'}</StatNumber>
                    <StatLabel>Rating</StatLabel>
                  </Stat>
                </AlbumStats>

                <AlbumActions>
                  <ActionButton>
                    <Play size={14} />
                    Play
                  </ActionButton>
                  <ActionButton variant="primary" onClick={() => handleEditAudio(album, 'album')}>
                    <Edit size={14} />
                    Edit
                  </ActionButton>
                  <ActionButton variant="danger" onClick={() => handleDeleteAudio(album, 'album')}>
                    <Trash2 size={14} />
                    Delete
                  </ActionButton>
                </AlbumActions>
              </AlbumContent>
            </AlbumCard>
          ))}
        </AlbumsGrid>
      )}

      {activeTab === 'tracks' && (
        <TracksList>
          {tracks.map((track, index) => (
            <TrackItem key={track.id}>
              <TrackNumber>{index + 1}</TrackNumber>
              <TrackInfo>
                <TrackTitle>{track.title}</TrackTitle>
                <TrackArtist>{track.artist}</TrackArtist>
              </TrackInfo>
              <TrackDuration>{formatDuration(track.duration)}</TrackDuration>
              <TrackActions>
                <TrackActionButton>
                  <Play size={16} />
                </TrackActionButton>
                <TrackActionButton>
                  <Download size={16} />
                </TrackActionButton>
                <TrackActionButton onClick={() => handleEditAudio(track, 'track')}>
                  <Edit size={16} />
                </TrackActionButton>
                <TrackActionButton onClick={() => handleDeleteAudio(track, 'track')}>
                  <Trash2 size={16} />
                </TrackActionButton>
              </TrackActions>
            </TrackItem>
          ))}
        </TracksList>
      )}

      <AudioForms
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        audio={selectedAudio}
        mode={formMode}
        categories={audioCategories}
        type={audioType}
      />
    </AudioContainer>
  );
};

export default Audio; 