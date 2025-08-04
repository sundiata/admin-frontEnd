import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { 
  X, 
  Calendar, 
  Clock, 
  MapPin, 
  DollarSign, 
  Users, 
  FileText,
  AlertTriangle,
  CheckCircle,
  Trash2,
  Edit,
  Plus,
  Image,
  Tag as TagIcon,
  Mail,
  Phone,
  Globe,
  Eye,
  EyeOff
} from 'lucide-react';
import { Event, EventCategory, CreateEventForm } from '../types/models';

// ============================================================================
// STYLED COMPONENTS
// ============================================================================

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
`;

const ModalContainer = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  max-width: 700px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  animation: slideIn 0.3s ease-out;

  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px 24px 0 24px;
  border-bottom: 1px solid #e2e8f0;
  margin-bottom: 24px;
`;

const ModalTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
`;

const CloseButton = styled.button`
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

const ModalContent = styled.div`
  padding: 0 24px 24px 24px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const FormLabel = styled.label`
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
`;

const FormInput = styled.input<{ hasError?: boolean }>`
  padding: 10px 12px;
  border: 1px solid ${props => props.hasError ? '#ef4444' : '#d1d5db'};
  border-radius: 8px;
  font-size: 0.875rem;
  transition: all 0.3s ease;
  background: white;

  &:focus {
    outline: none;
    border-color: ${props => props.hasError ? '#ef4444' : '#3b82f6'};
    box-shadow: 0 0 0 3px ${props => props.hasError ? 'rgba(239, 68, 68, 0.1)' : 'rgba(59, 130, 246, 0.1)'};
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

const FormSelect = styled.select<{ hasError?: boolean }>`
  padding: 10px 12px;
  border: 1px solid ${props => props.hasError ? '#ef4444' : '#d1d5db'};
  border-radius: 8px;
  font-size: 0.875rem;
  background: white;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${props => props.hasError ? '#ef4444' : '#3b82f6'};
    box-shadow: 0 0 0 3px ${props => props.hasError ? 'rgba(239, 68, 68, 0.1)' : 'rgba(59, 130, 246, 0.1)'};
  }
`;

const FormTextarea = styled.textarea<{ hasError?: boolean }>`
  padding: 10px 12px;
  border: 1px solid ${props => props.hasError ? '#ef4444' : '#d1d5db'};
  border-radius: 8px;
  font-size: 0.875rem;
  resize: vertical;
  min-height: 100px;
  transition: all 0.3s ease;
  background: white;

  &:focus {
    outline: none;
    border-color: ${props => props.hasError ? '#ef4444' : '#3b82f6'};
    box-shadow: 0 0 0 3px ${props => props.hasError ? 'rgba(239, 68, 68, 0.1)' : 'rgba(59, 130, 246, 0.1)'};
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

const ErrorMessage = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  color: #ef4444;
  margin-top: 4px;
`;

const SuccessMessage = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  color: #10b981;
  margin-top: 4px;
`;

const ModalActions = styled.div`
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  padding-top: 24px;
  border-top: 1px solid #e2e8f0;
  margin-top: 24px;
`;

const ActionButton = styled.button<{ variant?: 'primary' | 'secondary' | 'danger' }>`
  padding: 10px 20px;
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
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    background: ${props => {
      switch (props.variant) {
        case 'primary': return '#2563eb';
        case 'danger': return '#dc2626';
        default: return '#f9fafb';
      }
    }};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const DeleteConfirmation = styled.div`
  text-align: center;
  padding: 24px;
`;

const DeleteIcon = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #fee2e2;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px auto;
  color: #ef4444;
`;

const DeleteTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 8px 0;
`;

const DeleteText = styled.p`
  font-size: 0.875rem;
  color: #64748b;
  line-height: 1.5;
  margin: 0 0 24px 0;
`;

const EventInfo = styled.div`
  background: #f8fafc;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 20px;
`;

const EventInfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #e2e8f0;

  &:last-child {
    border-bottom: none;
  }
`;

const EventInfoLabel = styled.span`
  font-size: 0.875rem;
  color: #64748b;
  font-weight: 500;
`;

const EventInfoValue = styled.span`
  font-size: 0.875rem;
  color: #1e293b;
`;

const ImageUpload = styled.div`
  border: 2px dashed #d1d5db;
  border-radius: 8px;
  padding: 24px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &:hover {
    border-color: #3b82f6;
    background: #f8fafc;
  }

  &.has-image {
    border-style: solid;
    border-color: #3b82f6;
    background: #f8fafc;
  }
`;

const ImageUploadText = styled.div`
  color: #64748b;
  font-size: 0.875rem;
  margin-top: 8px;
`;

const ImagePreview = styled.div`
  position: relative;
  width: 100%;
  height: 200px;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 16px;
  background: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const PreviewImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const ImagePlaceholder = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: #64748b;
`;

const RemoveImageButton = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(0, 0, 0, 0.9);
  }
`;

const FileInput = styled.input`
  display: none;
`;

const UploadProgress = styled.div`
  width: 100%;
  height: 4px;
  background: #e2e8f0;
  border-radius: 2px;
  overflow: hidden;
  margin-top: 8px;
`;

const ProgressBar = styled.div<{ progress: number }>`
  height: 100%;
  background: linear-gradient(90deg, #3b82f6, #1d4ed8);
  width: ${props => props.progress}%;
  transition: width 0.3s ease;
`;

const TagsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
`;

const Tag = styled.span`
  background: #e0e7ff;
  color: #3730a3;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 4px;
`;

const RemoveTagButton = styled.button`
  background: none;
  border: none;
  color: #3730a3;
  cursor: pointer;
  padding: 0;
  font-size: 0.75rem;
  display: flex;
  align-items: center;
`;

const TagInput = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

const TagInputField = styled.input`
  flex: 1;
  padding: 6px 8px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.75rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const AddTagButton = styled.button`
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 6px 12px;
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #2563eb;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

// ============================================================================
// INTERFACES
// ============================================================================

interface EventFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  event?: Event;
  mode: 'add' | 'edit' | 'delete';
  categories: EventCategory[];
}

interface FormData {
  title: string;
  shortDescription: string;
  description: string;
  categoryId: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  address: string;
  capacity: number;
  price: number;
  currency: string;
  organizer: string;
  contactEmail: string;
  contactPhone: string;
  tags: string[];
  featured: boolean;
  image?: File;
}

interface FormErrors {
  title?: string;
  shortDescription?: string;
  description?: string;
  categoryId?: string;
  date?: string;
  startTime?: string;
  endTime?: string;
  location?: string;
  address?: string;
  capacity?: string;
  price?: string;
  currency?: string;
  organizer?: string;
  contactEmail?: string;
  contactPhone?: string;
  tags?: string;
  featured?: string;
}

// ============================================================================
// COMPONENT
// ============================================================================

const EventForms: React.FC<EventFormProps> = ({ 
  isOpen, 
  onClose, 
  onSubmit, 
  event, 
  mode,
  categories
}) => {
  const [formData, setFormData] = useState<FormData>({
    title: '',
    shortDescription: '',
    description: '',
    categoryId: '',
    date: '',
    startTime: '',
    endTime: '',
    location: '',
    address: '',
    capacity: 0,
    price: 0,
    currency: 'USD',
    organizer: '',
    contactEmail: '',
    contactPhone: '',
    tags: [],
    featured: false
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newTag, setNewTag] = useState('');
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (event && mode === 'edit') {
      setFormData({
        title: event.title,
        shortDescription: event.shortDescription,
        description: event.description,
        categoryId: event.category.id,
        date: new Date(event.date).toISOString().split('T')[0],
        startTime: event.startTime,
        endTime: event.endTime,
        location: event.location,
        address: event.address,
        capacity: event.capacity,
        price: event.price,
        currency: event.currency,
        organizer: event.organizer,
        contactEmail: event.contactEmail,
        contactPhone: event.contactPhone || '',
        tags: event.tags,
        featured: event.featured
      });
      
      // Set existing image preview if available
      if (event.image && !event.image.startsWith('🕌')) {
        setImagePreview(event.image);
      }
    } else if (mode === 'add') {
      setFormData({
        title: '',
        shortDescription: '',
        description: '',
        categoryId: '',
        date: '',
        startTime: '',
        endTime: '',
        location: '',
        address: '',
        capacity: 0,
        price: 0,
        currency: 'USD',
        organizer: '',
        contactEmail: '',
        contactPhone: '',
        tags: [],
        featured: false
      });
      
      // Clear image state for new events
      setSelectedImage(null);
      setImagePreview('');
    }
    setErrors({});
  }, [event, mode]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Title validation
    if (!formData.title.trim()) {
      newErrors.title = 'Event title is required';
    } else if (formData.title.length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }

    // Description validation
    if (!formData.description.trim()) {
      newErrors.description = 'Event description is required';
    } else if (formData.description.length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }

    // Category validation
    if (!formData.categoryId) {
      newErrors.categoryId = 'Please select a category';
    }

    // Date validation
    if (!formData.date) {
      newErrors.date = 'Event date is required';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.date = 'Event date cannot be in the past';
      }
    }

    // Time validation
    if (!formData.startTime) {
      newErrors.startTime = 'Start time is required';
    }
    if (!formData.endTime) {
      newErrors.endTime = 'End time is required';
    }
    if (formData.startTime && formData.endTime && formData.startTime >= formData.endTime) {
      newErrors.endTime = 'End time must be after start time';
    }

    // Location validation
    if (!formData.location.trim()) {
      newErrors.location = 'Event location is required';
    }

    // Address validation
    if (!formData.address.trim()) {
      newErrors.address = 'Event address is required';
    }

    // Capacity validation
    if (formData.capacity <= 0) {
      newErrors.capacity = 'Capacity must be greater than 0';
    }

    // Price validation
    if (formData.price < 0) {
      newErrors.price = 'Price cannot be negative';
    }

    // Organizer validation
    if (!formData.organizer.trim()) {
      newErrors.organizer = 'Organizer name is required';
    }

    // Contact email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.contactEmail.trim()) {
      newErrors.contactEmail = 'Contact email is required';
    } else if (!emailRegex.test(formData.contactEmail)) {
      newErrors.contactEmail = 'Please enter a valid email address';
    }

    setErrors(newErrors as FormErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      let imageUrl = '';
      
      // Upload image if selected
      if (selectedImage) {
        try {
          imageUrl = await handleImageUpload(selectedImage);
        } catch (error) {
          alert('Failed to upload image. Please try again.');
          setIsSubmitting(false);
          return;
        }
      }

      const selectedCategory = categories.find(cat => cat.id === formData.categoryId);
      if (!selectedCategory) {
        throw new Error('Selected category not found');
      }

      const submitData = {
        ...formData,
        id: event?.id || Date.now().toString(),
        category: selectedCategory,
        image: imageUrl || event?.image || '🕌', // Use uploaded image or default
        createdAt: event?.createdAt || new Date(),
        updatedAt: new Date(),
        status: event?.status || 'draft',
        stats: event?.stats || {
          totalBookings: 0,
          confirmedBookings: 0,
          totalRevenue: 0,
          averageRating: 0,
          reviewCount: 0
        }
      };

      onSubmit(submitData);
      onClose();
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      onSubmit({ id: event?.id });
      onClose();
    } catch (error) {
      console.error('Error deleting event:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData({
        ...formData,
        tags: [...formData.tags, newTag.trim()]
      });
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(tag => tag !== tagToRemove)
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file (JPEG, PNG, GIF, etc.)');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Image file size must be less than 5MB');
        return;
      }

      setSelectedImage(file);
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUpload = async (file: File): Promise<string> => {
    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 100);

    try {
      // Simulate API upload
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate successful upload
      const imageUrl = `https://example.com/uploads/${Date.now()}_${file.name}`;
      
      setUploadProgress(100);
      setTimeout(() => {
        setIsUploading(false);
        setUploadProgress(0);
      }, 500);

      return imageUrl;
    } catch (error) {
      setIsUploading(false);
      setUploadProgress(0);
      throw new Error('Failed to upload image');
    }
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    setImagePreview('');
    setUploadProgress(0);
    setIsUploading(false);
  };

  const handleImageUploadClick = () => {
    const fileInput = document.getElementById('event-image-upload') as HTMLInputElement;
    if (fileInput) {
      fileInput.click();
    }
  };

  if (!isOpen) return null;

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>
            {mode === 'add' && 'Create New Event'}
            {mode === 'edit' && 'Edit Event'}
            {mode === 'delete' && 'Delete Event'}
          </ModalTitle>
          <CloseButton onClick={onClose}>
            <X size={20} />
          </CloseButton>
        </ModalHeader>

        <ModalContent>
          {mode === 'delete' ? (
            <DeleteConfirmation>
              <DeleteIcon>
                <AlertTriangle size={32} />
              </DeleteIcon>
              <DeleteTitle>Delete Event</DeleteTitle>
              <DeleteText>
                Are you sure you want to delete <strong>{event?.title}</strong>? 
                This action cannot be undone and will permanently remove the event 
                and all associated bookings.
              </DeleteText>
              <ModalActions>
                <ActionButton onClick={onClose}>
                  Cancel
                </ActionButton>
                <ActionButton 
                  variant="danger" 
                  onClick={handleDelete}
                  disabled={isSubmitting}
                >
                  <Trash2 size={16} />
                  {isSubmitting ? 'Deleting...' : 'Delete Event'}
                </ActionButton>
              </ModalActions>
            </DeleteConfirmation>
          ) : (
            <>
              {mode === 'edit' && event && (
                <EventInfo>
                  <EventInfoRow>
                    <EventInfoLabel>Event ID:</EventInfoLabel>
                    <EventInfoValue>{event.id}</EventInfoValue>
                  </EventInfoRow>
                  <EventInfoRow>
                    <EventInfoLabel>Status:</EventInfoLabel>
                    <EventInfoValue>{event.status}</EventInfoValue>
                  </EventInfoRow>
                  <EventInfoRow>
                    <EventInfoLabel>Created:</EventInfoLabel>
                    <EventInfoValue>
                      {new Date(event.createdAt).toLocaleDateString()}
                    </EventInfoValue>
                  </EventInfoRow>
                  <EventInfoRow>
                    <EventInfoLabel>Total Bookings:</EventInfoLabel>
                    <EventInfoValue>{event.stats.totalBookings}</EventInfoValue>
                  </EventInfoRow>
                </EventInfo>
              )}

              <Form onSubmit={handleSubmit}>
                <FormRow>
                  <FormGroup>
                    <FormLabel>Event Title *</FormLabel>
                    <FormInput
                      type="text"
                      placeholder="Enter event title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      hasError={!!errors.title}
                    />
                    {errors.title && (
                      <ErrorMessage>
                        <AlertTriangle size={12} />
                        {errors.title}
                      </ErrorMessage>
                    )}
                  </FormGroup>

                  <FormGroup>
                    <FormLabel>Category *</FormLabel>
                    <FormSelect
                      value={formData.categoryId}
                      onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                      hasError={!!errors.categoryId}
                    >
                      <option value="">Select a category</option>
                      {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </FormSelect>
                    {errors.categoryId && (
                      <ErrorMessage>
                        <AlertTriangle size={12} />
                        {errors.categoryId}
                      </ErrorMessage>
                    )}
                  </FormGroup>
                </FormRow>

                <FormGroup>
                  <FormLabel>Short Description</FormLabel>
                  <FormInput
                    type="text"
                    placeholder="Brief description for listings"
                    value={formData.shortDescription}
                    onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  />
                </FormGroup>

                <FormGroup>
                  <FormLabel>Full Description *</FormLabel>
                  <FormTextarea
                    placeholder="Detailed event description..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    hasError={!!errors.description}
                  />
                  {errors.description && (
                    <ErrorMessage>
                      <AlertTriangle size={12} />
                      {errors.description}
                    </ErrorMessage>
                  )}
                </FormGroup>

                <FormGroup>
                  <FormLabel>Event Image</FormLabel>
                  <FileInput
                    id="event-image-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageSelect}
                  />
                  
                  {imagePreview ? (
                    <ImagePreview>
                      <PreviewImage src={imagePreview} alt="Event preview" />
                      <RemoveImageButton onClick={handleRemoveImage}>
                        <X size={16} />
                      </RemoveImageButton>
                    </ImagePreview>
                  ) : (
                    <ImageUpload 
                      onClick={handleImageUploadClick}
                      className={selectedImage ? 'has-image' : ''}
                    >
                      <ImagePlaceholder>
                        <Image size={48} color="#64748b" />
                        <div>
                          <strong>Click to upload image</strong>
                          <ImageUploadText>
                            PNG, JPG, GIF up to 5MB
                          </ImageUploadText>
                        </div>
                      </ImagePlaceholder>
                    </ImageUpload>
                  )}
                  
                  {isUploading && (
                    <UploadProgress>
                      <ProgressBar progress={uploadProgress} />
                    </UploadProgress>
                  )}
                </FormGroup>

                <FormRow>
                  <FormGroup>
                    <FormLabel>Event Date *</FormLabel>
                    <FormInput
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      hasError={!!errors.date}
                    />
                    {errors.date && (
                      <ErrorMessage>
                        <AlertTriangle size={12} />
                        {errors.date}
                      </ErrorMessage>
                    )}
                  </FormGroup>

                  <FormGroup>
                    <FormLabel>Featured Event</FormLabel>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
                      <input
                        type="checkbox"
                        checked={formData.featured}
                        onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                        style={{ width: '16px', height: '16px' }}
                      />
                      <span style={{ fontSize: '0.875rem', color: '#374151' }}>
                        Mark as featured event
                      </span>
                    </div>
                  </FormGroup>
                </FormRow>

                <FormRow>
                  <FormGroup>
                    <FormLabel>Start Time *</FormLabel>
                    <FormInput
                      type="time"
                      value={formData.startTime}
                      onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                      hasError={!!errors.startTime}
                    />
                    {errors.startTime && (
                      <ErrorMessage>
                        <AlertTriangle size={12} />
                        {errors.startTime}
                      </ErrorMessage>
                    )}
                  </FormGroup>

                  <FormGroup>
                    <FormLabel>End Time *</FormLabel>
                    <FormInput
                      type="time"
                      value={formData.endTime}
                      onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                      hasError={!!errors.endTime}
                    />
                    {errors.endTime && (
                      <ErrorMessage>
                        <AlertTriangle size={12} />
                        {errors.endTime}
                      </ErrorMessage>
                    )}
                  </FormGroup>
                </FormRow>

                <FormRow>
                  <FormGroup>
                    <FormLabel>Location *</FormLabel>
                    <FormInput
                      type="text"
                      placeholder="Event location"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      hasError={!!errors.location}
                    />
                    {errors.location && (
                      <ErrorMessage>
                        <AlertTriangle size={12} />
                        {errors.location}
                      </ErrorMessage>
                    )}
                  </FormGroup>

                  <FormGroup>
                    <FormLabel>Address *</FormLabel>
                    <FormInput
                      type="text"
                      placeholder="Full address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      hasError={!!errors.address}
                    />
                    {errors.address && (
                      <ErrorMessage>
                        <AlertTriangle size={12} />
                        {errors.address}
                      </ErrorMessage>
                    )}
                  </FormGroup>
                </FormRow>

                <FormRow>
                  <FormGroup>
                    <FormLabel>Capacity *</FormLabel>
                    <FormInput
                      type="number"
                      placeholder="Maximum attendees"
                      value={formData.capacity}
                      onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) || 0 })}
                      hasError={!!errors.capacity}
                      min="1"
                    />
                    {errors.capacity && (
                      <ErrorMessage>
                        <AlertTriangle size={12} />
                        {errors.capacity}
                      </ErrorMessage>
                    )}
                  </FormGroup>

                  <FormGroup>
                    <FormLabel>Price</FormLabel>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <FormSelect
                        value={formData.currency}
                        onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                        style={{ width: '80px' }}
                      >
                        <option value="USD">USD</option>
                        <option value="EUR">EUR</option>
                        <option value="GBP">GBP</option>
                        <option value="SAR">SAR</option>
                      </FormSelect>
                      <FormInput
                        type="number"
                        placeholder="0.00"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                        hasError={!!errors.price}
                        min="0"
                        step="0.01"
                        style={{ flex: 1 }}
                      />
                    </div>
                    {errors.price && (
                      <ErrorMessage>
                        <AlertTriangle size={12} />
                        {errors.price}
                      </ErrorMessage>
                    )}
                  </FormGroup>
                </FormRow>

                <FormRow>
                  <FormGroup>
                    <FormLabel>Organizer *</FormLabel>
                    <FormInput
                      type="text"
                      placeholder="Organizer name"
                      value={formData.organizer}
                      onChange={(e) => setFormData({ ...formData, organizer: e.target.value })}
                      hasError={!!errors.organizer}
                    />
                    {errors.organizer && (
                      <ErrorMessage>
                        <AlertTriangle size={12} />
                        {errors.organizer}
                      </ErrorMessage>
                    )}
                  </FormGroup>

                  <FormGroup>
                    <FormLabel>Contact Email *</FormLabel>
                    <FormInput
                      type="email"
                      placeholder="contact@example.com"
                      value={formData.contactEmail}
                      onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                      hasError={!!errors.contactEmail}
                    />
                    {errors.contactEmail && (
                      <ErrorMessage>
                        <AlertTriangle size={12} />
                        {errors.contactEmail}
                      </ErrorMessage>
                    )}
                  </FormGroup>
                </FormRow>

                <FormGroup>
                  <FormLabel>Contact Phone</FormLabel>
                  <FormInput
                    type="tel"
                    placeholder="+1 234 567 8900"
                    value={formData.contactPhone}
                    onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                  />
                </FormGroup>

                <FormGroup>
                  <FormLabel>Tags</FormLabel>
                  <TagInput>
                    <TagInputField
                      type="text"
                      placeholder="Add a tag..."
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                      onKeyPress={handleKeyPress}
                    />
                    <AddTagButton 
                      onClick={handleAddTag}
                      disabled={!newTag.trim()}
                    >
                      Add
                    </AddTagButton>
                  </TagInput>
                  {formData.tags.length > 0 && (
                    <TagsContainer>
                      {formData.tags.map((tag, index) => (
                        <Tag key={index}>
                          {tag}
                          <RemoveTagButton onClick={() => handleRemoveTag(tag)}>
                            ×
                          </RemoveTagButton>
                        </Tag>
                      ))}
                    </TagsContainer>
                  )}
                </FormGroup>

                <ModalActions>
                  <ActionButton type="button" onClick={onClose}>
                    Cancel
                  </ActionButton>
                  <ActionButton 
                    type="submit" 
                    variant="primary"
                    disabled={isSubmitting}
                  >
                    {mode === 'add' && <Plus size={16} />}
                    {mode === 'edit' && <Edit size={16} />}
                    {isSubmitting 
                      ? (mode === 'add' ? 'Creating...' : 'Saving...') 
                      : (mode === 'add' ? 'Create Event' : 'Save Changes')
                    }
                  </ActionButton>
                </ModalActions>
              </Form>
            </>
          )}
        </ModalContent>
      </ModalContainer>
    </ModalOverlay>
  );
};

export default EventForms; 