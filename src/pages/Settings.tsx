import React, { useState } from 'react';
import styled from 'styled-components';
import { 
  Settings as SettingsIcon, 
  Save, 
  RefreshCw, 
  Bell, 
  Mail, 
  Shield, 
  Globe,
  Palette,
  Database,
  Key,
  User,
  Lock,
  Eye,
  EyeOff,
  Check,
  X,
  AlertTriangle,
  Info,
  Moon,
  Sun,
  Monitor,
  Smartphone,
  Tablet,
  Wifi,
  WifiOff,
  Volume2,
  VolumeX,
  Calendar,
  Clock,
  MapPin,
  Languages,
  CreditCard,
  Download,
  Upload
} from 'lucide-react';
import { SystemConfig, UserPreferences } from '../types/models';

const SettingsContainer = styled.div`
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

const ActionButton = styled.button<{ variant?: 'primary' | 'secondary' | 'danger' }>`
  padding: 8px 16px;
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
`;

const SettingsGrid = styled.div`
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 24px;
`;

const Sidebar = styled.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
  height: fit-content;
`;

const SidebarTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 20px 0;
`;

const SidebarMenu = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const MenuItem = styled.button<{ active: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
  background: ${props => props.active ? '#3b82f6' : 'transparent'};
  color: ${props => props.active ? 'white' : '#374151'};
  text-align: left;

  &:hover {
    background: ${props => props.active ? '#2563eb' : '#f1f5f9'};
  }
`;

const Content = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 24px 0;
`;

const SectionDescription = styled.p`
  font-size: 0.875rem;
  color: #64748b;
  margin-bottom: 32px;
  line-height: 1.6;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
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

const FormInput = styled.input`
  padding: 10px 12px;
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

const FormSelect = styled.select`
  padding: 10px 12px;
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

const FormTextarea = styled.textarea`
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 0.875rem;
  resize: vertical;
  min-height: 100px;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const SwitchContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 0;
  border-bottom: 1px solid #f1f5f9;

  &:last-child {
    border-bottom: none;
  }
`;

const SwitchLabel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const SwitchTitle = styled.div`
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
`;

const SwitchDescription = styled.div`
  font-size: 0.75rem;
  color: #64748b;
`;

const Switch = styled.label`
  position: relative;
  display: inline-block;
  width: 48px;
  height: 24px;
`;

const SwitchInput = styled.input`
  opacity: 0;
  width: 0;
  height: 0;

  &:checked + span {
    background-color: #3b82f6;
  }

  &:checked + span:before {
    transform: translateX(24px);
  }
`;

const SwitchSlider = styled.span`
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #cbd5e1;
  transition: 0.3s;
  border-radius: 24px;

  &:before {
    position: absolute;
    content: "";
    height: 18px;
    width: 18px;
    left: 3px;
    bottom: 3px;
    background-color: white;
    transition: 0.3s;
    border-radius: 50%;
  }
`;

const ColorGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
`;

const ColorOption = styled.div<{ color: string; selected: boolean }>`
  width: 100%;
  height: 60px;
  border-radius: 8px;
  background: ${props => props.color};
  cursor: pointer;
  border: 3px solid ${props => props.selected ? '#3b82f6' : 'transparent'};
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    transform: scale(1.05);
  }

  &::after {
    content: '✓';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: white;
    font-size: 1.25rem;
    font-weight: bold;
    opacity: ${props => props.selected ? 1 : 0};
  }
`;

const ThemeOption = styled.div<{ selected: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border-radius: 8px;
  border: 2px solid ${props => props.selected ? '#3b82f6' : '#e2e8f0'};
  background: ${props => props.selected ? '#eff6ff' : 'white'};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: #3b82f6;
    background: #eff6ff;
  }
`;

const ThemeIcon = styled.div<{ color: string }>`
  width: 32px;
  height: 32px;
  border-radius: 6px;
  background: ${props => props.color};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
`;

const ThemeInfo = styled.div`
  flex: 1;
`;

const ThemeTitle = styled.div`
  font-size: 0.875rem;
  font-weight: 500;
  color: #1e293b;
  margin-bottom: 2px;
`;

