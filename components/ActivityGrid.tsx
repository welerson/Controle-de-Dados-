
import React, { useState } from 'react';
import { ACTIVITIES } from '../constants';
import { ActivityDefinition } from '../types';
import QuantityModal from './QuantityModal';

interface Props {
  onAddLog: (activityName: string, quantity: number) => void;
}

const ActivityGrid: React.FC<Props> = ({ onAddLog }) => {
  const [selectedActivity, setSelectedActivity] = useState<ActivityDefinition | null>(null);

  const handleOpenModal = (activity: ActivityDefinition) => {
    setSelectedActivity(activity);
  };

  const handleCloseModal = () => {
    setSelectedActivity(null);
  };

  const handleConfirm = (quantity: number) => {
    if (selectedActivity) {
      onAddLog(selectedActivity.name, quantity);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ACTIVITIES.map((activity) => (
          <button
            key={activity.id}
            onClick={() => handleOpenModal(activity)}
            className="flex items-center gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 text-left transition-all active:scale-95 group"
          >
            <span className="text-3xl grayscale group-hover:grayscale-0 transition-all">{activity.icon}</span>
            <span className="text-sm font-bold text-slate-800 leading-tight uppercase">
              {activity.name}
            </span>
          </button>
        ))}
      </div>

      {selectedActivity && (
        <QuantityModal
          activityName={selectedActivity.name}
          onClose={handleCloseModal}
          onConfirm={handleConfirm}
        />
      )}
    </>
  );
};

export default ActivityGrid;
