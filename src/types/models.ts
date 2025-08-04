// ============================================================================
// ADMIN PANEL DATA MODELS
// ============================================================================

// ============================================================================
// USER MANAGEMENT MODELS
// ============================================================================

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: 'user' | 'admin' | 'moderator';
  status: 'active' | 'inactive' | 'suspended';
  createdAt: Date;
  lastLoginAt?: Date;
  preferences: UserPreferences;
  stats: UserStats;
}

export interface UserPreferences {
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
  privacy: {
    profileVisibility: 'public' | 'private' | 'friends';
    showEmail: boolean;
    showPhone: boolean;
  };
  audio: {
    autoPlay: boolean;
    downloadQuality: 'low' | 'medium' | 'high';
  };
}

export interface UserStats {
  eventsAttended: number;
  audioPlayed: number;
  favorites: number;
  totalPlayTime: number; // in minutes
  lastActivity: Date;
}

// ============================================================================
// NEWS & ANNOUNCEMENTS MODELS
// ============================================================================

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image?: string;
  type: 'breaking' | 'featured' | 'announcement' | 'general';
  status: 'draft' | 'published' | 'archived';
  author: string;
  location?: string;
  tags: string[];
  featured: boolean;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  views: number;
  likes: number;
}

export interface NewsCategory {
  id: string;
  name: string;
  description?: string;
  color: string;
  articleCount: number;
}

// ============================================================================
// PRAYER TIMES MODELS
// ============================================================================

export interface PrayerTime {
  id: string;
  date: Date;
  location: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  times: {
    fajr: string;
    sunrise: string;
    dhuhr: string;
    asr: string;
    maghrib: string;
    isha: string;
  };
  method: 'MWL' | 'ISNA' | 'Egypt' | 'Makkah' | 'Karachi' | 'Tehran' | 'Jafari';
  createdAt: Date;
  updatedAt: Date;
}

export interface PrayerLocation {
  id: string;
  name: string;
  address: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  timezone: string;
  method: 'MWL' | 'ISNA' | 'Egypt' | 'Makkah' | 'Karachi' | 'Tehran' | 'Jafari';
  isActive: boolean;
}

// ============================================================================
// EVENTS MODELS
// ============================================================================

export interface Event {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  image?: string;
  category: EventCategory;
  date: Date;
  startTime: string;
  endTime: string;
  location: string;
  address: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
  capacity: number;
  price: number;
  currency: string;
  status: 'draft' | 'published' | 'cancelled' | 'completed';
  organizer: string;
  contactEmail: string;
  contactPhone?: string;
  tags: string[];
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
  stats: EventStats;
}

export interface EventCategory {
  id: string;
  name: string;
  description?: string;
  color: string;
  icon: string;
  eventCount: number;
}

export interface EventBooking {
  id: string;
  eventId: string;
  userId: string;
  bookingNumber: string;
  numberOfTickets: number;
  totalAmount: number;
  currency: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'refunded';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  paymentMethod?: string;
  attendeeInfo: {
    name: string;
    email: string;
    phone?: string;
  };
  qrCode: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface EventStats {
  totalBookings: number;
  confirmedBookings: number;
  totalRevenue: number;
  averageRating: number;
  reviewCount: number;
}

// ============================================================================
// AUDIO CONTENT MODELS
// ============================================================================

export interface AudioAlbum {
  id: string;
  title: string;
  artist: string;
  description?: string;
  image?: string;
  category: AudioCategory;
  duration: number; // in seconds
  trackCount: number;
  status: 'draft' | 'published' | 'archived';
  featured: boolean;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  stats: AudioStats;
}

export interface AudioTrack {
  id: string;
  albumId: string;
  title: string;
  artist: string;
  duration: number; // in seconds
  fileUrl: string;
  fileSize: number; // in bytes
  quality: 'low' | 'medium' | 'high';
  status: 'draft' | 'published' | 'archived';
  featured: boolean;
  lyrics?: string;
  translation?: string;
  createdAt: Date;
  updatedAt: Date;
  stats: TrackStats;
}

export interface AudioCategory {
  id: string;
  name: string;
  description?: string;
  color: string;
  icon: string;
  trackCount: number;
}

export interface AudioStats {
  totalPlays: number;
  totalDownloads: number;
  totalLikes: number;
  averageRating: number;
  reviewCount: number;
}

export interface TrackStats {
  plays: number;
  downloads: number;
  likes: number;
  rating: number;
  reviewCount: number;
}

// ============================================================================
// NOTIFICATION MODELS
// ============================================================================

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  target: 'all' | 'specific' | 'category';
  targetIds?: string[];
  category?: string;
  status: 'draft' | 'scheduled' | 'sent' | 'cancelled';
  scheduledAt?: Date;
  sentAt?: Date;
  createdAt: Date;
  stats: NotificationStats;
}