const ThemeDescription = styled.div`
  font-size: 0.75rem;
  color: #64748b;
`;

const SettingsActions = styled.div`
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  padding-top: 24px;
  border-top: 1px solid #e2e8f0;
`;

const AlertCard = styled.div<{ variant: 'info' | 'warning' | 'success' }>`
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 24px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  background: ${props => {
    switch (props.variant) {
      case 'info': return '#eff6ff';
      case 'warning': return '#fef3c7';
      case 'success': return '#dcfce7';
      default: return '#f8fafc';
    }
  }};
  border: 1px solid ${props => {
    switch (props.variant) {
      case 'info': return '#dbeafe';
      case 'warning': return '#fde68a';
      case 'success': return '#bbf7d0';
      default: return '#e2e8f0';
    }
  }};
`;

const AlertIcon = styled.div<{ color: string }>`
  color: ${props => props.color};
  flex-shrink: 0;
`;

const AlertContent = styled.div`
  flex: 1;
`;

const AlertTitle = styled.div`
  font-size: 0.875rem;
  font-weight: 500;
  color: #1e293b;
  margin-bottom: 4px;
`;

const AlertText = styled.div`
  font-size: 0.875rem;
  color: #64748b;
  line-height: 1.5;
`;

// Mock data
const mockSettings = {
  system: {
    siteName: 'Islamic Community Platform',
    siteDescription: 'A comprehensive platform for Islamic community management',
    contactEmail: 'admin@islamicplatform.com',
    timezone: 'America/New_York',
    language: 'en',
    dateFormat: 'MM/DD/YYYY',
    timeFormat: '12h'
  },
  appearance: {
    theme: 'light',
    primaryColor: '#3b82f6',
    accentColor: '#8b5cf6',
    fontSize: 'medium',
    compactMode: false
  },
  notifications: {
    emailNotifications: true,
    pushNotifications: true,
    eventReminders: true,
    prayerTimeAlerts: true,
    newsUpdates: true,
    systemAlerts: true
  },
  security: {
    twoFactorAuth: false,
    sessionTimeout: 30,
    passwordExpiry: 90,
    loginAttempts: 5,
    ipWhitelist: []
  }
};

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState(mockSettings);
  const [hasChanges, setHasChanges] = useState(false);

  const handleSettingChange = (section: string, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [key]: value
      }
    }));
    setHasChanges(true);
  };

  const handleSave = () => {
    // Simulate saving settings
    console.log('Saving settings:', settings);
    setHasChanges(false);
  };

  const handleReset = () => {
    setSettings(mockSettings);
    setHasChanges(false);
  };

  const menuItems = [
    { id: 'general', label: 'General', icon: SettingsIcon },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'privacy', label: 'Privacy', icon: Lock },
    { id: 'advanced', label: 'Advanced', icon: Database }
  ];

  const renderGeneralSettings = () => (
    <>
      <SectionTitle>General Settings</SectionTitle>
      <SectionDescription>
        Configure basic platform settings including site information, contact details, and regional preferences.
      </SectionDescription>

      <FormGrid>
        <FormGroup>
          <FormLabel>Site Name</FormLabel>
          <FormInput
            type="text"
            value={settings.system.siteName}
            onChange={(e) => handleSettingChange('system', 'siteName', e.target.value)}
          />
        </FormGroup>

        <FormGroup>
          <FormLabel>Contact Email</FormLabel>
          <FormInput
            type="email"
            value={settings.system.contactEmail}
            onChange={(e) => handleSettingChange('system', 'contactEmail', e.target.value)}
          />
        </FormGroup>

        <FormGroup>
          <FormLabel>Timezone</FormLabel>
          <FormSelect
            value={settings.system.timezone}
            onChange={(e) => handleSettingChange('system', 'timezone', e.target.value)}
          >
            <option value="America/New_York">Eastern Time</option>
            <option value="America/Chicago">Central Time</option>
            <option value="America/Denver">Mountain Time</option>
            <option value="America/Los_Angeles">Pacific Time</option>
            <option value="Europe/London">London</option>
            <option value="Europe/Paris">Paris</option>
            <option value="Asia/Dubai">Dubai</option>
            <option value="Asia/Riyadh">Riyadh</option>
          </FormSelect>
        </FormGroup>

        <FormGroup>
          <FormLabel>Language</FormLabel>
          <FormSelect
            value={settings.system.language}
            onChange={(e) => handleSettingChange('system', 'language', e.target.value)}
          >
            <option value="en">English</option>
            <option value="ar">العربية</option>
            <option value="ur">اردو</option>
            <option value="tr">Türkçe</option>
            <option value="fr">Français</option>
            <option value="es">Español</option>
          </FormSelect>
        </FormGroup>

        <FormGroup>
          <FormLabel>Date Format</FormLabel>
          <FormSelect
            value={settings.system.dateFormat}
            onChange={(e) => handleSettingChange('system', 'dateFormat', e.target.value)}
          >
            <option value="MM/DD/YYYY">MM/DD/YYYY</option>
            <option value="DD/MM/YYYY">DD/MM/YYYY</option>
            <option value="YYYY-MM-DD">YYYY-MM-DD</option>
          </FormSelect>
        </FormGroup>

        <FormGroup>
          <FormLabel>Time Format</FormLabel>
          <FormSelect
            value={settings.system.timeFormat}
            onChange={(e) => handleSettingChange('system', 'timeFormat', e.target.value)}
          >
            <option value="12h">12-hour</option>
            <option value="24h">24-hour</option>
          </FormSelect>
        </FormGroup>
      </FormGrid>

      <FormGroup>
        <FormLabel>Site Description</FormLabel>
        <FormTextarea
          value={settings.system.siteDescription}
          onChange={(e) => handleSettingChange('system', 'siteDescription', e.target.value)}
          placeholder="Enter a brief description of your platform..."
        />
      </FormGroup>
    </>
  );

  const renderAppearanceSettings = () => (
    <>
      <SectionTitle>Appearance Settings</SectionTitle>
      <SectionDescription>
        Customize the look and feel of your platform with themes, colors, and layout options.
      </SectionDescription>

      <FormGroup>
        <FormLabel>Theme</FormLabel>
        <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
          <ThemeOption
            selected={settings.appearance.theme === 'light'}
            onClick={() => handleSettingChange('appearance', 'theme', 'light')}
          >
            <ThemeIcon color="#fbbf24">
              <Sun size={16} />
            </ThemeIcon>
            <ThemeInfo>
              <ThemeTitle>Light</ThemeTitle>
              <ThemeDescription>Clean and bright interface</ThemeDescription>
            </ThemeInfo>
          </ThemeOption>

          <ThemeOption
            selected={settings.appearance.theme === 'dark'}
            onClick={() => handleSettingChange('appearance', 'theme', 'dark')}
          >
            <ThemeIcon color="#6b7280">
              <Moon size={16} />
            </ThemeIcon>
            <ThemeInfo>
              <ThemeTitle>Dark</ThemeTitle>
              <ThemeDescription>Easy on the eyes</ThemeDescription>
            </ThemeInfo>
          </ThemeOption>

          <ThemeOption
            selected={settings.appearance.theme === 'auto'}
            onClick={() => handleSettingChange('appearance', 'theme', 'auto')}
          >
            <ThemeIcon color="#3b82f6">
              <Monitor size={16} />
            </ThemeIcon>
            <ThemeInfo>
              <ThemeTitle>Auto</ThemeTitle>
              <ThemeDescription>Follows system preference</ThemeDescription>
            </ThemeInfo>
          </ThemeOption>
        </div>
      </FormGroup>

      <FormGroup>
        <FormLabel>Primary Color</FormLabel>
        <ColorGrid>
          {['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'].map((color) => (
            <ColorOption
              key={color}
              color={color}
              selected={settings.appearance.primaryColor === color}
              onClick={() => handleSettingChange('appearance', 'primaryColor', color)}
            />
          ))}
        </ColorGrid>
      </FormGroup>

      <SwitchContainer>
        <SwitchLabel>
          <SwitchTitle>Compact Mode</SwitchTitle>
          <SwitchDescription>Reduce spacing for a more compact layout</SwitchDescription>
        </SwitchLabel>
        <Switch>
          <SwitchInput
            type="checkbox"
            checked={settings.appearance.compactMode}
            onChange={(e) => handleSettingChange('appearance', 'compactMode', e.target.checked)}
          />
          <SwitchSlider />
        </Switch>
      </SwitchContainer>
    </>
  );

  const renderNotificationSettings = () => (
    <>
      <SectionTitle>Notification Settings</SectionTitle>
      <SectionDescription>
        Configure how and when you receive notifications about platform activities and updates.
      </SectionDescription>

      <SwitchContainer>
        <SwitchLabel>
          <SwitchTitle>Email Notifications</SwitchTitle>
          <SwitchDescription>Receive notifications via email</SwitchDescription>
        </SwitchLabel>
        <Switch>
          <SwitchInput
            type="checkbox"
            checked={settings.notifications.emailNotifications}
            onChange={(e) => handleSettingChange('notifications', 'emailNotifications', e.target.checked)}
          />
          <SwitchSlider />
        </Switch>
      </SwitchContainer>

      <SwitchContainer>
        <SwitchLabel>
          <SwitchTitle>Push Notifications</SwitchTitle>
          <SwitchDescription>Receive browser push notifications</SwitchDescription>
        </SwitchLabel>
        <Switch>
          <SwitchInput
            type="checkbox"
            checked={settings.notifications.pushNotifications}
            onChange={(e) => handleSettingChange('notifications', 'pushNotifications', e.target.checked)}
          />
          <SwitchSlider />
        </Switch>
      </SwitchContainer>

      <SwitchContainer>
        <SwitchLabel>
          <SwitchTitle>Event Reminders</SwitchTitle>
          <SwitchDescription>Get reminded about upcoming events</SwitchDescription>
        </SwitchLabel>
        <Switch>
          <SwitchInput
            type="checkbox"
            checked={settings.notifications.eventReminders}
            onChange={(e) => handleSettingChange('notifications', 'eventReminders', e.target.checked)}
          />
          <SwitchSlider />
        </Switch>
      </SwitchContainer>

      <SwitchContainer>
        <SwitchLabel>
          <SwitchTitle>Prayer Time Alerts</SwitchTitle>
          <SwitchDescription>Receive prayer time notifications</SwitchDescription>
        </SwitchLabel>
        <Switch>
          <SwitchInput
            type="checkbox"
            checked={settings.notifications.prayerTimeAlerts}
            onChange={(e) => handleSettingChange('notifications', 'prayerTimeAlerts', e.target.checked)}
          />
          <SwitchSlider />
        </Switch>
      </SwitchContainer>

      <SwitchContainer>
        <SwitchLabel>
          <SwitchTitle>News Updates</SwitchTitle>
          <SwitchDescription>Get notified about new articles and announcements</SwitchDescription>
        </SwitchLabel>
        <Switch>
          <SwitchInput
            type="checkbox"
            checked={settings.notifications.newsUpdates}
            onChange={(e) => handleSettingChange('notifications', 'newsUpdates', e.target.checked)}
          />
          <SwitchSlider />
        </Switch>
      </SwitchContainer>

      <SwitchContainer>
        <SwitchLabel>
          <SwitchTitle>System Alerts</SwitchTitle>
          <SwitchDescription>Receive important system notifications</SwitchDescription>
        </SwitchLabel>
        <Switch>
          <SwitchInput
            type="checkbox"
            checked={settings.notifications.systemAlerts}
            onChange={(e) => handleSettingChange('notifications', 'systemAlerts', e.target.checked)}
          />
          <SwitchSlider />
        </Switch>
      </SwitchContainer>
    </>
  );

  const renderSecuritySettings = () => (
    <>
      <SectionTitle>Security Settings</SectionTitle>
      <SectionDescription>
        Configure security settings to protect your account and platform data.
      </SectionDescription>

      <AlertCard variant="info">
        <AlertIcon color="#3b82f6">
          <Info size={16} />
        </AlertIcon>
        <AlertContent>
          <AlertTitle>Security Recommendations</AlertTitle>
          <AlertText>
            We recommend enabling two-factor authentication and using a strong password to enhance your account security.
          </AlertText>
        </AlertContent>
      </AlertCard>

      <SwitchContainer>
        <SwitchLabel>
          <SwitchTitle>Two-Factor Authentication</SwitchTitle>
          <SwitchDescription>Add an extra layer of security to your account</SwitchDescription>
        </SwitchLabel>
        <Switch>
          <SwitchInput
            type="checkbox"
            checked={settings.security.twoFactorAuth}
            onChange={(e) => handleSettingChange('security', 'twoFactorAuth', e.target.checked)}
          />
          <SwitchSlider />
        </Switch>
      </SwitchContainer>

      <FormGrid>
        <FormGroup>
          <FormLabel>Session Timeout (minutes)</FormLabel>
          <FormInput
            type="number"
            value={settings.security.sessionTimeout}
            onChange={(e) => handleSettingChange('security', 'sessionTimeout', parseInt(e.target.value))}
            min="5"
            max="480"
          />
        </FormGroup>

        <FormGroup>
          <FormLabel>Password Expiry (days)</FormLabel>
          <FormInput
            type="number"
            value={settings.security.passwordExpiry}
            onChange={(e) => handleSettingChange('security', 'passwordExpiry', parseInt(e.target.value))}
            min="30"
            max="365"
          />
        </FormGroup>

        <FormGroup>
          <FormLabel>Max Login Attempts</FormLabel>
          <FormInput
            type="number"
            value={settings.security.loginAttempts}
            onChange={(e) => handleSettingChange('security', 'loginAttempts', parseInt(e.target.value))}
            min="3"
            max="10"
          />
        </FormGroup>
      </FormGrid>
    </>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'general':
        return renderGeneralSettings();
      case 'appearance':
        return renderAppearanceSettings();
      case 'notifications':
        return renderNotificationSettings();
      case 'security':
        return renderSecuritySettings();
      default:
        return (
          <>
            <SectionTitle>Privacy Settings</SectionTitle>
            <SectionDescription>
              Manage your privacy settings and data preferences.
            </SectionDescription>
            <AlertCard variant="warning">
              <AlertIcon color="#f59e0b">
                <AlertTriangle size={16} />
              </AlertIcon>
              <AlertContent>
                <AlertTitle>Privacy Settings</AlertTitle>
                <AlertText>
                  Privacy settings are currently under development. This section will allow you to manage data sharing preferences and privacy controls.
                </AlertText>
              </AlertContent>
            </AlertCard>
          </>
        );
    }
  };

  return (
    <SettingsContainer>
      <Header>
        <Title>Settings</Title>
        <HeaderActions>
          <ActionButton onClick={handleReset}>
            <RefreshCw size={16} />
            Reset
          </ActionButton>
          <ActionButton variant="primary" onClick={handleSave} disabled={!hasChanges}>
            <Save size={16} />
            Save Changes
          </ActionButton>
        </HeaderActions>
      </Header>

      <SettingsGrid>
        <Sidebar>
          <SidebarTitle>Settings</SidebarTitle>
          <SidebarMenu>
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <MenuItem
                  key={item.id}
                  active={activeTab === item.id}
                  onClick={() => setActiveTab(item.id)}
                >
                  <Icon size={16} />
                  {item.label}
                </MenuItem>
              );
            })}
          </SidebarMenu>
        </Sidebar>

        <Content>
          {renderContent()}
          
          {hasChanges && (
            <SettingsActions>
              <ActionButton onClick={handleReset}>
                Cancel
              </ActionButton>
              <ActionButton variant="primary" onClick={handleSave}>
                <Save size={16} />
                Save Changes
              </ActionButton>
            </SettingsActions>
          )}
        </Content>
      </SettingsGrid>
    </SettingsContainer>
  );
};

export default Settings; 