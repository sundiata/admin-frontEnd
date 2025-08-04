import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { 
  X, 
  Music, 
  Upload, 
  FileAudio, 
  Clock, 
  User, 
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
  EyeOff,
  Play,
  Pause,
  Volume2,
  Download,
  Disc,
  Headphones
} from 'lucide-react';
import { AudioAlbum, AudioTrack, AudioCategory, CreateAudioForm } from '../types/models';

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
  max-width: 800px;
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

const AudioInfo = styled.div`
  background: #f8fafc;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 20px;
`;

const AudioInfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #e2e8f0;

  &:last-child {
    border-bottom: none;
  }
`;

const AudioInfoLabel = styled.span`
  font-size: 0.875rem;
  color: #64748b;
  font-weight: 500;
`;

const AudioInfoValue = styled.span`
  font-size: 0.875rem;
  color: #1e293b;
`;

const AudioUpload = styled.div`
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

  &.has-audio {
    border-style: solid;
    border-color: #3b82f6;
    background: #f8fafc;
  }
`;

const AudioUploadText = styled.div`
  color: #64748b;
  font-size: 0.875rem;
  margin-top: 8px;
`;

const AudioPreview = styled.div`
  position: relative;
  width: 100%;
  padding: 16px;
  border-radius: 8px;
  background: #f8fafc;
  margin-bottom: 16px;
  border: 1px solid #e2e8f0;
`;

const PreviewImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 6px;
`;

const AudioPlayer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: white;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
`;

const AudioControls = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const AudioControlButton = styled.button`
  background: none;
  border: none;
  color: #64748b;
  cursor: pointer;
  padding: 8px;
  border-radius: 4px;
  transition: all 0.3s ease;

  &:hover {
    background: #f1f5f9;
    color: #3b82f6;
  }
`;

const AudioProgress = styled.div`
  flex: 1;
  height: 4px;
  background: #e2e8f0;
  border-radius: 2px;
  overflow: hidden;
  margin: 0 12px;
