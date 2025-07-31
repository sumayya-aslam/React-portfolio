import React from 'react'


function Skill() {
     const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Git & GitHub",
    "Bootstrap",
    "REST APIs"
  ];

  return (
    <div>
        <section id="skills" className="py-16 px-4 bg-gray-100 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-white">My Skills</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="p-4 border rounded-lg shadow-sm bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
            >
              <p className="text-lg font-medium text-gray-800 dark:text-white">{skill}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    </div>
  )
}

export default Skill
