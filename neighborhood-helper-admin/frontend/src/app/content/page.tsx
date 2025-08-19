export default function ContentPage() {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Content Management</h1>
        <p className="text-gray-600">Manage requests, offers, and user-generated content</p>
      </div>
      
      <div className="card">
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg
              className="mx-auto h-16 w-16"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 48 48"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m6 0h6m-6 6v6m6-6v6m-12 6h12"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900">Content Management Coming Soon</h3>
          <p className="text-gray-500 mt-2">
            This section will include tools to manage user requests, offers, and content moderation.
          </p>
        </div>
      </div>
    </div>
  );
}
