export default function Input() {
  return (
    <div className="relative flex items-center">
      <svg
        xmlns="http://w3.org"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-4 h-4 text-gray-400 absolute left-3 pointer-events-none"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>

      <input
        type="search"
        placeholder="Search for a city. . ."
        className="w-full pl-9 pr-3 py-2 text-white bg-slate-800/60 border border-white/10 rounded-lg focus:outline-none"
      />
    </div>
  );
}
