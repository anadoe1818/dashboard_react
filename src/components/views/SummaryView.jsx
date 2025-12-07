import React, { useState, useEffect } from 'react'

const SummaryView = ({ filters }) => {
  const [overallMetrics, setOverallMetrics] = useState(null)
  const [skillsMetrics, setSkillsMetrics] = useState(null)
  const [expandedSkills, setExpandedSkills] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMetrics = async () => {
      setLoading(true)
      try {
        // Fetch skills metrics from backend (includes overall metrics)
        const response = await fetch('http://localhost:8000/api/filters/skills-metrics', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(filters)
        })

        if (response.ok) {
          const data = await response.json()
          
          // Set overall metrics
          setOverallMetrics({
            totalUsers: data.overall?.totalUsers || 0,
            completion: data.overall?.completion || 0,
            drop: data.overall?.drop || 0,
            backToMainMenu: data.overall?.backToMainMenu || 0,
            feedback: data.overall?.feedback || 0
          })

          // Set skills metrics
          setSkillsMetrics({
            skills: data.skills || {},
            subcategories: data.subcategories || {}
          })
        } else {
          throw new Error('Failed to fetch metrics')
        }
      } catch (error) {
        console.error('Error fetching metrics:', error)
        // Fallback to default values
        setOverallMetrics({
          totalUsers: 0,
          completion: 0,
          drop: 0,
          backToMainMenu: 0,
          feedback: 0
        })
        setSkillsMetrics({
          skills: {},
          subcategories: {}
        })
      } finally {
        setLoading(false)
      }
    }

    fetchMetrics()
  }, [filters])

  const toggleSkill = (skill) => {
    setExpandedSkills(prev => ({
      ...prev,
      [skill]: !prev[skill]
    }))
  }

  const getCompletionRate = (completed, total) => {
    return total > 0 ? ((completed / total) * 100).toFixed(1) : 0
  }

  const getWarningLevel = (completionRate) => {
    if (completionRate < 5) return 'critical'
    if (completionRate < 10) return 'warning'
    return 'normal'
  }

  const MetricCard = ({ label, value, subtitle, color = 'blue', showPercentage = false, totalUsers = 0 }) => {
    const colorClasses = {
      blue: 'bg-blue-50 border-blue-200 text-blue-700',
      green: 'bg-green-50 border-green-200 text-green-700',
      orange: 'bg-orange-50 border-orange-200 text-orange-700',
      red: 'bg-red-50 border-red-200 text-red-700',
      purple: 'bg-purple-50 border-purple-200 text-purple-700'
    }

    const percentage = showPercentage && totalUsers > 0 
      ? ((value / totalUsers) * 100).toFixed(1) 
      : null

    return (
      <div className={`border-2 rounded-lg p-6 ${colorClasses[color]}`}>
        <div className="text-sm font-semibold opacity-80 mb-2">{label}</div>
        {showPercentage && percentage !== null ? (
          <>
            <div className="text-3xl font-bold mb-1">{percentage}%</div>
            <div className="text-sm opacity-75">{value.toLocaleString()}</div>
          </>
        ) : (
          <div className="text-3xl font-bold mb-1">{value.toLocaleString()}</div>
        )}
        {subtitle && <div className="text-xs opacity-75 mt-1">{subtitle}</div>}
      </div>
    )
  }

  const SkillRow = ({ skillName, metrics, hasSubcategories, subcategories }) => {
    const completionRate = parseFloat(getCompletionRate(metrics.completion, metrics.totalUsers))
    const warningLevel = getWarningLevel(completionRate)
    const isExpanded = expandedSkills[skillName]

    return (
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        {/* Main Skill Row */}
        <div className={`bg-white p-4 hover:bg-gray-50 transition-colors ${isExpanded ? 'border-b border-gray-200' : ''}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 flex-1">
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-gray-800 capitalize">{skillName}</span>
                {hasSubcategories && (
                  <button
                    onClick={() => toggleSkill(skillName)}
                    className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-bold hover:bg-blue-200 transition-colors"
                    title="Click to see subcategories"
                  >
                    {Object.keys(subcategories || {}).length}
                  </button>
                )}
              </div>
              <div className="flex items-center space-x-6 flex-1">
                <div className="text-sm">
                  <span className="text-gray-600">Users: </span>
                  <span className="font-semibold text-gray-800">{metrics.totalUsers.toLocaleString()}</span>
                </div>
                <div className="text-sm">
                  <span className="text-gray-600">Completion: </span>
                  <span className={`font-semibold ${
                    warningLevel === 'critical' ? 'text-red-600' :
                    warningLevel === 'warning' ? 'text-orange-600' :
                    'text-green-600'
                  }`}>
                    {metrics.completion.toLocaleString()} ({completionRate}%)
                  </span>
                  {warningLevel !== 'normal' && (
                    <span className="ml-2 text-xs">
                      {warningLevel === 'critical' ? '🔴' : '⚠️'}
                    </span>
                  )}
                </div>
                <div className="text-sm">
                  <span className="text-gray-600">Drop: </span>
                  <span className="font-semibold text-gray-800">{metrics.drop.toLocaleString()}</span>
                </div>
                <div className="text-sm">
                  <span className="text-gray-600">Back to Menu: </span>
                  <span className="font-semibold text-gray-800">{metrics.backToMainMenu.toLocaleString()}</span>
                </div>
                <div className="text-sm">
                  <span className="text-gray-600">Feedback: </span>
                  <span className="font-semibold text-gray-800">{metrics.feedback.toLocaleString()}</span>
                </div>
              </div>
            </div>
            {hasSubcategories && (
              <button
                onClick={() => toggleSkill(skillName)}
                className="ml-4 text-gray-500 hover:text-gray-700 transition-colors"
              >
                {isExpanded ? '▼' : '▶'}
              </button>
            )}
          </div>
        </div>

        {/* Subcategories */}
        {isExpanded && subcategories && (
          <div className="bg-gray-50 border-t border-gray-200">
            {Object.entries(subcategories).map(([subName, subMetrics]) => {
              const subCompletionRate = parseFloat(getCompletionRate(subMetrics.completion, subMetrics.totalUsers))
              const subWarningLevel = getWarningLevel(subCompletionRate)
              
              return (
                <div key={subName} className="px-8 py-3 border-b border-gray-200 last:border-b-0">
                  <div className="flex items-center space-x-6">
                    <div className="w-32">
                      <span className="text-sm font-medium text-gray-700">{subName}</span>
                    </div>
                    <div className="flex items-center space-x-6 flex-1">
                      <div className="text-sm w-24">
                        <span className="text-gray-600">Users: </span>
                        <span className="font-semibold text-gray-800">{subMetrics.totalUsers.toLocaleString()}</span>
                      </div>
                      <div className="text-sm w-32">
                        <span className="text-gray-600">Completion: </span>
                        <span className={`font-semibold ${
                          subWarningLevel === 'critical' ? 'text-red-600' :
                          subWarningLevel === 'warning' ? 'text-orange-600' :
                          'text-green-600'
                        }`}>
                          {subMetrics.completion.toLocaleString()} ({subCompletionRate}%)
                        </span>
                        {subWarningLevel !== 'normal' && (
                          <span className="ml-1 text-xs">
                            {subWarningLevel === 'critical' ? '🔴' : '⚠️'}
                          </span>
                        )}
                      </div>
                      <div className="text-sm w-24">
                        <span className="text-gray-600">Drop: </span>
                        <span className="font-semibold text-gray-800">{subMetrics.drop.toLocaleString()}</span>
                      </div>
                      <div className="text-sm w-28">
                        <span className="text-gray-600">Back to Menu: </span>
                        <span className="font-semibold text-gray-800">{subMetrics.backToMainMenu.toLocaleString()}</span>
                      </div>
                      <div className="text-sm w-24">
                        <span className="text-gray-600">Feedback: </span>
                        <span className="font-semibold text-gray-800">{subMetrics.feedback.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-red-700 mb-4"></div>
          <div className="text-gray-600 font-medium">Loading metrics...</div>
        </div>
      </div>
    )
  }

  if (!overallMetrics || !skillsMetrics) {
    return (
      <div className="text-center py-16">
        <div className="text-gray-500">No metrics available</div>
      </div>
    )
  }

  const completionRate = getCompletionRate(overallMetrics.completion, overallMetrics.totalUsers)

  return (
    <div className="space-y-6">
      {/* Overall Metrics */}
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Overall Metrics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <MetricCard
            label="Total Users"
            value={overallMetrics.totalUsers}
            subtitle={`Completion: ${completionRate}%`}
            color="blue"
            showPercentage={false}
          />
          <MetricCard
            label="Completion"
            value={overallMetrics.completion}
            subtitle=""
            color="green"
            showPercentage={true}
            totalUsers={overallMetrics.totalUsers}
          />
          <MetricCard
            label="Drop"
            value={overallMetrics.drop}
            subtitle=""
            color="orange"
            showPercentage={true}
            totalUsers={overallMetrics.totalUsers}
          />
          <MetricCard
            label="Back to Main Menu"
            value={overallMetrics.backToMainMenu}
            subtitle=""
            color="purple"
            showPercentage={true}
            totalUsers={overallMetrics.totalUsers}
          />
          <MetricCard
            label="Feedback"
            value={overallMetrics.feedback}
            subtitle=""
            color="blue"
            showPercentage={true}
            totalUsers={overallMetrics.completion}
          />
        </div>
      </div>

      {/* Skills Metrics */}
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Skills Metrics</h2>
        <div className="space-y-3">
          {Object.entries(skillsMetrics.skills).map(([skillName, metrics]) => (
            <SkillRow
              key={skillName}
              skillName={skillName}
              metrics={metrics}
              hasSubcategories={metrics.hasSubcategories}
              subcategories={skillsMetrics.subcategories[skillName]}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default SummaryView
