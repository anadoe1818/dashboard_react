import React, { useState, useEffect } from 'react'
import Xarrow, { Xwrapper } from 'react-xarrows'

const ConversationFlow = ({ skill, category1, category2, dateType, startDate, endDate, week, month }) => {
  const [flowData, setFlowData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchFlowData = async () => {
      setLoading(true)
      setError(null)
      
      try {
        const filters = {
          skill: skill || '',
          category1: category1 || '',
          category2: category2 || '',
          dateType: dateType || '',
          startDate: startDate || '',
          endDate: endDate || '',
          week: week || '',
          month: month || ''
        }

        const response = await fetch('http://localhost:8000/api/filters/flow-data', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(filters)
        })

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const data = await response.json()
        setFlowData(data)
      } catch (err) {
        console.error('Error fetching flow data:', err)
        setError(err.message)
        setFlowData({ steps: [], bypassConnections: [], loopConnections: [] })
      } finally {
        setLoading(false)
      }
    }

    fetchFlowData()
  }, [skill, category1, category2, dateType, startDate, endDate, week, month])

  // FlowBox with dark red border and light grey background - matching the diagram
  const FlowBox = ({ id, label, users }) => {
    return (
      <div 
        id={id} 
        className="
          bg-gray-100
          border-2 
          border-red-700
          rounded-lg
          px-5 py-4 
          shadow-md
          min-w-[200px]
          max-w-[220px]
          text-center
        "
      >
        <div className="font-bold text-base text-gray-800 mb-2">
          {label}
        </div>
        <div className="text-sm font-semibold text-gray-700">
          Users: <span className="text-lg font-bold text-gray-900">{users.toLocaleString()}</span>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-red-700 mb-4"></div>
          <div className="text-gray-600 font-medium">Loading flow data...</div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="text-center max-w-md">
          <div className="text-red-600 mb-3 text-lg font-semibold">Error loading flow</div>
          <div className="text-sm text-gray-600 mb-2">{error}</div>
          <div className="text-xs text-gray-500">Make sure the Python backend server is running at http://localhost:8000</div>
        </div>
      </div>
    )
  }

  if (!flowData || !flowData.steps || flowData.steps.length === 0) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="text-center">
          <div className="text-gray-500 font-medium">No flow data available</div>
          <div className="text-xs text-gray-400 mt-2">Try adjusting your filters</div>
        </div>
      </div>
    )
  }

  const { steps, bypassConnections = [], loopConnections = [] } = flowData

  return (
    <div className="w-full overflow-auto py-12 bg-white">
      <div className="min-w-max px-12">
        <Xwrapper>
          <div className="relative">
            {/* Main horizontal flow path */}
            <div className="flex items-center">
              {steps.map((step, index) => {
                return (
                  <React.Fragment key={step.id}>
                    <FlowBox 
                      id={step.id} 
                      label={step.label} 
                      users={step.users}
                    />
                    
                    {/* Forward arrow to next step */}
                    {index < steps.length - 1 && (
                      <>
                        <div className="mx-8"></div>
                        <Xarrow 
                          start={step.id} 
                          end={steps[index + 1].id} 
                          color="#6b7280" 
                          strokeWidth={3}
                          path="smooth"
                          curveness={0.2}
                          startAnchor="right"
                          endAnchor="left"
                          headSize={7}
                          tailSize={0}
                          showHead={true}
                          showTail={false}
                          lineColor="#6b7280"
                          headColor="#6b7280"
                          divContainerStyle={{
                            zIndex: 1
                          }}
                        />
                      </>
                    )}
                  </React.Fragment>
                )
              })}
            </div>
            
            {/* Loop connections (e.g., Twint back to Payment) */}
            {loopConnections.map((loop, idx) => {
              const fromStep = steps.find(s => s.id === loop.from)
              const toStep = steps.find(s => s.id === loop.to)
              
              if (!fromStep || !toStep) return null
              
              return (
                <Xarrow
                  key={`loop-${idx}`}
                  start={loop.from}
                  end={loop.to}
                  color="#6b7280"
                  strokeWidth={2.5}
                  path="smooth"
                  curveness={1.5}
                  startAnchor="left"
                  endAnchor="left"
                  headSize={6}
                  tailSize={0}
                  showHead={true}
                  showTail={false}
                  lineColor="#6b7280"
                  headColor="#6b7280"
                  _cpx1Offset={-80}
                  _cpy1Offset={-50}
                  _cpx2Offset={-80}
                  _cpy2Offset={-50}
                  divContainerStyle={{
                    zIndex: 0
                  }}
                  labels={loop.label ? {
                    middle: (
                      <div className="
                        bg-white 
                        border border-gray-300 
                        rounded px-2 py-1 
                        shadow-sm
                        text-xs font-medium text-gray-700
                        whitespace-nowrap
                      ">
                        {loop.label}
                      </div>
                    )
                  } : undefined}
                />
              )
            })}
            
            {/* Bypass/exit connections (curved arrows going down/right) */}
            {bypassConnections.map((bypass, idx) => {
              const fromStep = steps.find(s => s.id === bypass.from)
              
              if (!fromStep) return null
              
              // Handle exit arrows (isExit flag or self-reference)
              if (bypass.isExit || bypass.from === bypass.to) {
                // Create an invisible target element for the exit arrow
                const exitId = `exit-${bypass.from}-${idx}`
                const fromIndex = steps.findIndex(s => s.id === bypass.from)
                
                return (
                  <React.Fragment key={`exit-${idx}`}>
                    {/* Invisible target for exit arrow */}
                    <div 
                      id={exitId}
                      style={{
                        position: 'absolute',
                        left: `${(fromIndex + 1) * 280}px`,
                        top: '200px',
                        width: '1px',
                        height: '1px',
                        visibility: 'hidden'
                      }}
                    />
                    <Xarrow
                      start={bypass.from}
                      end={exitId}
                      color="#6b7280"
                      strokeWidth={2.5}
                      path="smooth"
                      curveness={1.5}
                      startAnchor="bottom"
                      endAnchor="top"
                      headSize={6}
                      tailSize={0}
                      showHead={true}
                      showTail={false}
                      lineColor="#6b7280"
                      headColor="#6b7280"
                      _cpx1Offset={60}
                      _cpy1Offset={50}
                      _cpx2Offset={60}
                      _cpy2Offset={100}
                      divContainerStyle={{
                        zIndex: 0
                      }}
                      labels={bypass.label ? {
                        middle: (
                          <div className="
                            bg-white 
                            border border-gray-300 
                            rounded px-2 py-1 
                            shadow-sm
                            text-xs font-medium text-gray-700
                            whitespace-nowrap
                          ">
                            {bypass.label}
                          </div>
                        )
                      } : undefined}
                    />
                  </React.Fragment>
                )
              }
              
              // Regular bypass connections
              const toStep = steps.find(s => s.id === bypass.to)
              if (!toStep) return null
              
              const fromIndex = steps.findIndex(s => s.id === bypass.from)
              const toIndex = steps.findIndex(s => s.id === bypass.to)
              
              return (
                <Xarrow
                  key={`bypass-${idx}`}
                  start={bypass.from}
                  end={bypass.to}
                  color="#6b7280"
                  strokeWidth={2.5}
                  path="smooth"
                  curveness={1.2}
                  startAnchor="bottom"
                  endAnchor={toIndex > fromIndex ? "bottom" : "top"}
                  headSize={6}
                  tailSize={0}
                  showHead={true}
                  showTail={false}
                  lineColor="#6b7280"
                  headColor="#6b7280"
                  _cpx1Offset={fromIndex < toIndex ? 60 : -60}
                  _cpy1Offset={50}
                  _cpx2Offset={fromIndex < toIndex ? -60 : 60}
                  _cpy2Offset={50}
                  divContainerStyle={{
                    zIndex: 0
                  }}
                  labels={bypass.label ? {
                    middle: (
                      <div className="
                        bg-white 
                        border-2 border-gray-300 
                        rounded-md 
                        px-3 py-1.5 
                        shadow-md
                        text-xs font-semibold text-gray-700
                        whitespace-nowrap
                      ">
                        {bypass.label}
                      </div>
                    )
                  } : undefined}
                />
              )
            })}
          </div>
        </Xwrapper>
      </div>
    </div>
  )
}

export default ConversationFlow