`;

const ProgressBar = styled.div<{ progress: number }>`
  height: 100%;
  background: linear-gradient(90deg, #3b82f6, #1d4ed8);
  width: ${props => props.progress}%;
  transition: width 0.3s ease;
`;

const AudioDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`;

const AudioTitle = styled.div`
  font-weight: 600;
  color: #1e293b;
  font-size: 0.875rem;
`;

const AudioMeta = styled.div`
  font-size: 0.75rem;
  color: #64748b;
`;

const RemoveAudioButton = styled.button`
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

const QualitySelector = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 8px;
`;

const QualityOption = styled.label<{ selected: boolean }>`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid ${props => props.selected ? '#3b82f6' : '#d1d5db'};
  background: ${props => props.selected ? '#eff6ff' : 'white'};
  color: ${props => props.selected ? '#1e40af' : '#374151'};

  &:hover {
    border-color: #3b82f6;
    background: #eff6ff;
  }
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

interface AudioFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  audio?: AudioTrack | AudioAlbum;
  mode: 'add' | 'edit' | 'delete';
  categories: AudioCategory[];
  type: 'track' | 'album';
}

interface FormData {
  title: string;
  artist: string;
  description: string;
  categoryId: string;
  albumId?: string;
  duration: number;
  quality: 'low' | 'medium' | 'high';
  lyrics?: string;
  translation?: string;
  featured: boolean;
  tags: string[];
  audioFile?: File;
  imageFile?: File;
}

interface FormErrors {
  title?: string;
  artist?: string;
  description?: string;
  categoryId?: string;
  albumId?: string;
  duration?: string;
  quality?: string;
  lyrics?: string;
  translation?: string;
  featured?: string;
  tags?: string;
  audioFile?: string;
  imageFile?: string;
}

// ============================================================================
// COMPONENT
// ============================================================================

const AudioForms: React.FC<AudioFormProps> = ({ 
  isOpen, 
  onClose, 
  onSubmit, 
  audio, 
  mode,
  categories,
  type
}) => {
  const [formData, setFormData] = useState<FormData>({
    title: '',
    artist: '',
    description: '',
    categoryId: '',
    albumId: '',
    duration: 0,
    quality: 'medium',
    lyrics: '',
    translation: '',
    featured: false,
    tags: []
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newTag, setNewTag] = useState('');
  const [selectedAudioFile, setSelectedAudioFile] = useState<File | null>(null);
  const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);
  const [audioPreview, setAudioPreview] = useState<string>('');
  const [imagePreview, setImagePreview] = useState<string>('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (audio && mode === 'edit') {
      if (type === 'track') {
        const track = audio as AudioTrack;
        setFormData({
          title: track.title,
          artist: track.artist,
          description: '',
          categoryId: '',
          albumId: track.albumId,
          duration: track.duration,
          quality: track.quality,
          lyrics: track.lyrics || '',
          translation: track.translation || '',
          featured: track.featured,
          tags: [] // Tracks don't have tags in the model
        });
      } else {
        const album = audio as AudioAlbum;
        setFormData({
          title: album.title,
          artist: album.artist,
          description: album.description || '',
          categoryId: album.category.id,
          albumId: '',
          duration: album.duration,
          quality: 'medium',
          lyrics: '',
          translation: '',
          featured: album.featured,
          tags: album.tags
        });
      }
    } else if (mode === 'add') {
      setFormData({
        title: '',
        artist: '',
        description: '',
        categoryId: '',
        albumId: '',
        duration: 0,
        quality: 'medium',
        lyrics: '',
        translation: '',
        featured: false,
        tags: []
      });
    }
    setErrors({});
    setSelectedAudioFile(null);
    setSelectedImageFile(null);
    setAudioPreview('');
    setImagePreview('');
  }, [audio, mode, type]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Title validation
    if (!formData.title.trim()) {
      newErrors.title = 'Audio title is required';
    } else if (formData.title.length < 2) {
      newErrors.title = 'Title must be at least 2 characters';
    }

    // Artist validation
    if (!formData.artist.trim()) {
      newErrors.artist = 'Artist name is required';
    }

    // Category validation (for albums)
    if (type === 'album' && !formData.categoryId) {
      newErrors.categoryId = 'Please select a category';
    }

    // Duration validation
    if (formData.duration <= 0) {
      newErrors.duration = 'Duration must be greater than 0';
    }

    // Audio file validation (for new tracks)
    if (mode === 'add' && type === 'track' && !selectedAudioFile) {
      newErrors.audioFile = 'Audio file is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      let audioUrl = '';
      let imageUrl = '';
      
      // Upload audio file if selected
      if (selectedAudioFile) {
        try {
          audioUrl = await handleAudioUpload(selectedAudioFile);
        } catch (error) {
          alert('Failed to upload audio file. Please try again.');
          setIsSubmitting(false);
          return;
        }
      }

      // Upload image file if selected
      if (selectedImageFile) {
        try {
          imageUrl = await handleImageUpload(selectedImageFile);
        } catch (error) {
          alert('Failed to upload image. Please try again.');
          setIsSubmitting(false);
          return;
        }
      }

      const selectedCategory = categories.find(cat => cat.id === formData.categoryId);
      
      const submitData = {
        ...formData,
        id: audio?.id || Date.now().toString(),
        category: selectedCategory,
        fileUrl: audioUrl || (audio as AudioTrack)?.fileUrl || '',
        fileSize: selectedAudioFile?.size || (audio as AudioTrack)?.fileSize || 0,
        image: imageUrl || (audio as AudioAlbum)?.image || '🎵',
        createdAt: audio?.createdAt || new Date(),
        updatedAt: new Date(),
        status: audio?.status || 'draft',
        stats: audio?.stats || {
          plays: 0,
          downloads: 0,
          likes: 0,
          rating: 0,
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
      onSubmit({ id: audio?.id });
      onClose();
    } catch (error) {
      console.error('Error deleting audio:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAudioSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('audio/')) {
        alert('Please select a valid audio file (MP3, WAV, etc.)');
        return;
      }

      // Validate file size (max 50MB)
      if (file.size > 50 * 1024 * 1024) {
        alert('Audio file size must be less than 50MB');
        return;
      }

      setSelectedAudioFile(file);
      
      // Create audio preview
      const audioUrl = URL.createObjectURL(file);
      setAudioPreview(audioUrl);
      
      // Get duration
      const audio = new Audio(audioUrl);
      audio.addEventListener('loadedmetadata', () => {
        setDuration(audio.duration);
        setFormData(prev => ({ ...prev, duration: Math.round(audio.duration) }));
      });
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

      setSelectedImageFile(file);
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAudioUpload = async (file: File): Promise<string> => {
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
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Simulate successful upload
      const audioUrl = `https://example.com/audio/${Date.now()}_${file.name}`;
      
      setUploadProgress(100);
      setTimeout(() => {
        setIsUploading(false);
        setUploadProgress(0);
      }, 500);

      return audioUrl;
    } catch (error) {
      setIsUploading(false);
      setUploadProgress(0);
      throw new Error('Failed to upload audio file');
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
      const imageUrl = `https://example.com/images/${Date.now()}_${file.name}`;
      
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

  const handleRemoveAudio = () => {
    setSelectedAudioFile(null);
    setAudioPreview('');
    setDuration(0);
    setCurrentTime(0);
    setIsPlaying(false);
  };

  const handleRemoveImage = () => {
    setSelectedImageFile(null);
    setImagePreview('');
  };

  const handleAudioUploadClick = () => {
    const fileInput = document.getElementById('audio-file-upload') as HTMLInputElement;
    if (fileInput) {
      fileInput.click();
    }
  };

  const handleImageUploadClick = () => {
    const fileInput = document.getElementById('audio-image-upload') as HTMLInputElement;
    if (fileInput) {
      fileInput.click();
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

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const formatFileSize = (bytes: number) => {
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  };

  if (!isOpen) return null;

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>
            {mode === 'add' && `Create New ${type === 'album' ? 'Album' : 'Track'}`}
            {mode === 'edit' && `Edit ${type === 'album' ? 'Album' : 'Track'}`}
            {mode === 'delete' && `Delete ${type === 'album' ? 'Album' : 'Track'}`}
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
              <DeleteTitle>Delete {type === 'album' ? 'Album' : 'Track'}</DeleteTitle>
              <DeleteText>
                Are you sure you want to delete <strong>{audio?.title}</strong>? 
                This action cannot be undone and will permanently remove the {type} 
                and all associated data.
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
                  {isSubmitting ? 'Deleting...' : `Delete ${type === 'album' ? 'Album' : 'Track'}`}
                </ActionButton>
              </ModalActions>
            </DeleteConfirmation>
          ) : (
            <>
              {mode === 'edit' && audio && (
                <AudioInfo>
                  <AudioInfoRow>
                    <AudioInfoLabel>Audio ID:</AudioInfoLabel>
                    <AudioInfoValue>{audio.id}</AudioInfoValue>
                  </AudioInfoRow>
                  <AudioInfoRow>
                    <AudioInfoLabel>Status:</AudioInfoLabel>
                    <AudioInfoValue>{audio.status}</AudioInfoValue>
                  </AudioInfoRow>
                  <AudioInfoRow>
                    <AudioInfoLabel>Created:</AudioInfoLabel>
                    <AudioInfoValue>
                      {new Date(audio.createdAt).toLocaleDateString()}
                    </AudioInfoValue>
                  </AudioInfoRow>
                  {type === 'track' && (
                    <AudioInfoRow>
                      <AudioInfoLabel>File Size:</AudioInfoLabel>
                      <AudioInfoValue>{formatFileSize((audio as AudioTrack).fileSize)}</AudioInfoValue>
                    </AudioInfoRow>
                  )}
                </AudioInfo>
              )}

              <Form onSubmit={handleSubmit}>
                <FormRow>
                  <FormGroup>
                    <FormLabel>Title *</FormLabel>
                    <FormInput
                      type="text"
                      placeholder={`Enter ${type} title`}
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
                    <FormLabel>Artist *</FormLabel>
                    <FormInput
                      type="text"
                      placeholder="Enter artist name"
                      value={formData.artist}
                      onChange={(e) => setFormData({ ...formData, artist: e.target.value })}
                      hasError={!!errors.artist}
                    />
                    {errors.artist && (
                      <ErrorMessage>
                        <AlertTriangle size={12} />
                        {errors.artist}
                      </ErrorMessage>
                    )}
                  </FormGroup>
                </FormRow>

                {type === 'album' && (
                  <FormRow>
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

                    <FormGroup>
                      <FormLabel>Featured {type === 'album' ? 'Album' : 'Track'}</FormLabel>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
                        <input
                          type="checkbox"
                          checked={formData.featured}
                          onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                          style={{ width: '16px', height: '16px' }}
                        />
                        <span style={{ fontSize: '0.875rem', color: '#374151' }}>
                          Mark as featured
                        </span>
                      </div>
                    </FormGroup>
                  </FormRow>
                )}

                {type === 'track' && (
                  <FormRow>
                    <FormGroup>
                      <FormLabel>Album (Optional)</FormLabel>
                      <FormInput
                        type="text"
                        placeholder="Enter album name"
                        value={formData.albumId}
                        onChange={(e) => setFormData({ ...formData, albumId: e.target.value })}
                      />
                    </FormGroup>

                    <FormGroup>
                      <FormLabel>Duration (seconds)</FormLabel>
                      <FormInput
                        type="number"
                        placeholder="0"
                        value={formData.duration}
                        onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) || 0 })}
                        hasError={!!errors.duration}
                        min="1"
                      />
                      {errors.duration && (
                        <ErrorMessage>
                          <AlertTriangle size={12} />
                          {errors.duration}
                        </ErrorMessage>
                      )}
                    </FormGroup>
                  </FormRow>
                )}

                <FormGroup>
                  <FormLabel>Description</FormLabel>
                  <FormTextarea
                    placeholder={`Enter ${type} description...`}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </FormGroup>

                {type === 'track' && (
                  <>
                    <FormGroup>
                      <FormLabel>Audio Quality</FormLabel>
                      <QualitySelector>
                        <QualityOption selected={formData.quality === 'low'}>
                          <input
                            type="radio"
                            name="quality"
                            value="low"
                            checked={formData.quality === 'low'}
                            onChange={(e) => setFormData({ ...formData, quality: e.target.value as any })}
                          />
                          Low (128kbps)
                        </QualityOption>
                        <QualityOption selected={formData.quality === 'medium'}>
                          <input
                            type="radio"
                            name="quality"
                            value="medium"
                            checked={formData.quality === 'medium'}
                            onChange={(e) => setFormData({ ...formData, quality: e.target.value as any })}
                          />
                          Medium (192kbps)
                        </QualityOption>
                        <QualityOption selected={formData.quality === 'high'}>
                          <input
                            type="radio"
                            name="quality"
                            value="high"
                            checked={formData.quality === 'high'}
                            onChange={(e) => setFormData({ ...formData, quality: e.target.value as any })}
                          />
                          High (320kbps)
                        </QualityOption>
                      </QualitySelector>
                    </FormGroup>

                    <FormGroup>
                      <FormLabel>Audio File {mode === 'add' ? '*' : '(leave empty to keep current)'}</FormLabel>
                      <FileInput
                        id="audio-file-upload"
                        type="file"
                        accept="audio/*"
                        onChange={handleAudioSelect}
                      />
                      
                      {audioPreview ? (
                        <AudioPreview>
                          <AudioPlayer>
                            <AudioControls>
                              <AudioControlButton onClick={() => setIsPlaying(!isPlaying)}>
                                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                              </AudioControlButton>
                              <AudioProgress>
                                <ProgressBar progress={(currentTime / duration) * 100} />
                              </AudioProgress>
                              <AudioMeta>
                                {formatTime(currentTime)} / {formatTime(duration)}
                              </AudioMeta>
                            </AudioControls>
                            <AudioDetails>
                              <AudioTitle>{selectedAudioFile?.name || 'Audio File'}</AudioTitle>
                              <AudioMeta>
                                {selectedAudioFile ? formatFileSize(selectedAudioFile.size) : ''}
                              </AudioMeta>
                            </AudioDetails>
                          </AudioPlayer>
                          <RemoveAudioButton onClick={handleRemoveAudio}>
                            <X size={16} />
                          </RemoveAudioButton>
                        </AudioPreview>
                      ) : (
                        <AudioUpload 
                          onClick={handleAudioUploadClick}
                          className={selectedAudioFile ? 'has-audio' : ''}
                        >
                          <AudioUploadText>
                            <FileAudio size={48} color="#64748b" />
                            <div>
                              <strong>Click to upload audio file</strong>
                              <AudioUploadText>
                                MP3, WAV, FLAC up to 50MB
                              </AudioUploadText>
                            </div>
                          </AudioUploadText>
                        </AudioUpload>
                      )}
                      
                      {errors.audioFile && (
                        <ErrorMessage>
                          <AlertTriangle size={12} />
                          {errors.audioFile}
                        </ErrorMessage>
                      )}
                    </FormGroup>
                  </>
                )}

                <FormGroup>
                  <FormLabel>Cover Image</FormLabel>
                  <FileInput
                    id="audio-image-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageSelect}
                  />
                  
                  {imagePreview ? (
                    <AudioPreview>
                      <PreviewImage src={imagePreview} alt="Cover preview" />
                      <RemoveAudioButton onClick={handleRemoveImage}>
                        <X size={16} />
                      </RemoveAudioButton>
                    </AudioPreview>
                  ) : (
                    <AudioUpload 
                      onClick={handleImageUploadClick}
                      className={selectedImageFile ? 'has-audio' : ''}
                    >
                      <AudioUploadText>
                        <Image size={48} color="#64748b" />
                        <div>
                          <strong>Click to upload cover image</strong>
                          <AudioUploadText>
                            PNG, JPG, GIF up to 5MB
                          </AudioUploadText>
                        </div>
                      </AudioUploadText>
                    </AudioUpload>
                  )}
                </FormGroup>

                {type === 'track' && (
                  <>
                    <FormGroup>
                      <FormLabel>Lyrics (Optional)</FormLabel>
                      <FormTextarea
                        placeholder="Enter lyrics..."
                        value={formData.lyrics}
                        onChange={(e) => setFormData({ ...formData, lyrics: e.target.value })}
                      />
                    </FormGroup>

                    <FormGroup>
                      <FormLabel>Translation (Optional)</FormLabel>
                      <FormTextarea
                        placeholder="Enter translation..."
                        value={formData.translation}
                        onChange={(e) => setFormData({ ...formData, translation: e.target.value })}
                      />
                    </FormGroup>
                  </>
                )}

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

                {isUploading && (
                  <UploadProgress>
                    <ProgressBar progress={uploadProgress} />
                  </UploadProgress>
                )}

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
                      : (mode === 'add' ? `Create ${type === 'album' ? 'Album' : 'Track'}` : 'Save Changes')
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

export default AudioForms; 