export interface NotificationStats {
  totalRecipients: number;
  delivered: number;
  opened: number;
  clicked: number;
}

// ============================================================================
// ANALYTICS MODELS
// ============================================================================

export interface Analytics {
  users: UserAnalytics;
  events: EventAnalytics;
  audio: AudioAnalytics;
  content: ContentAnalytics;
  revenue: RevenueAnalytics;
}

export interface UserAnalytics {
  totalUsers: number;
  activeUsers: number;
  newUsers: number;
  userGrowth: number; // percentage
  topCountries: Array<{ country: string; count: number }>;
  userEngagement: {
    averageSessionDuration: number;
    averagePagesPerSession: number;
    bounceRate: number;
  };
}

export interface EventAnalytics {
  totalEvents: number;
  activeEvents: number;
  totalBookings: number;
  totalRevenue: number;
  averageEventRating: number;
  popularEventCategories: Array<{ category: string; count: number }>;
}

export interface AudioAnalytics {
  totalTracks: number;
  totalAlbums: number;
  totalPlays: number;
  totalDownloads: number;
  popularTracks: Array<{ track: string; plays: number }>;
  popularCategories: Array<{ category: string; plays: number }>;
}

export interface ContentAnalytics {
  totalArticles: number;
  totalViews: number;
  popularArticles: Array<{ title: string; views: number }>;
  contentEngagement: {
    averageTimeOnPage: number;
    averageScrollDepth: number;
  };
}

export interface RevenueAnalytics {
  totalRevenue: number;
  monthlyRevenue: number;
  revenueGrowth: number; // percentage
  topRevenueSources: Array<{ source: string; amount: number }>;
  refunds: number;
  netRevenue: number;
}

// ============================================================================
// SYSTEM CONFIGURATION MODELS
// ============================================================================

export interface SystemConfig {
  site: SiteConfig;
  email: EmailConfig;
  payment: PaymentConfig;
  audio: AudioConfig;
  notifications: NotificationConfig;
}

export interface SiteConfig {
  name: string;
  description: string;
  logo: string;
  favicon: string;
  primaryColor: string;
  secondaryColor: string;
  timezone: string;
  language: string;
  maintenanceMode: boolean;
  maintenanceMessage?: string;
}

export interface EmailConfig {
  provider: 'smtp' | 'sendgrid' | 'mailgun' | 'aws-ses';
  host?: string;
  port?: number;
  username?: string;
  password?: string;
  apiKey?: string;
  fromEmail: string;
  fromName: string;
  templates: EmailTemplate[];
}

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  variables: string[];
}

export interface PaymentConfig {
  provider: 'stripe' | 'paypal' | 'razorpay' | 'custom';
  apiKey?: string;
  secretKey?: string;
  webhookUrl?: string;
  currency: string;
  supportedCurrencies: string[];
}

export interface AudioConfig {
  maxFileSize: number; // in MB
  allowedFormats: string[];
  qualitySettings: {
    low: AudioQuality;
    medium: AudioQuality;
    high: AudioQuality;
  };
  storageProvider: 'local' | 'aws-s3' | 'google-cloud';
  cdnUrl?: string;
}

