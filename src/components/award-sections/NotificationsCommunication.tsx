import { useState } from 'react';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { InfoTooltip } from '../ui/info-tooltip';
import { Mail, Bell } from 'lucide-react';
import type { Notifications, NotificationConfig } from '../../types/award';

interface NotificationsCommunicationProps {
  data: Notifications;
  onChange: (data: Notifications) => void;
  onValidate: (isValid: boolean) => void;
}

export function NotificationsCommunication({ data, onChange, onValidate }: NotificationsCommunicationProps) {
  const [localData, setLocalData] = useState(data);

  const updateNotification = (
    key: keyof Notifications,
    field: keyof NotificationConfig,
    value: any
  ) => {
    const updated = {
      ...localData,
      [key]: {
        ...localData[key],
        [field]: value
      }
    };
    setLocalData(updated);
    onChange(updated);
    onValidate(true);
  };

  const toggleChannel = (
    key: keyof Notifications,
    channel: 'email' | 'in-app'
  ) => {
    const currentChannels = localData[key].channels;
    const newChannels = currentChannels.includes(channel)
      ? currentChannels.filter(c => c !== channel)
      : [...currentChannels, channel];
    
    updateNotification(key, 'channels', newChannels);
  };

  const notifications = [
    {
      key: 'applicationConfirmation' as keyof Notifications,
      title: 'Application Confirmation',
      description: 'Sent when an applicant successfully submits their application',
      defaultTemplate: 'Thank you for applying to {award_name}. Your application has been received and will be reviewed.'
    },
    {
      key: 'votingStart' as keyof Notifications,
      title: 'Voting Start Alert',
      description: 'Notifies when voting opens for this award',
      defaultTemplate: 'Voting is now open for {award_name}! Cast your vote before {voting_end_date}.'
    },
    {
      key: 'votingReminder' as keyof Notifications,
      title: 'Voting Reminder',
      description: 'Reminder sent before voting closes',
      defaultTemplate: 'Reminder: Voting for {award_name} closes soon on {voting_end_date}. Make sure to cast your vote!'
    },
    {
      key: 'resultsAnnouncement' as keyof Notifications,
      title: 'Results Announcement',
      description: 'Sent when award results are published',
      defaultTemplate: 'The results for {award_name} are now available! Check out the winners and finalists.'
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Notifications & Communication</h2>
        <p className="mt-1 text-sm text-gray-600">
          Configure automated notifications for applicants, voters, and participants.
        </p>
      </div>

      <div className="space-y-6">
        {notifications.map(({ key, title, description, defaultTemplate }) => {
          const notification = localData[key];
          
          return (
            <div key={key} className="border border-gray-200 rounded-lg p-6 bg-white space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-medium text-gray-900">{title}</h3>
                    <InfoTooltip content={description} />
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{description}</p>
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notification.enabled}
                    onChange={(e) => updateNotification(key, 'enabled', e.target.checked)}
                    className="rounded border-gray-300 text-blue-600"
                  />
                  <span className="text-sm font-medium text-gray-700">Enabled</span>
                </label>
              </div>

              {notification.enabled && (
                <>
                  {/* Delivery Channels */}
                  <div className="space-y-2">
                    <Label>Delivery Channels</Label>
                    <div className="flex gap-4">
                      <button
                        type="button"
                        onClick={() => toggleChannel(key, 'email')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-md border transition-colors ${
                          notification.channels.includes('email')
                            ? 'bg-blue-50 border-blue-300 text-blue-700'
                            : 'bg-gray-50 border-gray-300 text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <Mail className="w-4 h-4" />
                        <span className="text-sm font-medium">Email</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleChannel(key, 'in-app')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-md border transition-colors ${
                          notification.channels.includes('in-app')
                            ? 'bg-blue-50 border-blue-300 text-blue-700'
                            : 'bg-gray-50 border-gray-300 text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <Bell className="w-4 h-4" />
                        <span className="text-sm font-medium">In-App</span>
                      </button>
                    </div>
                  </div>

                  {/* Message Template */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>Message Template</Label>
                      <InfoTooltip content="Use placeholders like {award_name}, {voting_end_date} which will be replaced with actual values." />
                    </div>
                    <Textarea
                      value={notification.template || defaultTemplate}
                      onChange={(e) => updateNotification(key, 'template', e.target.value)}
                      placeholder={defaultTemplate}
                      rows={3}
                    />
                    <p className="text-xs text-gray-500">
                      Available placeholders: {'{award_name}'}, {'{voting_end_date}'}, {'{results_date}'}
                    </p>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h4 className="text-sm font-medium text-blue-900 mb-2">Best Practices</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Keep messages concise and clear</li>
          <li>• Always include relevant dates and deadlines</li>
          <li>• Provide clear calls-to-action</li>
          <li>• Test notifications before publishing the award</li>
        </ul>
      </div>
    </div>
  );
}
