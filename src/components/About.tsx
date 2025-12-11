'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const stats = [
  { value: '8+', label: 'Years Industry Experience' },
  { value: '4', label: 'Years PhD Research' },
  { value: '10+', label: 'Publications & Abstracts' },
  { value: '200+', label: 'GitHub Contributions' },
]

const skills = [
  { category: 'Languages', items: ['Python', 'Julia', 'Rust', 'C++', 'R'] },
  { category: 'ML/DL', items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Graph Neural Networks'] },
  { category: 'Neuroimaging', items: ['fMRI', 'MRI', 'Brain Connectivity', 'BIDS'] },
  { category: 'Tools', items: ['Linux', 'Git', 'Docker', 'HPC Clusters'] },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Bridging the gap between software engineering and neuroscience research
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card-glass p-8"
          >
            <h3 className="text-xl font-semibold text-white mb-4">Biography</h3>
            <div className="space-y-4 text-slate-300 leading-relaxed">
              <p>
                I&apos;m a Research Software Engineer and PhD candidate at{' '}
                <span className="text-primary-400">King&apos;s College London</span>, working at the
                intersection of deep learning and developmental neuroscience. My research focuses on
                using machine learning to understand autism spectrum disorder (ASD) through the
                analysis of neonatal brain connectivity patterns.
              </p>
              <p>
                Before returning to academia, I spent over 8 years in industry, working on everything
                from embedded systems and Linux kernel development to creative technology at{' '}
                <span className="text-neural-400">Kano Computing</span>. This diverse background gives
                me a unique perspective on translating research into practical tools.
              </p>
              <p>
                I&apos;m passionate about <span className="text-violet-400">explainable AI</span> and
                making deep learning models interpretable for clinical applications. My work with
                SmoothGrad and other attribution methods aims to reveal which brain regions and
                connectivity patterns are most predictive of autism phenotypes.
              </p>
              <p>
                I&apos;m also committed to education and have taught coding to under-represented groups,
                believing that diversity in tech leads to better solutions for everyone.
              </p>
            </div>
          </motion.div>

          {/* Stats & Skills */}
          <div className="space-y-8">
            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="card-glass p-6 text-center"
                >
                  <div className="text-3xl font-bold text-gradient mb-2">{stat.value}</div>
                  <div className="text-sm text-slate-400">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="card-glass p-8"
            >
              <h3 className="text-xl font-semibold text-white mb-6">Technical Skills</h3>
              <div className="space-y-6">
                {skills.map((skillGroup) => (
                  <div key={skillGroup.category}>
                    <h4 className="text-sm font-medium text-primary-400 mb-3">
                      {skillGroup.category}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-sm border border-slate-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Education highlights */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="card-glass p-6"
            >
              <h3 className="text-lg font-semibold text-white mb-4">Education</h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-2 h-2 mt-2 rounded-full bg-primary-500" />
                  <div>
                    <div className="font-medium text-white">PhD, Neuroscience & Deep Learning</div>
                    <div className="text-sm text-slate-400">King&apos;s College London | 2021 - 2025</div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-2 h-2 mt-2 rounded-full bg-neural-500" />
                  <div>
                    <div className="font-medium text-white">MRes, Healthcare Technologies</div>
                    <div className="text-sm text-slate-400">King&apos;s College London | 2019 - 2020</div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-2 h-2 mt-2 rounded-full bg-violet-500" />
                  <div>
                    <div className="font-medium text-white">MSc, Bioinformatics & Systems Biology</div>
                    <div className="text-sm text-slate-400">Birkbeck/UCL | 2017 - 2019</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
