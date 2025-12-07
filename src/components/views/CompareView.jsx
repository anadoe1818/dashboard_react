import React, { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const CompareView = ({ filters }) => {
  const [subTab, setSubTab] = useState('periods') // 'periods' or 'timeline'

  return (
    <div className="space-y-6">
      {/* Sub-tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          <button
            onClick={() => setSubTab('periods')}
            className={`
              py-3 px-1 border-b-2 font-medium text-sm transition-colors
              ${
                subTab === 'periods'
                  ? 'border-red-500 text-red-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }
            `}
          >
            Compare Periods
          </button>
          <button
            onClick={() => setSubTab('timeline')}
            className={`
              py-3 px-1 border-b-2 font-medium text-sm transition-colors
              ${
                subTab === 'timeline'
                  ? 'border-red-500 text-red-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }
            `}
          >
            Timeline
          </button>
        </nav>
      </div>

      {/* Sub-tab Content */}
      {subTab === 'periods' && (
        <ComparePeriods filters={filters} />
      )}

      {subTab === 'timeline' && (
        <TimelineView filters={filters} />
      )}
    </div>
  )
}

const ComparePeriods = ({ filters }) => {
  const currentYear = new Date().getFullYear()
  const [initialYear, setInitialYear] = useState(currentYear)
  const [comparedYear, setComparedYear] = useState(currentYear)
  
  // Initialize with default dates for the selected year
  const getYearStartDate = (year) => {
    return `${year}-01-01`
  }
  const getYearEndDate = (year) => {
    const isCurrentYear = year === currentYear
    if (isCurrentYear) {
      return new Date().toISOString().split('T')[0]
    }
    return `${year}-12-31`
  }
  
  const [initialPeriod, setInitialPeriod] = useState({
    startDate: getYearStartDate(currentYear),
    endDate: getYearEndDate(currentYear)
  })
  const [comparedPeriod, setComparedPeriod] = useState({
    startDate: getYearStartDate(currentYear - 1),
    endDate: getYearEndDate(currentYear - 1)
  })
  
  // Update dates when year changes - ensure dates are within the year
  useEffect(() => {
    const newStart = getYearStartDate(initialYear)
    const newEnd = getYearEndDate(initialYear)
    setInitialPeriod({
      startDate: newStart,
      endDate: newEnd
    })
  }, [initialYear])

  useEffect(() => {
    const newStart = getYearStartDate(comparedYear)
    const newEnd = getYearEndDate(comparedYear)
    setComparedPeriod({
      startDate: newStart,
      endDate: newEnd
    })
  }, [comparedYear])
  
  // Use sample data for now
  const [initialMetrics, setInitialMetrics] = useState(null)
  const [comparedMetrics, setComparedMetrics] = useState(null)
  const [loading, setLoading] = useState(false)

  // Load sample data on mount
  useEffect(() => {
    const sampleInitial = {
      overall: {
        totalUsers: 10000,
        completion: 540,
        drop: 4500,
        backToMainMenu: 2000,
        feedback: 530
      },
      skills: {
        card: { totalUsers: 3400, completion: 230, drop: 2800, backToMainMenu: 200, feedback: 220, hasSubcategories: true },
        payments: { totalUsers: 4000, completion: 200, drop: 3200, backToMainMenu: 300, feedback: 180, hasSubcategories: true },
        fees: { totalUsers: 1500, completion: 80, drop: 1200, backToMainMenu: 150, feedback: 70, hasSubcategories: false },
        fraud: { totalUsers: 800, completion: 15, drop: 700, backToMainMenu: 50, feedback: 12, hasSubcategories: false },
        qna: { totalUsers: 300, completion: 15, drop: 200, backToMainMenu: 40, feedback: 5, hasSubcategories: false }
      },
      subcategories: {
        card: {
          'Card Replacement': { totalUsers: 340, completion: 234, drop: 80, backToMainMenu: 20, feedback: 220 },
          'Card Other': { totalUsers: 3060, completion: 0, drop: 2720, backToMainMenu: 180, feedback: 0 }
        },
        payments: {
          'Incoming': { totalUsers: 1500, completion: 80, drop: 1200, backToMainMenu: 150, feedback: 70 },
          'Outgoing': { totalUsers: 2000, completion: 100, drop: 1600, backToMainMenu: 200, feedback: 90 },
          'Refund': { totalUsers: 400, completion: 15, drop: 300, backToMainMenu: 50, feedback: 15 },
          'Unrecognized': { totalUsers: 100, completion: 5, drop: 100, backToMainMenu: 0, feedback: 5 }
        }
      }
    }
    
    const sampleCompared = {
      overall: {
        totalUsers: 8700,
        completion: 520,
        drop: 4200,
        backToMainMenu: 1800,
        feedback: 500
      },
      skills: {
        card: { totalUsers: 3000, completion: 200, drop: 2500, backToMainMenu: 180, feedback: 200, hasSubcategories: true },
        payments: { totalUsers: 3500, completion: 180, drop: 2800, backToMainMenu: 280, feedback: 160, hasSubcategories: true },
        fees: { totalUsers: 1300, completion: 70, drop: 1100, backToMainMenu: 130, feedback: 60, hasSubcategories: false },
        fraud: { totalUsers: 700, completion: 12, drop: 650, backToMainMenu: 45, feedback: 10, hasSubcategories: false },
        qna: { totalUsers: 200, completion: 8, drop: 150, backToMainMenu: 30, feedback: 4, hasSubcategories: false }
      },
      subcategories: {
        card: {
          'Card Replacement': { totalUsers: 300, completion: 200, drop: 70, backToMainMenu: 18, feedback: 200 },
          'Card Other': { totalUsers: 2700, completion: 0, drop: 2430, backToMainMenu: 162, feedback: 0 }
        },
        payments: {
          'Incoming': { totalUsers: 1300, completion: 70, drop: 1100, backToMainMenu: 130, feedback: 60 },
          'Outgoing': { totalUsers: 1700, completion: 90, drop: 1400, backToMainMenu: 180, feedback: 80 },
          'Refund': { totalUsers: 350, completion: 13, drop: 280, backToMainMenu: 45, feedback: 13 },
          'Unrecognized': { totalUsers: 150, completion: 7, drop: 120, backToMainMenu: 0, feedback: 7 }
        }
      }
    }
    
    setInitialMetrics(sampleInitial)
    setComparedMetrics(sampleCompared)
  }, [])

  // Generate year options (current year and previous 5 years)
  const years = Array.from({ length: 6 }, (_, i) => currentYear - i)

  // Update dates when year changes
  useEffect(() => {
    setInitialPeriod({
      startDate: getYearStartDate(initialYear),
      endDate: getYearEndDate(initialYear)
    })
  }, [initialYear])

  useEffect(() => {
    setComparedPeriod({
      startDate: getYearStartDate(comparedYear),
      endDate: getYearEndDate(comparedYear)
    })
  }, [comparedYear])

  const fetchMetrics = async (period, setMetrics) => {
    if (!period.startDate || !period.endDate) return
    
    setLoading(true)
    try {
      const response = await fetch('http://localhost:8000/api/filters/skills-metrics', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          startDate: period.startDate,
          endDate: period.endDate
        })
      })

      if (response.ok) {
        const data = await response.json()
        setMetrics(data)
      }
    } catch (error) {
      console.error('Error fetching metrics:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleInitialPeriodChange = (key, value) => {
    const newPeriod = { ...initialPeriod, [key]: value }
    setInitialPeriod(newPeriod)
    if (newPeriod.startDate && newPeriod.endDate) {
      fetchMetrics(newPeriod, setInitialMetrics)
    }
  }

  const handleComparedPeriodChange = (key, value) => {
    const newPeriod = { ...comparedPeriod, [key]: value }
    setComparedPeriod(newPeriod)
    if (newPeriod.startDate && newPeriod.endDate) {
      fetchMetrics(newPeriod, setComparedMetrics)
    }
  }

  // Calculate percentage change
  const calculateChange = (initial, compared) => {
    if (!initial || initial === 0) return compared > 0 ? 100 : 0
    const change = ((compared - initial) / initial) * 100
    return change.toFixed(1)
  }

  // Format change text
  const formatChange = (initial, compared, label) => {
    const change = calculateChange(initial, compared)
    const isPositive = parseFloat(change) > 0
    const isNegative = parseFloat(change) < 0
    const absChange = Math.abs(parseFloat(change))
    
    if (isPositive) {
      return `${label} is ${absChange}% higher`
    } else if (isNegative) {
      return `${label} is ${absChange}% lower`
    } else {
      return `${label} is unchanged`
    }
  }

  return (
    <div className="space-y-4">
      {/* Initial Period Section - Compact */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-3">
            <label className="text-sm font-medium text-gray-700 whitespace-nowrap">Initial Period - Year:</label>
            <select
              value={initialYear}
              onChange={(e) => setInitialYear(parseInt(e.target.value))}
              className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 w-24"
            >
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <DateRangeSlider
              startDate={initialPeriod.startDate}
              endDate={initialPeriod.endDate}
              onStartDateChange={(date) => handleInitialPeriodChange('startDate', date)}
              onEndDateChange={(date) => handleInitialPeriodChange('endDate', date)}
              minDate={getYearStartDate(initialYear)}
              maxDate={getYearEndDate(initialYear)}
            />
          </div>
        </div>
      </div>

      {/* Compared Period Section - Compact */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-3">
            <label className="text-sm font-medium text-gray-700 whitespace-nowrap">Compared Period - Year:</label>
            <select
              value={comparedYear}
              onChange={(e) => setComparedYear(parseInt(e.target.value))}
              className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 w-24"
            >
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <DateRangeSlider
              startDate={comparedPeriod.startDate}
              endDate={comparedPeriod.endDate}
              onStartDateChange={(date) => handleComparedPeriodChange('startDate', date)}
              onEndDateChange={(date) => handleComparedPeriodChange('endDate', date)}
              minDate={getYearStartDate(comparedYear)}
              maxDate={getYearEndDate(comparedYear)}
            />
          </div>
        </div>
      </div>

      {/* Comparison Results - 3 Columns - Always show with sample data */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Initial Period Metrics */}
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-gray-800 mb-3">Initial Period</h3>
          {initialMetrics ? (
            <MetricsDisplay metrics={initialMetrics} />
          ) : (
            <div className="text-xs text-gray-500">Loading...</div>
          )}
        </div>

        {/* Compared Period Metrics */}
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-gray-800 mb-3">Compared Period</h3>
          {comparedMetrics ? (
            <MetricsDisplay metrics={comparedMetrics} />
          ) : (
            <div className="text-xs text-gray-500">Loading...</div>
          )}
        </div>

        {/* Changes Summary */}
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-gray-800 mb-3">Changes Summary</h3>
          {initialMetrics && comparedMetrics ? (
            <ChangesSummary initial={initialMetrics} compared={comparedMetrics} />
          ) : (
            <div className="text-xs text-gray-500">Loading...</div>
          )}
        </div>
      </div>
    </div>
  )
}

// Date Range Slider Component (reused from SummaryFilters)
const DateRangeSlider = ({ startDate, endDate, onStartDateChange, onEndDateChange, minDate: propMinDate, maxDate: propMaxDate }) => {
  const sliderRef = React.useRef(null)
  const [isDraggingStart, setIsDraggingStart] = React.useState(false)
  const [isDraggingEnd, setIsDraggingEnd] = React.useState(false)

  // Use provided min/max dates or default to last 180 days
  const today = new Date()
  const minDate = propMinDate ? new Date(propMinDate) : (() => {
    const d = new Date(today)
    d.setDate(today.getDate() - 180)
    return d
  })()
  const maxDate = propMaxDate ? new Date(propMaxDate) : today
  
  const defaultStartDate = new Date(minDate)
  const start = startDate ? new Date(startDate) : defaultStartDate
  const end = endDate ? new Date(endDate) : maxDate

  const formatDate = (date) => {
    const day = String(date.getDate()).padStart(2, '0')
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const month = monthNames[date.getMonth()]
    const year = String(date.getFullYear()).slice(-2)
    return `${day}.${month}.${year}`
  }

  const dateToPosition = (date, minDate, maxDate) => {
    const totalDays = (maxDate - minDate) / (1000 * 60 * 60 * 24)
    const daysFromStart = (date - minDate) / (1000 * 60 * 60 * 24)
    return (daysFromStart / totalDays) * 100
  }

  const positionToDate = (position, minDate, maxDate) => {
    const totalDays = (maxDate - minDate) / (1000 * 60 * 60 * 24)
    const daysFromStart = (position / 100) * totalDays
    const newDate = new Date(minDate)
    newDate.setDate(newDate.getDate() + daysFromStart)
    return newDate
  }

  const startPosition = Math.max(0, Math.min(100, dateToPosition(start, minDate, maxDate)))
  const endPosition = Math.max(0, Math.min(100, dateToPosition(end, minDate, maxDate)))

  const handleMouseDown = (type) => (e) => {
    e.preventDefault()
    if (type === 'start') {
      setIsDraggingStart(true)
    } else {
      setIsDraggingEnd(true)
    }
  }

  const handleMouseMove = (e) => {
    if (!sliderRef.current) return

    const rect = sliderRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const position = (x / rect.width) * 100
    const clampedPosition = Math.max(0, Math.min(100, position))

    if (isDraggingStart) {
      const newPosition = Math.min(clampedPosition, endPosition - 1)
      const newDate = positionToDate(newPosition, minDate, maxDate)
      onStartDateChange(newDate.toISOString().split('T')[0])
    } else if (isDraggingEnd) {
      const newPosition = Math.max(clampedPosition, startPosition + 1)
      const newDate = positionToDate(newPosition, minDate, maxDate)
      onEndDateChange(newDate.toISOString().split('T')[0])
    }
  }

  const handleMouseUp = () => {
    setIsDraggingStart(false)
    setIsDraggingEnd(false)
  }

  React.useEffect(() => {
    if (isDraggingStart || isDraggingEnd) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isDraggingStart, isDraggingEnd, startPosition, endPosition, minDate, maxDate])

  return (
    <div className="flex items-center space-x-4">
      <div className="text-sm font-medium text-gray-700 whitespace-nowrap">
        {formatDate(start)}
      </div>
      <div className="flex-1 relative" ref={sliderRef}>
        <div className="h-2 bg-gray-200 rounded-full relative">
          <div
            className="absolute h-2 bg-red-500 rounded-full"
            style={{
              left: `${startPosition}%`,
              width: `${endPosition - startPosition}%`
            }}
          />
          <div
            className="absolute w-4 h-4 bg-red-600 rounded-full cursor-grab active:cursor-grabbing shadow-md transform -translate-y-1 -translate-x-2 hover:scale-110 transition-transform z-10"
            style={{ left: `${startPosition}%` }}
            onMouseDown={handleMouseDown('start')}
          />
          <div
            className="absolute w-4 h-4 bg-red-600 rounded-full cursor-grab active:cursor-grabbing shadow-md transform -translate-y-1 -translate-x-2 hover:scale-110 transition-transform z-10"
            style={{ left: `${endPosition}%` }}
            onMouseDown={handleMouseDown('end')}
          />
        </div>
      </div>
      <div className="text-sm font-medium text-gray-700 whitespace-nowrap">
        {formatDate(end)}
      </div>
    </div>
  )
}

// Metrics Display Component (compact version of SummaryView)
const MetricsDisplay = ({ metrics }) => {
  if (!metrics) return null

  const getCompletionRate = (completed, total) => {
    return total > 0 ? ((completed / total) * 100).toFixed(1) : 0
  }

  const getWarningLevel = (completionRate) => {
    if (completionRate < 5) return 'critical'
    if (completionRate < 10) return 'warning'
    return 'normal'
  }

  return (
    <div className="space-y-2 max-h-[400px] overflow-y-auto">
      {/* Overall Metrics */}
      <div className="bg-gray-50 rounded p-2">
        <h4 className="text-xs font-semibold text-gray-800 mb-2">Overall Metrics</h4>
        <div className="grid grid-cols-2 gap-1.5 text-[10px]">
          <div>
            <div className="text-gray-600">Total Users</div>
            <div className="font-bold text-gray-900 text-xs">{metrics.overall?.totalUsers?.toLocaleString() || 0}</div>
          </div>
          <div>
            <div className="text-gray-600">Completion</div>
            <div className="font-bold text-green-600 text-sm">
              {metrics.overall?.totalUsers > 0 
                ? ((metrics.overall.completion / metrics.overall.totalUsers) * 100).toFixed(1) 
                : 0}%
            </div>
            <div className="text-[9px] text-gray-500 mt-0.5">{metrics.overall?.completion?.toLocaleString() || 0}</div>
          </div>
          <div>
            <div className="text-gray-600">Drop</div>
            <div className="font-bold text-orange-600 text-sm">
              {metrics.overall?.totalUsers > 0 
                ? ((metrics.overall.drop / metrics.overall.totalUsers) * 100).toFixed(1) 
                : 0}%
            </div>
            <div className="text-[9px] text-gray-500 mt-0.5">{metrics.overall?.drop?.toLocaleString() || 0}</div>
          </div>
          <div>
            <div className="text-gray-600">Back to Menu</div>
            <div className="font-bold text-purple-600 text-sm">
              {metrics.overall?.totalUsers > 0 
                ? ((metrics.overall.backToMainMenu / metrics.overall.totalUsers) * 100).toFixed(1) 
                : 0}%
            </div>
            <div className="text-[9px] text-gray-500 mt-0.5">{metrics.overall?.backToMainMenu?.toLocaleString() || 0}</div>
          </div>
          <div className="col-span-2">
            <div className="text-gray-600">Feedback</div>
            <div className="font-bold text-blue-600 text-sm">
              {metrics.overall?.completion > 0 
                ? ((metrics.overall.feedback / metrics.overall.completion) * 100).toFixed(1) 
                : 0}%
            </div>
            <div className="text-[9px] text-gray-500 mt-0.5">{metrics.overall?.feedback?.toLocaleString() || 0}</div>
          </div>
        </div>
      </div>

      {/* Skills */}
      <div>
        <h4 className="text-xs font-semibold text-gray-800 mb-2">Skills Metrics</h4>
        <div className="space-y-1.5">
          {Object.entries(metrics.skills || {}).map(([skill, data]) => {
            const completionRate = parseFloat(getCompletionRate(data.completion, data.totalUsers))
            const warningLevel = getWarningLevel(completionRate)
            const subcategories = metrics.subcategories?.[skill]

            return (
              <div key={skill} className="border border-gray-200 rounded p-1.5 bg-white">
                <div className="flex items-center justify-between mb-0.5">
                  <div className="font-medium text-xs capitalize text-gray-800">{skill}</div>
                  {warningLevel !== 'normal' && (
                    <span className="text-xs">{warningLevel === 'critical' ? '🔴' : '⚠️'}</span>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-0.5 text-[10px] text-gray-600">
                  <div>Users: <span className="font-semibold text-gray-800">{data.totalUsers?.toLocaleString() || 0}</span></div>
                  <div className={`${warningLevel === 'critical' ? 'text-red-600' : warningLevel === 'warning' ? 'text-orange-600' : 'text-green-600'}`}>
                    Completion: <span className="font-semibold">{data.completion?.toLocaleString() || 0} ({completionRate}%)</span>
                  </div>
                  <div>Drop: <span className="font-semibold text-gray-800">{data.drop?.toLocaleString() || 0}</span></div>
                  <div>Back to Menu: <span className="font-semibold text-gray-800">{data.backToMainMenu?.toLocaleString() || 0}</span></div>
                  <div className="col-span-2">Feedback: <span className="font-semibold text-gray-800">{data.feedback?.toLocaleString() || 0}</span></div>
                </div>
                
                {/* Subcategories */}
                {subcategories && Object.keys(subcategories).length > 0 && (
                  <div className="mt-1.5 pt-1.5 border-t border-gray-200">
                    <div className="text-[10px] font-medium text-gray-700 mb-0.5">Subcategories:</div>
                    {Object.entries(subcategories).map(([subName, subData]) => {
                      const subCompletionRate = parseFloat(getCompletionRate(subData.completion, subData.totalUsers))
                      const subWarningLevel = getWarningLevel(subCompletionRate)
                      return (
                        <div key={subName} className="ml-1.5 mb-0.5 text-[10px]">
                          <div className="font-medium text-gray-700">{subName}</div>
                          <div className="text-gray-600 ml-1.5">
                            Users: {subData.totalUsers?.toLocaleString() || 0} | 
                            Completion: <span className={subWarningLevel === 'critical' ? 'text-red-600' : subWarningLevel === 'warning' ? 'text-orange-600' : 'text-green-600'}>
                              {subData.completion?.toLocaleString() || 0} ({subCompletionRate}%)
                            </span>
                            {subWarningLevel !== 'normal' && (
                              <span className="ml-0.5">{subWarningLevel === 'critical' ? '🔴' : '⚠️'}</span>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// Changes Summary Component
const ChangesSummary = ({ initial, compared }) => {
  if (!initial || !compared) return null

  const changes = [
    {
      label: 'Users',
      initial: initial.overall?.totalUsers || 0,
      compared: compared.overall?.totalUsers || 0
    },
    {
      label: 'Completion',
      initial: initial.overall?.completion || 0,
      compared: compared.overall?.completion || 0
    },
    {
      label: 'Drop',
      initial: initial.overall?.drop || 0,
      compared: compared.overall?.drop || 0
    },
    {
      label: 'Back to Main Menu',
      initial: initial.overall?.backToMainMenu || 0,
      compared: compared.overall?.backToMainMenu || 0
    },
    {
      label: 'Feedback',
      initial: initial.overall?.feedback || 0,
      compared: compared.overall?.feedback || 0
    }
  ]

  const calculateChange = (initial, compared) => {
    if (!initial || initial === 0) return compared > 0 ? 100 : 0
    return ((compared - initial) / initial) * 100
  }

  return (
    <div className="space-y-1.5">
      {changes.map((change, idx) => {
        const percentChange = calculateChange(change.initial, change.compared)
        const isPositive = parseFloat(percentChange) > 0
        const isNegative = parseFloat(percentChange) < 0
        const absChange = Math.abs(parseFloat(percentChange))

        return (
          <div key={idx} className="text-xs border-b border-gray-100 pb-1.5">
            {isPositive && (
              <div className="text-green-600 font-medium">
                {change.label} is {absChange.toFixed(1)}% higher
              </div>
            )}
            {isNegative && (
              <div className="text-red-600 font-medium">
                {change.label} is {absChange.toFixed(1)}% lower
              </div>
            )}
            {!isPositive && !isNegative && (
              <div className="text-gray-600 font-medium">
                {change.label} is unchanged
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

// Timeline View Component
const TimelineView = ({ filters }) => {
  const currentYear = new Date().getFullYear()
  const [selectedYear, setSelectedYear] = useState(currentYear)
  const [selectedSkill, setSelectedSkill] = useState('')
  const [selectedCategory1, setSelectedCategory1] = useState('')
  const [selectedCategory2, setSelectedCategory2] = useState('')
  const [selectedMetric, setSelectedMetric] = useState('all') // 'all', 'totalUsers', 'completion', 'drop', 'backToMainMenu', 'feedback'
  const [timelineData, setTimelineData] = useState([])
  const [loading, setLoading] = useState(false)
  const [showUsersAbsolute, setShowUsersAbsolute] = useState(false) // Toggle for users display

  const skills = ['', 'card', 'payments', 'fees', 'fraud', 'qna']
  const category1Options = ['', 'Incoming', 'Outgoing', 'Refund', 'Unrecognize']
  const category2Options = ['', 'twint', 'card', 'account']
  const metricOptions = [
    { value: 'all', label: 'All Together' },
    { value: 'totalUsers', label: 'Total Users' },
    { value: 'completion', label: 'Completion' },
    { value: 'drop', label: 'Drop' },
    { value: 'backToMainMenu', label: 'Back to Main Menu' },
    { value: 'feedback', label: 'Feedback' }
  ]

  // Generate months for the selected year
  const getMonthsForYear = (year) => {
    const months = []
    const currentDate = new Date()
    const isCurrentYear = year === currentDate.getFullYear()
    const endMonth = isCurrentYear ? currentDate.getMonth() + 1 : 12
    
    for (let i = 1; i <= endMonth; i++) {
      const date = new Date(year, i - 1, 1)
      months.push({
        month: i,
        monthName: date.toLocaleString('default', { month: 'short' }),
        year: year
      })
    }
    return months
  }

  // Fetch timeline data
  useEffect(() => {
    const fetchTimelineData = async () => {
      setLoading(true)
      try {
        const months = getMonthsForYear(selectedYear)
        const monthlyData = []

        for (const monthInfo of months) {
          const startDate = `${monthInfo.year}-${String(monthInfo.month).padStart(2, '0')}-01`
          // Get last day of the month
          const lastDay = new Date(monthInfo.year, monthInfo.month, 0).getDate()
          const endDate = `${monthInfo.year}-${String(monthInfo.month).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`

          const filterPayload = {
            dateType: 'dateRange',
            startDate: startDate,
            endDate: endDate,
            skill: selectedSkill || '',
            category1: selectedCategory1 || '',
            category2: selectedCategory2 || ''
          }

          const response = await fetch('http://localhost:8000/api/filters/skills-metrics', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(filterPayload)
          })

          if (response.ok) {
            const data = await response.json()
            const totalUsers = data.overall?.totalUsers || 0
            const completion = data.overall?.completion || 0
            const drop = data.overall?.drop || 0
            const backToMainMenu = data.overall?.backToMainMenu || 0
            const feedback = data.overall?.feedback || 0
            
            // Calculate percentages (except for totalUsers which can toggle)
            monthlyData.push({
              month: monthInfo.monthName,
              monthNum: monthInfo.month,
              totalUsers: totalUsers, // Keep absolute for users
              totalUsersPercent: 100, // Always 100% as baseline
              completion: totalUsers > 0 ? ((completion / totalUsers) * 100) : 0,
              completionAbsolute: completion,
              drop: totalUsers > 0 ? ((drop / totalUsers) * 100) : 0,
              dropAbsolute: drop,
              backToMainMenu: totalUsers > 0 ? ((backToMainMenu / totalUsers) * 100) : 0,
              backToMainMenuAbsolute: backToMainMenu,
              feedback: completion > 0 ? ((feedback / completion) * 100) : 0,
              feedbackAbsolute: feedback
            })
          }
        }

        setTimelineData(monthlyData)
      } catch (error) {
        console.error('Error fetching timeline data:', error)
        // Generate sample data on error
        const months = getMonthsForYear(selectedYear)
        const sampleData = months.map((monthInfo, idx) => {
          const totalUsers = 10000 - (idx * 200)
          const completion = 540 - (idx * 10)
          const drop = 4500 - (idx * 100)
          const backToMainMenu = 2000 - (idx * 50)
          const feedback = 530 - (idx * 10)
          
          return {
            month: monthInfo.monthName,
            monthNum: monthInfo.month,
            totalUsers: totalUsers,
            totalUsersPercent: 100,
            completion: totalUsers > 0 ? ((completion / totalUsers) * 100) : 0,
            completionAbsolute: completion,
            drop: totalUsers > 0 ? ((drop / totalUsers) * 100) : 0,
            dropAbsolute: drop,
            backToMainMenu: totalUsers > 0 ? ((backToMainMenu / totalUsers) * 100) : 0,
            backToMainMenuAbsolute: backToMainMenu,
            feedback: completion > 0 ? ((feedback / completion) * 100) : 0,
            feedbackAbsolute: feedback
          }
        })
        setTimelineData(sampleData)
      } finally {
        setLoading(false)
      }
    }

    fetchTimelineData()
  }, [selectedYear, selectedSkill, selectedCategory1, selectedCategory2])

  // Handle click on users line to toggle absolute/percentage
  const handleUsersLineClick = () => {
    setShowUsersAbsolute(!showUsersAbsolute)
  }

  return (
    <div className="space-y-4">
      {/* Compact Filters */}
      <div className="bg-white border border-gray-200 rounded-lg p-3">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Select Metric</label>
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value)}
              className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              {metricOptions.map(option => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Year</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(parseInt(e.target.value))}
              className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              {Array.from({ length: 6 }, (_, i) => currentYear - i).map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Skill</label>
            <select
              value={selectedSkill}
              onChange={(e) => setSelectedSkill(e.target.value)}
              className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              {skills.map(skill => (
                <option key={skill} value={skill}>{skill || 'All Skills'}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Category 1</label>
            <select
              value={selectedCategory1}
              onChange={(e) => setSelectedCategory1(e.target.value)}
              className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              {category1Options.map(cat => (
                <option key={cat} value={cat}>{cat || 'All Categories'}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Category 2</label>
            <select
              value={selectedCategory2}
              onChange={(e) => setSelectedCategory2(e.target.value)}
              className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              {category2Options.map(cat => (
                <option key={cat} value={cat}>{cat || 'All Categories'}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Timeline Chart */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
        {/* Chart Header */}
        <div className="bg-gradient-to-r from-gray-50 to-white border-b border-gray-200 px-6 py-4">
          <h3 className="text-base font-semibold text-gray-800 mb-1">
            Timeline Analysis - {selectedYear}
          </h3>
          <p className="text-xs text-gray-500">
            {selectedSkill && `Skill: ${selectedSkill.charAt(0).toUpperCase() + selectedSkill.slice(1)}`}
            {selectedCategory1 && ` • Category: ${selectedCategory1}`}
            {selectedCategory2 && ` • Method: ${selectedCategory2.charAt(0).toUpperCase() + selectedCategory2.slice(1)}`}
            {!selectedSkill && !selectedCategory1 && !selectedCategory2 && 'All metrics overview'}
          </p>
        </div>
        
        {/* Chart Content */}
        <div className="p-6">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-10 w-10 border-3 border-red-500 border-t-transparent mb-4"></div>
                <div className="text-gray-600 font-medium">Loading timeline data...</div>
              </div>
            </div>
          ) : timelineData.length > 0 ? (
            <ResponsiveContainer width="100%" height={450}>
              <LineChart 
                data={timelineData} 
                margin={{ top: 20, right: 30, left: 20, bottom: 30 }}
              >
                <defs>
                  {/* Gradient definitions for lines */}
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="colorCompletion" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="colorDrop" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="colorBackToMenu" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="colorFeedback" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid 
                  strokeDasharray="3 3" 
                  stroke="#e5e7eb" 
                  opacity={0.5}
                  vertical={false}
                />
                <XAxis 
                  dataKey="month" 
                  tick={{ fontSize: 11, fill: '#6b7280', fontWeight: 500 }}
                  axisLine={{ stroke: '#d1d5db', strokeWidth: 1 }}
                  tickLine={{ stroke: '#d1d5db' }}
                  label={{ 
                    value: 'Month', 
                    position: 'insideBottom', 
                    offset: -10, 
                    style: { 
                      textAnchor: 'middle', 
                      fill: '#374151',
                      fontSize: '12px',
                      fontWeight: 600
                    } 
                  }}
                />
                <YAxis 
                  tick={{ fontSize: 11, fill: '#6b7280', fontWeight: 500 }}
                  axisLine={{ stroke: '#d1d5db', strokeWidth: 1 }}
                  tickLine={{ stroke: '#d1d5db' }}
                  label={{ 
                    value: selectedMetric === 'totalUsers' && showUsersAbsolute 
                      ? 'Absolute Value' 
                      : 'Percentage (%)', 
                    angle: -90, 
                    position: 'insideLeft', 
                    style: { 
                      textAnchor: 'middle',
                      fill: '#374151',
                      fontSize: '12px',
                      fontWeight: 600
                    } 
                  }}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.98)',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                    padding: '12px'
                  }}
                  formatter={(value, name) => {
                    if (name === 'Total Users' || name === 'Total Users (absolute)' || name === 'Total Users (100%)') {
                      return [
                        <span key="value" className="font-semibold text-blue-600">
                          {showUsersAbsolute ? value.toLocaleString() : `${value.toLocaleString()} (100%)`}
                        </span>,
                        <span key="label" className="text-gray-700">Total Users</span>
                      ]
                    }
                    // For other metrics, show percentage with absolute in tooltip
                    const dataPoint = timelineData.find(d => {
                      if (name === 'Completion (%)') return Math.abs(d.completion - value) < 0.01
                      if (name === 'Drop (%)') return Math.abs(d.drop - value) < 0.01
                      if (name === 'Back to Menu (%)') return Math.abs(d.backToMainMenu - value) < 0.01
                      if (name === 'Feedback (%)') return Math.abs(d.feedback - value) < 0.01
                      return false
                    })
                    if (dataPoint) {
                      let absolute = 0
                      let color = '#6b7280'
                      if (name === 'Completion (%)') {
                        absolute = dataPoint.completionAbsolute
                        color = '#22c55e'
                      }
                      if (name === 'Drop (%)') {
                        absolute = dataPoint.dropAbsolute
                        color = '#f97316'
                      }
                      if (name === 'Back to Menu (%)') {
                        absolute = dataPoint.backToMainMenuAbsolute
                        color = '#a855f7'
                      }
                      if (name === 'Feedback (%)') {
                        absolute = dataPoint.feedbackAbsolute
                        color = '#06b6d4'
                      }
                      return [
                        <span key="value" className="font-semibold" style={{ color }}>
                          {value.toFixed(1)}% <span className="text-gray-500 text-xs">({absolute.toLocaleString()})</span>
                        </span>,
                        <span key="label" className="text-gray-700">{name.replace(' (%)', '')}</span>
                      ]
                    }
                    return [`${value.toFixed(1)}%`, name]
                  }}
                  labelStyle={{ 
                    color: '#111827', 
                    fontWeight: 600,
                    fontSize: '13px',
                    marginBottom: '8px',
                    borderBottom: '1px solid #e5e7eb',
                    paddingBottom: '6px'
                  }}
                />
                <Legend 
                  wrapperStyle={{ paddingTop: '20px' }}
                  iconType="line"
                  formatter={(value) => (
                    <span style={{ fontSize: '12px', color: '#374151', fontWeight: 500 }}>
                      {value}
                    </span>
                  )}
                />
                {/* Conditionally render lines based on selectedMetric */}
                {(selectedMetric === 'all' || selectedMetric === 'totalUsers') && (
                  <Line 
                    type="monotone" 
                    dataKey={showUsersAbsolute ? "totalUsers" : "totalUsersPercent"} 
                    stroke="#3b82f6" 
                    strokeWidth={3}
                    name={showUsersAbsolute ? "Total Users (absolute)" : "Total Users (100%)"}
                    dot={{ r: 5, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 7, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }}
                    onClick={handleUsersLineClick}
                    style={{ cursor: 'pointer' }}
                  />
                )}
                {(selectedMetric === 'all' || selectedMetric === 'completion') && (
                  <Line 
                    type="monotone" 
                    dataKey="completion" 
                    stroke="#22c55e" 
                    strokeWidth={3}
                    name="Completion (%)"
                    dot={{ r: 5, fill: '#22c55e', strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 7, fill: '#22c55e', strokeWidth: 2, stroke: '#fff' }}
                  />
                )}
                {(selectedMetric === 'all' || selectedMetric === 'drop') && (
                  <Line 
                    type="monotone" 
                    dataKey="drop" 
                    stroke="#f97316" 
                    strokeWidth={3}
                    name="Drop (%)"
                    dot={{ r: 5, fill: '#f97316', strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 7, fill: '#f97316', strokeWidth: 2, stroke: '#fff' }}
                  />
                )}
                {(selectedMetric === 'all' || selectedMetric === 'backToMainMenu') && (
                  <Line 
                    type="monotone" 
                    dataKey="backToMainMenu" 
                    stroke="#a855f7" 
                    strokeWidth={3}
                    name="Back to Menu (%)"
                    dot={{ r: 5, fill: '#a855f7', strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 7, fill: '#a855f7', strokeWidth: 2, stroke: '#fff' }}
                  />
                )}
                {(selectedMetric === 'all' || selectedMetric === 'feedback') && (
                  <Line 
                    type="monotone" 
                    dataKey="feedback" 
                    stroke="#06b6d4" 
                    strokeWidth={3}
                    name="Feedback (%)"
                    dot={{ r: 5, fill: '#06b6d4', strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 7, fill: '#06b6d4', strokeWidth: 2, stroke: '#fff' }}
                  />
                )}
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center py-20">
              <div className="text-gray-400 text-4xl mb-4">📊</div>
              <div className="text-gray-500 font-medium">No data available for the selected filters</div>
              <div className="text-gray-400 text-sm mt-2">Try adjusting your filter criteria</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CompareView
