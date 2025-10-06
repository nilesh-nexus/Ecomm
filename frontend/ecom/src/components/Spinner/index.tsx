'use client';

function Spinner() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/30 backdrop-blur-sm">
      <div className="h-12 w-12 border-4 border-gray-300 border-t-teal-900 rounded-full animate-spin"></div>
    </div>
  );
}

export default Spinner;
