import React from 'react'

const DetailsFilters = ({ filters, onFilterChange }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Date Range */}
        <div className="flex flex-col">
          <label className="text-xs font-medium text-gray-700 mb-1">Date Range</label>
          <div className="flex items-center space-x-2">
            <input
              type="date"
              value={filters.startDate || ''}
              onChange={(e) => onFilterChange('startDate', e.target.value)}
              className="flex-1 border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <span className="text-gray-400 text-xs">to</span>
            <input
              type="date"
              value={filters.endDate || ''}
              onChange={(e) => onFilterChange('endDate', e.target.value)}
              className="flex-1 border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>
        </div>

        {/* Skill */}
        <div className="flex flex-col">
          <label className="text-xs font-medium text-gray-700 mb-1">Skill</label>
          <select
            value={filters.skill || ''}
            onChange={(e) => onFilterChange('skill', e.target.value)}
            className="border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            <option value="">All</option>
            <option value="cards">Cards</option>
            <option value="payments">Payments</option>
            <option value="fees">Fees</option>
            <option value="qna">QNA</option>
          </select>
        </div>

        {/* Category1 */}
        <div className="flex flex-col">
          <label className="text-xs font-medium text-gray-700 mb-1">Category1</label>
          <select
            value={filters.category1 || ''}
            onChange={(e) => onFilterChange('category1', e.target.value)}
            className="border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            <option value="">All</option>
            <option value="Incoming">Incoming</option>
            <option value="Outgoing">Outgoing</option>
            <option value="Refund">Refund</option>
            <option value="Unrecognize">Unrecognize</option>
          </select>
        </div>

        {/* Category2 */}
        <div className="flex flex-col">
          <label className="text-xs font-medium text-gray-700 mb-1">Category2</label>
          <select
            value={filters.category2 || ''}
            onChange={(e) => onFilterChange('category2', e.target.value)}
            className="border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            <option value="">All</option>
            <option value="twint">Twint</option>
            <option value="card">Card</option>
            <option value="account">Account</option>
          </select>
        </div>
      </div>
    </div>
  )
}

export default DetailsFilters

