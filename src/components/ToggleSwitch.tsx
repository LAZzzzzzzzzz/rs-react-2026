import { useState } from 'react';

export default function ToggleSwitch() {
  const [isOn, setIsOn] = useState(false);

  return (
    <div className="flex gap-1">
      <span className={isOn ? 'text-gray-400' : 'text-white'}>°C</span>{' '}
      <button
        aria-label="Toggle temperature unit"
        aria-pressed={isOn}
        onClick={() => setIsOn((prev) => !prev)}
        className={`w-12 h-7 rounded-full p-1 transition-colors duration-300 ${
          isOn ? 'bg-blue-500' : 'bg-slate-900/85 '
        }`}
      >
        <span
          className={`block w-5 h-5 rounded-full bg-white transition-transform duration-300 ${
            isOn ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
      <span className={isOn ? 'text-white' : 'text-gray-400'}>°F</span>
    </div>
  );
}
