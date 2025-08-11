import React from "react";

function SkillGapAnalysis({ userSkills = "", suggestions = [] }) {
  // If no suggestions, don't render anything
  if (!suggestions.length) return null;

  // Convert user skills string to a lowercase array for comparison
  const userSkillsArr = userSkills
    .toLowerCase()
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);

  // Gather all required skills from the suggestions, lowercase them, and remove duplicates using Set
  const requiredSkills = [
    ...new Set(
      suggestions.flatMap((s) =>
        s.requiredSkills.map((skill) => skill.toLowerCase())
      )
    ),
  ];

  // Find skills the user does NOT have
  const missingSkills = requiredSkills.filter(
    (skill) => !userSkillsArr.includes(skill)
  );

  // If no skills are missing
  if (!missingSkills.length) {
    return (
      <div className="max-w-4xl mx-auto mt-8 p-6 bg-green-100 border border-green-400 rounded shadow text-center text-green-700 font-semibold">
         Great! You have all the required skills.
      </div>
    );
  }

  // Render missing skills list
  return (
    <div className="max-w-4xl mx-auto mt-8 p-6 bg-red-100 border border-red-400 rounded shadow flex justify-between flex flex-col">
      <h3 className="text-xl font-semibold mb-4 text-red-700 flex items-center gap-2">
        Skill Gap Analysis
      </h3>
      <p className="mb-3 text-red-700 font-medium">
        You are missing these skills:
      </p>
      <ul className="list-disc list-inside text-red-700 space-y-1">
        {missingSkills.map((skill, idx) => (
          <li key={idx} className="capitalize">
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SkillGapAnalysis;
