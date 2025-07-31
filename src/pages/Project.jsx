import React from 'react'

function Project() {
 
   const projectData = [
    {
      id: 1,
      name: "E-Commerce Website",
      description: "An online store with product listings, filters, and cart functionality using React and Tailwind CSS."
    },
    {
      id: 2,
      name: "Movie Search App",
      description: "A React app that uses the OMDb API to search and display movie details with a clean UI."
    },
    {
      id: 3,
      name: "Portfolio Website",
      description: "A responsive personal portfolio built with React, showcasing projects and skills."
    },
    {
      id: 4,
      name: "To-Do List",
      description: "A simple and interactive to-do list app that allows users to add, delete, and mark tasks."
    }
  ];

  return (
    <section id="projects" className="py-16 px-4 bg-white dark:bg-gray-950">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-white">My Projects</h2>
        <div className="grid gap-8 md:grid-cols-2">
          {projectData.map((project, index) => (
            <div
              key={project.id}
              className="p-6 border rounded-lg shadow-md bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-left"
            >
              <h3 className="text-xl font-semibold mb-2">
                {index + 1}. {project.name}
              </h3>
              <p className="text-gray-700 dark:text-gray-300">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Project
