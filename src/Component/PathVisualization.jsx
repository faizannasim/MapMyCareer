import React from "react";

function PathVisualization({ suggestions }) {
  if (!suggestions || suggestions.length === 0) {
    return null; // agar suggestions nahi to kuch mat dikhao
  }

  return (
    <div className="max-w-4xl mx-auto mt-8 p-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center text-indigo-600">
        Career Path Visualization
      </h2>

      {suggestions.map((suggestion, index) => (
        <div
          key={index}
          className="mb-6 border-l-4 border-indigo-500 pl-4 relative"
        >
          <div className="absolute -left-3 top-2 w-6 h-6 bg-indigo-500 rounded-full"></div>
          <h3 className="text-xl font-semibold">{suggestion.title}</h3>
          <p className="mt-1 text-gray-700">{suggestion.description}</p>

          {suggestion.requiredSkills && suggestion.requiredSkills.length > 0 && (
            <div className="mt-2">
              <h4 className="font-semibold text-indigo-600">Skills Needed:</h4>
              <ul className="list-disc list-inside mt-1 text-gray-600">
                {suggestion.requiredSkills.map((skill, idx) => (
                  <li key={idx} className="capitalize">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default PathVisualization;
