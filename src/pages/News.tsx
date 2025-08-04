import React, { useState } from 'react';
import styled from 'styled-components';
import { 
  Newspaper, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff,
  Calendar,
  User,
  Tag as TagIcon,
  TrendingUp,
  Star,
  AlertTriangle,
  CheckCircle,
  Clock,
  MapPin
} from 'lucide-react';
import { NewsArticle, NewsCategory } from '../types/models';

const NewsContainer = styled.div`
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

const NewsStatLabel = styled.div`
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

const ArticlesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 24px;
`;

const ArticleCard = styled.div`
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

const ArticleImage = styled.div`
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

const ArticleBadge = styled.div<{ type: string }>`
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  background: ${props => {
    switch (props.type) {
      case 'breaking': return '#ef4444';
      case 'featured': return '#f59e0b';
      case 'announcement': return '#10b981';
      default: return '#3b82f6';
    }
  }};
  color: white;
`;

const ArticleContent = styled.div`
  padding: 20px;
`;

const ArticleHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
`;

const ArticleTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
  flex: 1;
  line-height: 1.4;
`;

const ArticleStatus = styled.div<{ status: string }>`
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

const ArticleExcerpt = styled.p`
  color: #64748b;
  font-size: 0.875rem;
  line-height: 1.5;
  margin-bottom: 16px;
`;

const ArticleMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
`;

const ArticleDetail = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.875rem;
  color: #64748b;
`;

const ArticleStats = styled.div`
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

const ArticleActions = styled.div`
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

const TagsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 12px;
`;

const Tag = styled.span`
  padding: 2px 6px;
  background: #f1f5f9;
  border-radius: 4px;
  font-size: 0.75rem;
  color: #64748b;
