'use client';

// Note: This is a placeholder component. In a real implementation, you would use Chart.js or another charting library
export function ActivityChart() {
  return (
    <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
      <div className="text-center">
        <svg
          className="mx-auto h-12 w-12 text-gray-400"
          stroke="currentColor"
          fill="none"
          viewBox="0 0 48 48"
          aria-hidden="true"
        >
          <path
            d="M24 4l6 6h14v12a4 4 0 01-4 4H8a4 4 0 01-4-4V10l6-6h14z"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-gray-900">Community Activity Chart</h3>
        <p className="mt-1 text-sm text-gray-500">Chart will be implemented with Chart.js</p>
        <div className="mt-4 space-y-2">
          <div className="h-2 bg-blue-200 rounded w-full">
            <div className="h-2 bg-blue-600 rounded w-3/4"></div>
          </div>
          <div className="h-2 bg-green-200 rounded w-full">
            <div className="h-2 bg-green-600 rounded w-1/2"></div>
          </div>
          <div className="h-2 bg-yellow-200 rounded w-full">
            <div className="h-2 bg-yellow-600 rounded w-2/3"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
