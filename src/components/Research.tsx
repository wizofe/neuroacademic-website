'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import SmoothGradVisualization from './SmoothGradVisualization'

const researchAreas = [
  {
    title: 'Autism Subtyping with Deep Learning',
    description: 'Using graph neural networks and attention mechanisms to identify distinct autism phenotypes from neonatal brain connectivity patterns captured through fMRI.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    tags: ['GNN', 'fMRI', 'Phenotyping', 'Neonatal'],
    color: 'from-primary-500 to-primary-600',
  },
  {
    title: 'Explainable AI for Neuroimaging',
    description: 'Applying SmoothGrad, Grad-CAM, and integrated gradients to make deep learning predictions interpretable for clinicians and researchers.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    tags: ['SmoothGrad', 'XAI', 'Attribution', 'Interpretability'],
    color: 'from-neural-500 to-neural-600',
  },
  {
    title: 'Brain Connectivity Analysis',
    description: 'Investigating functional and structural connectivity patterns that differentiate autism from neurotypical development, using graph theory metrics.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    tags: ['Graph Theory', 'Connectomics', 'DTI', 'rs-fMRI'],
    color: 'from-violet-500 to-violet-600',
  },
  {
    title: '3D MR Angiography Reconstruction',
    description: 'Developed 3D variational neural networks for improved reconstruction of coronary MR angiography, enabling faster cardiac imaging with reduced artifacts.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    tags: ['3D-VNN', 'CMRA', 'Reconstruction', 'Cardiac'],
    color: 'from-rose-500 to-rose-600',
  },
]

export default function Research() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="research" className="py-24 bg-slate-900/50" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Research <span className="text-gradient">Focus</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Leveraging deep learning and explainable AI to advance our understanding of
            neurodevelopmental disorders
          </p>
        </motion.div>

        {/* Research Areas Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {researchAreas.map((area, index) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card-glass p-6 group hover:border-slate-600 transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${area.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {area.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{area.title}</h3>
              <p className="text-slate-400 mb-4 leading-relaxed">{area.description}</p>
              <div className="flex flex-wrap gap-2">
                {area.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 rounded-md bg-slate-800/50 text-slate-400 text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* SmoothGrad Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="card-glass p-8"
        >
          <div className="flex flex-col lg:flex-row gap-8 items-center">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neural-500/20 text-neural-400 text-sm mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-neural-400" />
                Featured Research
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Autism Subtyping with SmoothGrad
              </h3>
              <p className="text-slate-300 mb-4 leading-relaxed">
                Using SmoothGrad attribution methods to identify which brain regions and connectivity
                patterns are most important for predicting autism phenotypes. This work aims to make
                deep learning predictions interpretable and clinically meaningful.
              </p>
              <ul className="space-y-3 text-slate-400">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Identifies key functional connections differentiating ASD phenotypes</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Validates findings against known autism-related brain regions</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Enables stratification of heterogeneous ASD population</span>
                </li>
              </ul>
            </div>
            <div className="lg:w-1/2 h-[350px]">
              <SmoothGradVisualization />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
