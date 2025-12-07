import React from 'react'
import ConversationFlow from '../ConversationFlow'
import StepMetrics from '../StepMetrics'
import DetailBoxes from '../DetailBoxes'

const DetailsView = ({ filters, getFilteredStepMetrics, selectedStep, setSelectedStep }) => {
  return (
    <div className="space-y-6">
      {/* Conversation Flow Schema */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Conversation Flow</h2>
        <ConversationFlow 
          skill={filters.skill}
          category1={filters.category1}
          category2={filters.category2}
          dateType={filters.dateType}
          startDate={filters.startDate}
          endDate={filters.endDate}
          week={filters.week}
          month={filters.month}
        />
      </div>

      {/* Step Metrics */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Step Metrics</h2>
        <StepMetrics 
          metrics={getFilteredStepMetrics()} 
          selectedStep={selectedStep}
          onStepSelect={setSelectedStep}
        />
      </div>

      {/* Detail Boxes */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Details</h2>
        <DetailBoxes />
      </div>
    </div>
  )
}

export default DetailsView

