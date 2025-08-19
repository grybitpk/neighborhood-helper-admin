'use client';

const activities = [
  {
    id: 1,
    type: 'user_registered',
    user: 'Sarah Johnson',
    action: 'joined the platform',
    time: '2 hours ago',
    icon: '👤',
  },
  {
    id: 2,
    type: 'request_created',
    user: 'Mike Wilson',
    action: 'posted a help request for lawn mowing',
    time: '4 hours ago',
    icon: '📝',
  },
  {
    id: 3,
    type: 'offer_completed',
    user: 'Emma Davis',
    action: 'completed a grocery shopping offer',
    time: '6 hours ago',
    icon: '✅',
  },
  {
    id: 4,
    type: 'report_submitted',
    user: 'John Smith',
    action: 'reported inappropriate content',
    time: '8 hours ago',
    icon: '🚨',
  },
  {
    id: 5,
    type: 'user_verified',
    user: 'Lisa Brown',
    action: 'completed profile verification',
    time: '12 hours ago',
    icon: '✓',
  },
];

export function RecentActivity() {
  return (
    <div className="flow-root">
      <ul role="list" className="-mb-8">
        {activities.map((activity, activityIdx) => (
          <li key={activity.id}>
            <div className="relative pb-8">
              {activityIdx !== activities.length - 1 ? (
                <span
                  className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                  aria-hidden="true"
                />
              ) : null}
              <div className="relative flex space-x-3">
                <div>
                  <span className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center text-sm">
                    {activity.icon}
                  </span>
                </div>
                <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                  <div>
                    <p className="text-sm text-gray-900">
                      <span className="font-medium">{activity.user}</span> {activity.action}
                    </p>
                  </div>
                  <div className="text-right text-sm whitespace-nowrap text-gray-500">
                    <time>{activity.time}</time>
                  </div>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