`;

// Mock data
const mockArticles: NewsArticle[] = [
  {
    id: '1',
    title: 'Eid al-Fitr 2024: Global Celebrations Begin',
    excerpt: 'Muslims around the world celebrate Eid al-Fitr, marking the end of Ramadan. Communities gather for special prayers and festive celebrations.',
    content: 'Full article content here...',
    image: '🌙',
    type: 'breaking',
    status: 'published',
    author: 'Admin User',
    location: 'Global',
    tags: ['eid', 'ramadan', 'celebration'],
    featured: true,
    publishedAt: new Date('2024-03-10'),
    createdAt: new Date('2024-03-10'),
    updatedAt: new Date('2024-03-10'),
    views: 1250,
    likes: 89
  },
  {
    id: '2',
    title: 'New Islamic Center Opens in Downtown',
    excerpt: 'A beautiful new Islamic center featuring prayer halls, community spaces, and educational facilities opens its doors to the community.',
    content: 'Full article content here...',
    image: '🕌',
    type: 'announcement',
    status: 'published',
    author: 'Admin User',
    location: 'Downtown',
    tags: ['islamic-center', 'community', 'opening'],
    featured: true,
    publishedAt: new Date('2024-03-09'),
    createdAt: new Date('2024-03-09'),
    updatedAt: new Date('2024-03-09'),
    views: 890,
    likes: 45
  },
  {
    id: '3',
    title: 'Ramadan Food Drive Success',
    excerpt: 'Community members donated over 10,000 meals to families in need during the blessed month of Ramadan.',
    content: 'Full article content here...',
    image: '🤲',
    type: 'featured',
    status: 'published',
    author: 'Moderator User',
    location: 'Local Community',
    tags: ['ramadan', 'charity', 'food-drive'],
    featured: false,
    publishedAt: new Date('2024-03-08'),
    createdAt: new Date('2024-03-08'),
    updatedAt: new Date('2024-03-08'),
    views: 567,
    likes: 32
  },
  {
    id: '4',
    title: 'Islamic Art Exhibition This Weekend',
    excerpt: 'Experience beautiful Islamic calligraphy, architecture, and traditional arts at the upcoming exhibition.',
    content: 'Full article content here...',
    image: '🎨',
    type: 'announcement',
    status: 'draft',
    author: 'Admin User',
    location: 'Cultural Center',
    tags: ['art', 'exhibition', 'culture'],
    featured: false,
    createdAt: new Date('2024-03-07'),
    updatedAt: new Date('2024-03-07'),
    views: 0,
    likes: 0
  }
];

const News: React.FC = () => {
  const [articles, setArticles] = useState<NewsArticle[]>(mockArticles);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<string>('');

  const filteredArticles = articles.filter(article => {
    const matchesSearch = !searchQuery || 
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = !statusFilter || article.status === statusFilter;
    const matchesType = !typeFilter || article.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const stats = {
    total: articles.length,
    published: articles.filter(a => a.status === 'published').length,
    draft: articles.filter(a => a.status === 'draft').length,
    totalViews: articles.reduce((sum, article) => sum + article.views, 0),
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  const handlePublish = (articleId: string) => {
    setArticles(articles.map(article => 
      article.id === articleId 
        ? { ...article, status: 'published', publishedAt: new Date() }
        : article
    ));
  };

  const handleUnpublish = (articleId: string) => {
    setArticles(articles.map(article => 
      article.id === articleId 
        ? { ...article, status: 'draft' }
        : article
    ));
  };

  return (
    <NewsContainer>
      <Header>
        <Title>News Management</Title>
        <AddButton>
          <Plus size={20} />
          Create Article
        </AddButton>
      </Header>

      <StatsGrid>
        <StatCard>
          <StatHeader>
            <StatIcon color="#3b82f6">
              <Newspaper size={20} />
            </StatIcon>
            <div>
              <StatValue>{stats.total}</StatValue>
              <NewsStatLabel>Total Articles</NewsStatLabel>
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
              <NewsStatLabel>Published</NewsStatLabel>
            </div>
          </StatHeader>
        </StatCard>
        <StatCard>
          <StatHeader>
            <StatIcon color="#f59e0b">
              <Clock size={20} />
            </StatIcon>
            <div>
              <StatValue>{stats.draft}</StatValue>
              <NewsStatLabel>Draft</NewsStatLabel>
            </div>
          </StatHeader>
        </StatCard>
        <StatCard>
          <StatHeader>
            <StatIcon color="#10b981">
              <Eye size={20} />
            </StatIcon>
            <div>
              <StatValue>{stats.totalViews.toLocaleString()}</StatValue>
              <NewsStatLabel>Total Views</NewsStatLabel>
            </div>
          </StatHeader>
        </StatCard>
      </StatsGrid>

      <FiltersSection>
        <FiltersGrid>
          <FilterGroup>
            <FilterLabel>Search Articles</FilterLabel>
            <FilterInput
              type="text"
              placeholder="Search by title or content..."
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
            <FilterLabel>Type</FilterLabel>
            <FilterSelect
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="">All Types</option>
              <option value="breaking">Breaking</option>
              <option value="featured">Featured</option>
              <option value="announcement">Announcement</option>
              <option value="general">General</option>
            </FilterSelect>
          </FilterGroup>
        </FiltersGrid>
        <FilterActions>
          <FilterButton onClick={() => {
            setSearchQuery('');
            setStatusFilter('');
            setTypeFilter('');
          }}>
            Clear Filters
          </FilterButton>
          <FilterButton variant="primary">
            Apply Filters
          </FilterButton>
        </FilterActions>
      </FiltersSection>

      <ArticlesGrid>
        {filteredArticles.map((article) => (
          <ArticleCard key={article.id}>
            <ArticleImage>
              {article.image}
              <ArticleBadge type={article.type}>
                {article.type.toUpperCase()}
              </ArticleBadge>
            </ArticleImage>
            <ArticleContent>
              <ArticleHeader>
                <ArticleTitle>{article.title}</ArticleTitle>
                <ArticleStatus status={article.status}>
                  {article.status}
                </ArticleStatus>
              </ArticleHeader>
              
              <ArticleExcerpt>{article.excerpt}</ArticleExcerpt>
              
              <TagsContainer>
                {article.tags.map((tag, index) => (
                  <Tag key={index}>#{tag}</Tag>
                ))}
              </TagsContainer>
              
              <ArticleMeta>
                <ArticleDetail>
                  <User size={14} />
                  {article.author}
                </ArticleDetail>
                <ArticleDetail>
                  <Calendar size={14} />
                  {formatDate(article.createdAt)}
                </ArticleDetail>
                {article.location && (
                  <ArticleDetail>
                    <MapPin size={14} />
                    {article.location}
                  </ArticleDetail>
                )}
              </ArticleMeta>

              <ArticleStats>
                <Stat>
                  <StatNumber>{article.views}</StatNumber>
                  <StatLabel>Views</StatLabel>
                </Stat>
                <Stat>
                  <StatNumber>{article.likes}</StatNumber>
                  <StatLabel>Likes</StatLabel>
                </Stat>
                <Stat>
                  <StatNumber>{article.featured ? 'Yes' : 'No'}</StatNumber>
                  <StatLabel>Featured</StatLabel>
                </Stat>
              </ArticleStats>

              <ArticleActions>
                <ActionButton>
                  <Eye size={14} />
                  View
                </ActionButton>
                <ActionButton variant="primary">
                  <Edit size={14} />
                  Edit
                </ActionButton>
                {article.status === 'published' ? (
                  <ActionButton onClick={() => handleUnpublish(article.id)}>
                    <EyeOff size={14} />
                    Unpublish
                  </ActionButton>
                ) : (
                  <ActionButton variant="primary" onClick={() => handlePublish(article.id)}>
                    <CheckCircle size={14} />
                    Publish
                  </ActionButton>
                )}
              </ArticleActions>
            </ArticleContent>
          </ArticleCard>
        ))}
      </ArticlesGrid>
    </NewsContainer>
  );
};

export default News; 