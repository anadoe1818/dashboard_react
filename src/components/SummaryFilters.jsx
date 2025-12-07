import React, { useState, useRef, useEffect } from 'react'

const SummaryFilters = ({ filters, onFilterChange }) => {
  const sliderRef = useRef(null)
  const [isDraggingStart, setIsDraggingStart] = useState(false)
  const [isDraggingEnd, setIsDraggingEnd] = useState(false)

  // Default date range (last 90 days)
  const today = new Date()
  const defaultStartDate = new Date(today)
  defaultStartDate.setDate(today.getDate() - 90)
  
  const startDate = filters.startDate ? new Date(filters.startDate) : defaultStartDate
  const endDate = filters.endDate ? new Date(filters.endDate) : today

  // Format date as "01.May.25"
  const formatDate = (date) => {
    const day = String(date.getDate()).padStart(2, '0')
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const month = monthNames[date.getMonth()]
    const year = String(date.getFullYear()).slice(-2)
    return `${day}.${month}.${year}`
  }

  // Convert date to position (0-100%)
  const dateToPosition = (date, minDate, maxDate) => {
    const totalDays = (maxDate - minDate) / (1000 * 60 * 60 * 24)
    const daysFromStart = (date - minDate) / (1000 * 60 * 60 * 24)
    return (daysFromStart / totalDays) * 100
  }

  // Convert position to date
  const positionToDate = (position, minDate, maxDate) => {
    const totalDays = (maxDate - minDate) / (1000 * 60 * 60 * 24)
    const daysFromStart = (position / 100) * totalDays
    const newDate = new Date(minDate)
    newDate.setDate(newDate.getDate() + daysFromStart)
    return newDate
  }

  // Min and max dates for the slider (last 180 days)
  const minDate = new Date(today)
  minDate.setDate(today.getDate() - 180)
  const maxDate = today

  const startPosition = Math.max(0, Math.min(100, dateToPosition(startDate, minDate, maxDate)))
  const endPosition = Math.max(0, Math.min(100, dateToPosition(endDate, minDate, maxDate)))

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
      onFilterChange('startDate', newDate.toISOString().split('T')[0])
    } else if (isDraggingEnd) {
      const newPosition = Math.max(clampedPosition, startPosition + 1)
      const newDate = positionToDate(newPosition, minDate, maxDate)
      onFilterChange('endDate', newDate.toISOString().split('T')[0])
    }
  }

  const handleMouseUp = () => {
    setIsDraggingStart(false)
    setIsDraggingEnd(false)
  }

  useEffect(() => {
    if (isDraggingStart || isDraggingEnd) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isDraggingStart, isDraggingEnd, startPosition, endPosition])

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
      <div className="flex items-center space-x-4">
        {/* Start Date Label */}
        <div className="text-sm font-medium text-gray-700 whitespace-nowrap">
          {formatDate(startDate)}
        </div>

        {/* Slider Container */}
        <div className="flex-1 relative" ref={sliderRef}>
          {/* Track */}
          <div className="h-2 bg-gray-200 rounded-full relative">
            {/* Selected Range */}
            <div
              className="absolute h-2 bg-red-500 rounded-full"
              style={{
                left: `${startPosition}%`,
                width: `${endPosition - startPosition}%`
              }}
            />
            
            {/* Start Handle */}
            <div
              className="absolute w-4 h-4 bg-red-600 rounded-full cursor-grab active:cursor-grabbing shadow-md transform -translate-y-1 -translate-x-2 hover:scale-110 transition-transform z-10"
              style={{ left: `${startPosition}%` }}
              onMouseDown={handleMouseDown('start')}
            />

            {/* End Handle */}
            <div
              className="absolute w-4 h-4 bg-red-600 rounded-full cursor-grab active:cursor-grabbing shadow-md transform -translate-y-1 -translate-x-2 hover:scale-110 transition-transform z-10"
              style={{ left: `${endPosition}%` }}
              onMouseDown={handleMouseDown('end')}
            />
          </div>
        </div>

        {/* End Date Label */}
        <div className="text-sm font-medium text-gray-700 whitespace-nowrap">
          {formatDate(endDate)}
        </div>
      </div>
    </div>
  )
}

export default SummaryFilters
