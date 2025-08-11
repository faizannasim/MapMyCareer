import React, { useState } from "react";
import SkillGapAnalysis from "./SkillGapAnalysis";
import CareerPathForm from "./CareerPathForm";
import CareerSuggestions from "./CareerSuggestions";
import PathVisualization from "./PathVisualization";
import Header from "./Header";
import { toast } from "react-toastify";

const MOCK_SUGGESTIONS = [
  {
    title: "Frontend Developer",
    description: "Build interactive UIs using React and Tailwind.",
    requiredSkills: ["react", "javascript", "css", "tailwind"],
    resources: [
      { name: "React Docs", url: "https://reactjs.org/docs/getting-started.html" },
      { name: "Tailwind CSS", url: "https://tailwindcss.com/docs" },
    ],
  },
  {
    title: "Backend Developer",
    description: "Design scalable backend APIs using Node.js and databases.",
    requiredSkills: ["node.js", "express", "mongodb", "sql"],
    resources: [
      { name: "Node.js Docs", url: "https://nodejs.org/en/docs/" },
      { name: "Express Guide", url: "https://expressjs.com/en/starter/installing.html" },
    ],
  },
  {
    title: "Data Scientist",
    description: "Analyze and model data using Python and machine learning.",
    requiredSkills: ["python", "machine learning", "data analysis"],
    resources: [
      { name: "Python Tutorial", url: "https://docs.python.org/3/tutorial/" },
      { name: "Scikit-learn", url: "https://scikit-learn.org/stable/" },
    ],
  },
];

function CareerContainer() {
  const [suggestions, setSuggestions] = useState([]);
  const [userSkills, setUserSkills] = useState("");

  const handleFormSubmit = (formData) => {
    if (!formData.skills.trim()) {
      setSuggestions([]);
      toast.error("Enter Your Career Info");
      return;
    }

    setUserSkills(formData.skills);

    const skillsArr = formData.skills
      .toLowerCase()
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const filtered = MOCK_SUGGESTIONS.filter((suggestion) =>
      suggestion.requiredSkills.some((skill) => skillsArr.includes(skill))
    );

    setSuggestions(filtered.length ? filtered : MOCK_SUGGESTIONS);
  };

  return (
    <>
      <Header />
      <CareerPathForm onSubmit={handleFormSubmit} />
      <CareerSuggestions suggestions={suggestions} />
      <PathVisualization suggestions={suggestions} />
      <SkillGapAnalysis userSkills={userSkills} suggestions={suggestions} />
    </>
  );
}

export default CareerContainer;
