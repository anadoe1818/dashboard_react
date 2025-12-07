import React from 'react'

const ViewTabs = ({ currentView, onViewChange }) => {
  const views = [
    { id: 'summary', label: 'Summary' },
    { id: 'details', label: 'Details' },
    { id: 'compare', label: 'Compare' }
  ]

  return (
    <div className="border-b border-gray-200 mb-6">
      <nav className="flex space-x-8" aria-label="Tabs">
        {views.map((view) => (
          <button
            key={view.id}
            onClick={() => onViewChange(view.id)}
            className={`
              py-4 px-1 border-b-2 font-medium text-sm transition-colors
              ${
                currentView === view.id
                  ? 'border-red-500 text-red-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }
            `}
          >
            {view.label}
          </button>
        ))}
      </nav>
    </div>
  )
}

export default ViewTabs

