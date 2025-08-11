import React from "react";

function CareerSuggestions({ suggestions }) {
  if (!suggestions || suggestions.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-6">No Suggestions Yet...</p>
    );
  }

  return (
    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 sm:px-6">
      {suggestions.map((suggestion, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition duration-300"
        >
          <h3 className="text-lg sm:text-xl font-bold text-indigo-600 mb-2">
            {suggestion.title}
          </h3>
          <p className="text-sm sm:text-base text-gray-700 mb-3">
            {suggestion.description}
          </p>

          {suggestion.resources && suggestion.resources.length > 0 && (
            <div className="mt-4">
              <h4 className="font-semibold text-indigo-600 mb-2">Resources:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-700 text-sm">
                {suggestion.resources.map((resource, i) => (
                  <li key={i}>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-500 hover:underline"
                    >
                      {resource.name}
                    </a>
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

export default CareerSuggestions;