export interface AudioQuality {
  bitrate: number;
  sampleRate: number;
  channels: number;
}

export interface NotificationConfig {
  pushNotifications: boolean;
  emailNotifications: boolean;
  smsNotifications: boolean;
  defaultSettings: {
    push: boolean;
    email: boolean;
    sms: boolean;
  };
}

// ============================================================================
// API RESPONSE MODELS
// ============================================================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  pagination?: Pagination;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface ListResponse<T> {
  items: T[];
  pagination: Pagination;
}

// ============================================================================
// FORM MODELS
// ============================================================================

export interface LoginForm {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface CreateUserForm {
  name: string;
  email: string;
  phone?: string;
  role: 'user' | 'admin' | 'moderator';
  password: string;
  confirmPassword: string;
}

export interface CreateEventForm {
  title: string;
  description: string;
  shortDescription: string;
  categoryId: string;
  date: Date;
  startTime: string;
  endTime: string;
  location: string;
  address: string;
  capacity: number;
  price: number;
  organizer: string;
  contactEmail: string;
  contactPhone?: string;
  tags: string[];
  featured: boolean;
  image?: File;
}

export interface CreateNewsForm {
  title: string;
  excerpt: string;
  content: string;
  type: 'breaking' | 'featured' | 'announcement' | 'general';
  location?: string;
  tags: string[];
  featured: boolean;
  image?: File;
  publishedAt?: Date;
}

export interface CreateAudioForm {
  title: string;
  artist: string;
  description?: string;
  categoryId: string;
  albumId?: string;
  duration: number;
  file: File;
  lyrics?: string;
  translation?: string;
  featured: boolean;
  tags: string[];
}

// ============================================================================
// FILTER MODELS
// ============================================================================

export interface UserFilter {
  search?: string;
  role?: 'user' | 'admin' | 'moderator';
  status?: 'active' | 'inactive' | 'suspended';
  dateRange?: {
    start: Date;
    end: Date;
  };
}

export interface EventFilter {
  search?: string;
  categoryId?: string;
  status?: 'draft' | 'published' | 'cancelled' | 'completed';
  dateRange?: {
    start: Date;
    end: Date;
  };
  featured?: boolean;
}

export interface NewsFilter {
  search?: string;
  type?: 'breaking' | 'featured' | 'announcement' | 'general';
  status?: 'draft' | 'published' | 'archived';
  dateRange?: {
    start: Date;
    end: Date;
  };
  featured?: boolean;
}

export interface AudioFilter {
  search?: string;
  categoryId?: string;
  albumId?: string;
  status?: 'draft' | 'published' | 'archived';
  featured?: boolean;
}

// ============================================================================
// DASHBOARD MODELS
// ============================================================================

export interface DashboardData {
  overview: DashboardOverview;
  recentActivity: RecentActivity[];
  quickStats: QuickStats;
  charts: DashboardCharts;
}

export interface DashboardOverview {
  totalUsers: number;
  totalEvents: number;
  totalRevenue: number;
  totalAudioPlays: number;
  growth: {
    users: number;
    events: number;
    revenue: number;
    audio: number;
  };
}

export interface RecentActivity {
  id: string;
  type: 'user_registered' | 'event_created' | 'booking_made' | 'audio_uploaded' | 'news_published';
  title: string;
  description: string;
  timestamp: Date;
  userId?: string;
  userName?: string;
  metadata?: Record<string, any>;
}

export interface QuickStats {
  todayBookings: number;
  todayRevenue: number;
  todayAudioPlays: number;
  todayNewUsers: number;
}

export interface DashboardCharts {
  userGrowth: ChartData;
  revenueTrend: ChartData;
  eventBookings: ChartData;
  audioPlays: ChartData;
}

export interface ChartData {
  labels: string[];
  datasets: Array<{
    label: string;
    data: number[];
    backgroundColor?: string;
    borderColor?: string;
  }>;
}

// ============================================================================
// END OF MODELS
// ============================================================================ 