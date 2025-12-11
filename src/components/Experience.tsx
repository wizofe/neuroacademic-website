'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'

type ExperienceType = 'academic' | 'industry' | 'teaching'

interface ExperienceItem {
  title: string
  organization: string
  location: string
  period: string
  description: string[]
  type: ExperienceType
  skills?: string[]
}

const experiences: ExperienceItem[] = [
  {
    title: 'PhD Candidate',
    organization: 'King\'s College London',
    location: 'London, UK',
    period: '2021 - Present',
    type: 'academic',
    description: [
      'Researching deep learning methods for predicting Autism Spectrum Disorder phenotypes from neonatal brain connectivity',
      'Developing explainable AI techniques (SmoothGrad, Grad-CAM) for neuroimaging applications',
      'Part of the Computational Developmental Neuroscience (CoDe Neuro) Lab',
      'Collaborating with clinicians at the Centre for the Developing Brain',
    ],
    skills: ['Deep Learning', 'fMRI', 'Graph Neural Networks', 'Explainable AI'],
  },
  {
    title: 'Research Software Engineer',
    organization: 'King\'s College London',
    location: 'Glasgow/London, UK',
    period: '2023 - Present',
    type: 'academic',
    description: [
      'Building research software tools for neuroimaging analysis',
      'Developing reproducible ML pipelines for clinical research',
      'Supporting researchers with computational methods and HPC',
    ],
    skills: ['Python', 'HPC', 'Docker', 'Research Computing'],
  },
  {
    title: 'OS Software Engineer',
    organization: 'Kano Computing',
    location: 'London, UK',
    period: '2017 - 2020',
    type: 'industry',
    description: [
      'Developed software for educational computing products aimed at children',
      'Created APIs for hardware integration (Bluetooth wand, sensors)',
      'Contributed to Linux-based operating system development',
      'Built creative technology experiences bridging hardware and software',
    ],
    skills: ['Linux', 'Python', 'Bluetooth', 'Embedded Systems', 'IoT'],
  },
  {
    title: 'Engineering Editor',
    organization: 'Computer Vision News (RSIP Vision)',
    location: 'Remote',
    period: '2019 - Present',
    type: 'industry',
    description: [
      'Publishing monthly scientific paper reviews on computer vision and medical imaging',
      'Covering conferences like MICCAI, CVPR, and ICCV',
      'Bridging academic research and industry applications',
    ],
    skills: ['Technical Writing', 'Computer Vision', 'Medical Imaging'],
  },
  {
    title: 'Software Engineer',
    organization: 'Various Companies',
    location: 'London/Athens',
    period: '2010 - 2017',
    type: 'industry',
    description: [
      'Full-stack development across multiple domains',
      'Embedded systems and microcontroller programming',
      'Creative technology and interactive installations',
      'Open source contributions to Linux kernel and Rust projects',
    ],
    skills: ['C++', 'Rust', 'JavaScript', 'Embedded', 'Linux'],
  },
  {
    title: 'Coding Instructor',
    organization: 'Code First Girls & Community Programs',
    location: 'London, UK',
    period: '2018 - 2021',
    type: 'teaching',
    description: [
      'Teaching Python and web development to under-represented groups in tech',
      'Mentoring career changers entering the tech industry',
      'Developing curriculum for beginner programmers',
    ],
    skills: ['Python', 'Teaching', 'Mentorship', 'Curriculum Development'],
  },
]

const filterOptions: { label: string; value: ExperienceType | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Academic', value: 'academic' },
  { label: 'Industry', value: 'industry' },
  { label: 'Teaching', value: 'teaching' },
]

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [filter, setFilter] = useState<ExperienceType | 'all'>('all')

  const filteredExperiences = experiences.filter(
    (exp) => filter === 'all' || exp.type === filter
  )

  const getTypeColor = (type: ExperienceType) => {
    switch (type) {
      case 'academic':
        return 'bg-primary-500'
      case 'industry':
        return 'bg-neural-500'
      case 'teaching':
        return 'bg-green-500'
      default:
        return 'bg-slate-500'
    }
  }

  const getTypeBadge = (type: ExperienceType) => {
    switch (type) {
      case 'academic':
        return 'bg-primary-500/20 text-primary-400'
      case 'industry':
        return 'bg-neural-500/20 text-neural-400'
      case 'teaching':
        return 'bg-green-500/20 text-green-400'
      default:
        return 'bg-slate-500/20 text-slate-400'
    }
  }

  return (
    <section id="experience" className="py-24" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Professional <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A journey spanning academia, industry, and education
          </p>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filterOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setFilter(option.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === option.value
                  ? 'bg-primary-500 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
              }`}
            >
              {option.label}
            </button>
          ))}
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 via-neural-500 to-slate-700 transform md:-translate-x-1/2" />

          <div className="space-y-8">
            {filteredExperiences.map((exp, index) => (
              <motion.div
                key={`${exp.title}-${exp.organization}`}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full border-4 border-slate-900 transform -translate-x-1/2 z-10">
                  <div className={`w-full h-full rounded-full ${getTypeColor(exp.type)}`} />
                </div>

                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} pl-8 md:pl-0`}>
                  <div className="card-glass p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <span className={`inline-block px-2 py-1 rounded-md text-xs font-medium mb-2 ${getTypeBadge(exp.type)}`}>
                          {exp.type.charAt(0).toUpperCase() + exp.type.slice(1)}
                        </span>
                        <h3 className="text-xl font-semibold text-white">{exp.title}</h3>
                        <p className="text-primary-400 font-medium">{exp.organization}</p>
                        <p className="text-slate-500 text-sm">{exp.location}</p>
                      </div>
                      <span className="text-slate-400 text-sm font-medium whitespace-nowrap">
                        {exp.period}
                      </span>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-slate-300 text-sm">
                          <svg className="w-4 h-4 text-primary-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>

                    {exp.skills && (
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-1 rounded-md bg-slate-800/50 text-slate-400 text-xs"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="https://linkedin.com/in/wizofe"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            View full profile on LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  )
}
