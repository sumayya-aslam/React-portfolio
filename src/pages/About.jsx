import React from 'react'

function About() {
  return (
    <section id="about" className="py-16 px-4 bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">About Me</h2>
        <p className="text-lg text-gray-700 dark:text-gray-300">
          I'm Sumayya, a frontend developer with a strong passion for creating intuitive and dynamic user experiences on the web. With a solid understanding of HTML, CSS, JavaScript, and React, I build responsive and accessible interfaces that prioritize user interaction and performance.
        </p>
        <p className="text-lg mt-4 text-gray-700 dark:text-gray-300">
          My goal is to grow as a developer by taking on challenging projects, collaborating with talented teams, and continuously learning new technologies that enhance my craft. Whether working on personal projects or contributing to larger teams, I bring creativity, commitment, and attention to detail in every line of code.
        </p>
          <div className="mt-10">
          <h3 className="text-2xl font-semibold mb-4">Education</h3>
          <ul className="text-left text-gray-700 dark:text-gray-300 list-disc list-inside">
            <li><strong>Full Stuck Development</strong> - Entri elevate, 2025</li>
            <li><strong>Bachelor of Commerce</strong> - MG University, 2020</li>
            <li><strong>Higher Secondary Education</strong> - MPM School, 2017</li>
            <li><strong>Secondary School Leaving Certificate (SSLC)</strong> - Cardinal School, 2015</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default About
