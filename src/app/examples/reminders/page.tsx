/**
 * Example: Reminders Page with API Integration
 */

'use client';

import { useReminders, useReminderActions } from '@/lib/hooks';
import { api } from '@/lib/api';

export default function RemindersExample() {
  const { reminders, loading, error, refetch } = useReminders({ 
    status: 'active' 
  });
  const { snooze, ignore, complete, loading: actionLoading } = useReminderActions();

  const handleSnooze = async (reminderId: string) => {
    await snooze(reminderId, 7);
    refetch();
  };

  const handleIgnore = async (reminderId: string) => {
    await ignore(reminderId);
    refetch();
  };

  const handleComplete = async (reminderId: string) => {
    await complete(reminderId);
    refetch();
  };

  if (loading) {
    return <div className="max-w-4xl mx-auto p-6">Loading reminders...</div>;
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">Failed to load reminders: {error.message}</p>
        </div>
      </div>
    );
  }

  const groupedReminders = {
    overdue: reminders?.filter((r: any) => 
      new Date(r.triggerValue) < new Date()
    ) || [],
    upcoming: reminders?.filter((r: any) => 
      new Date(r.triggerValue) >= new Date()
    ) || [],
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Reminders</h1>

      {/* Overdue */}
      {groupedReminders.overdue.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4 text-red-600">
            Overdue ({groupedReminders.overdue.length})
          </h2>
          <div className="space-y-3">
            {groupedReminders.overdue.map((reminder: any) => (
              <ReminderCard
                key={reminder._id}
                reminder={reminder}
                onSnooze={handleSnooze}
                onIgnore={handleIgnore}
                onComplete={handleComplete}
                actionLoading={actionLoading}
                isOverdue
              />
            ))}
          </div>
        </div>
      )}

      {/* Upcoming */}
      {groupedReminders.upcoming.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold mb-4">
            Upcoming ({groupedReminders.upcoming.length})
          </h2>
          <div className="space-y-3">
            {groupedReminders.upcoming.map((reminder: any) => (
              <ReminderCard
                key={reminder._id}
                reminder={reminder}
                onSnooze={handleSnooze}
                onIgnore={handleIgnore}
                onComplete={handleComplete}
                actionLoading={actionLoading}
              />
            ))}
          </div>
        </div>
      )}

      {reminders?.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No active reminders</p>
        </div>
      )}
    </div>
  );
}

function ReminderCard({ 
  reminder, 
  onSnooze, 
  onIgnore, 
  onComplete, 
  actionLoading,
  isOverdue = false 
}: any) {
  const daysUntil = Math.ceil(
    (new Date(reminder.triggerValue).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className={`border rounded-lg p-4 ${isOverdue ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'}`}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <h3 className="font-medium">{reminder.title}</h3>
          {reminder.description && (
            <p className="text-sm text-gray-600 mt-1">{reminder.description}</p>
          )}
        </div>
        <span className={`text-xs px-2 py-1 rounded ${
          isOverdue ? 'bg-red-200 text-red-800' : 'bg-blue-100 text-blue-800'
        }`}>
          {reminder.triggerType}
        </span>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div className="text-sm text-gray-600">
          {isOverdue ? (
            <span className="text-red-600 font-medium">
              Overdue by {Math.abs(daysUntil)} days
            </span>
          ) : (
            <span>
              {daysUntil === 0 ? 'Today' : `In ${daysUntil} days`}
            </span>
          )}
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onComplete(reminder._id)}
            disabled={actionLoading}
            className="px-3 py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
          >
            Complete
          </button>
          <button
            onClick={() => onSnooze(reminder._id)}
            disabled={actionLoading}
            className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
          >
            Snooze
          </button>
          <button
            onClick={() => onIgnore(reminder._id)}
            disabled={actionLoading}
            className="px-3 py-1 text-sm bg-gray-400 text-white rounded hover:bg-gray-500 disabled:opacity-50"
          >
            Ignore
          </button>
        </div>
      </div>

      {reminder.snoozeCount > 0 && (
        <div className="mt-2 text-xs text-gray-500">
          Snoozed {reminder.snoozeCount} time(s)
        </div>
      )}
    </div>
  );
}
