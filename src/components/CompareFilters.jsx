import React from 'react'

const CompareFilters = ({ filters, onFilterChange }) => {
  const compareMode = filters.compareMode || 'date'

  const metrics = [
    'Total Users',
    'Completion',
    'Drop',
    'Back to Main Menu',
    'Feedback'
  ]

  const skills = ['Card', 'Payments', 'Fees', 'Fraud', 'QNA']

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
      <div className="flex items-center space-x-4">
        <label className="text-sm font-medium text-gray-700 whitespace-nowrap">Compare Mode:</label>
        <select
          value={compareMode}
          onChange={(e) => onFilterChange('compareMode', e.target.value)}
          className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          <option value="date">By Date</option>
          <option value="metric">By Metric</option>
        </select>

        {compareMode === 'date' && (
          <>
            <label className="text-sm font-medium text-gray-700 whitespace-nowrap ml-4">Initial Date:</label>
            <input
              type="date"
              required
              value={filters.initialDate || ''}
              onChange={(e) => onFilterChange('initialDate', e.target.value)}
              className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
            <label className="text-sm font-medium text-gray-700 whitespace-nowrap">Comparison Date:</label>
            <input
              type="date"
              required
              value={filters.comparisonDate || ''}
              onChange={(e) => onFilterChange('comparisonDate', e.target.value)}
              className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </>
        )}

        {compareMode === 'metric' && (
          <>
            <label className="text-sm font-medium text-gray-700 whitespace-nowrap ml-4">Metric:</label>
            <select
              required
              value={filters.compareMetric || ''}
              onChange={(e) => onFilterChange('compareMetric', e.target.value)}
              className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="">Select Metric</option>
              {metrics.map(metric => (
                <option key={metric} value={metric}>{metric}</option>
              ))}
            </select>
            <label className="text-sm font-medium text-gray-700 whitespace-nowrap">Skill:</label>
            <select
              required
              value={filters.compareSkill || ''}
              onChange={(e) => onFilterChange('compareSkill', e.target.value)}
              className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="">Select Skill</option>
              {skills.map(skill => (
                <option key={skill} value={skill.toLowerCase()}>{skill}</option>
              ))}
            </select>
          </>
        )}
      </div>
    </div>
  )
}

export default CompareFilters

