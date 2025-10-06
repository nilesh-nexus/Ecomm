import { useState } from "react";

const Accordion = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b py-4">
      <button
        className="w-full text-left font-semibold text-teal-800 flex justify-between items-center"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{title}</span>
        <span className="text-xl">{isOpen ? "-" : "+"}</span>
      </button>

      {isOpen && (
        <p className="mt-3 text-gray-700 text-sm leading-relaxed">
          {content}
        </p>
      )}
    </div>
  );
};

export default Accordion;
