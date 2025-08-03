
import React from 'react';
import { TimeSlot } from '../types';
import { TIME_SLOTS } from '../constants';
import { ClockIcon } from './IconComponents';

interface TimeSlotSelectorProps {
  selectedTimeSlot: TimeSlot;
  onSelectTimeSlot: (timeSlot: TimeSlot) => void;
}

const TimeSlotSelector: React.FC<TimeSlotSelectorProps> = ({ selectedTimeSlot, onSelectTimeSlot }) => {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-1">
        Preferred Time Slot <span className="text-red-500">*</span>
      </label>
      <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
        {TIME_SLOTS.map((slot) => (
          <button
            key={slot}
            type="button"
            onClick={() => onSelectTimeSlot(slot)}
            className={`w-full flex-1 p-3 text-sm rounded-lg border transition-colors flex items-center justify-center
              ${selectedTimeSlot === slot
                ? 'bg-emerald-500 border-emerald-500 text-white font-bold shadow-md'
                : 'bg-white border-slate-300 hover:bg-emerald-50 hover:border-emerald-300'
              }`}
          >
            <ClockIcon className={`h-4 w-4 mr-2 ${selectedTimeSlot === slot ? 'text-white' : 'text-slate-400'}`} />
            {slot.split(' ')[0]}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TimeSlotSelector;
