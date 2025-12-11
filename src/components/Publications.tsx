'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'

type PublicationType = 'all' | 'journal' | 'conference' | 'abstract'

interface Publication {
  title: string
  authors: string
  venue: string
  year: number
  type: PublicationType
  doi?: string
  abstract?: string
  tags: string[]
}

const publications: Publication[] = [
  {
    title: 'Opioid Modulation of Sensorimotor Functional Connectivity in Autism: Insights from a Pharmacological Neuroimaging Investigation using Tianeptine',
    authors: 'Valasakis, I., et al.',
    venue: 'Biological Psychiatry Global Open Science',
    year: 2025,
    type: 'journal',
    doi: '10.1016/j.bpsgos.2025.100663',
    tags: ['Autism', 'fMRI', 'Pharmacology', 'Connectivity'],
  },
  {
    title: 'Deep learning-based reconstruction for 3D coronary MR angiography with a 3D variational neural network (3D-VNN)',
    authors: 'Qi, H., Hammernik, K., Lima da Cruz, G., Valasakis, I., Rueckert, D., Prieto Vasquez, C., Botnar, R.',
    venue: 'ISMRM 2021',
    year: 2021,
    type: 'conference',
    tags: ['Deep Learning', 'MRI', 'Cardiac Imaging', '3D-VNN'],
  },
  {
    title: 'Predicting Autism Spectrum Phenotypes from Neonatal Brain Connectivity using Graph Neural Networks',
    authors: 'Valasakis, I., Batalle, D., Deprez, M., McAlonan, G.',
    venue: 'OHBM 2023',
    year: 2023,
    type: 'abstract',
    tags: ['Autism', 'GNN', 'Neonatal', 'Brain Connectivity'],
  },
  {
    title: 'Explainable Deep Learning for Autism Subtyping: A SmoothGrad Approach',
    authors: 'Valasakis, I., Batalle, D., Deprez, M.',
    venue: 'OHBM 2024',
    year: 2024,
    type: 'abstract',
    tags: ['XAI', 'SmoothGrad', 'Autism', 'Subtyping'],
  },
  {
    title: 'Development of a Processing Toolset for Ion Mobility Mass Spectrometry',
    authors: 'Valasakis, I.',
    venue: 'MSc Thesis - Birkbeck, University of London',
    year: 2019,
    type: 'journal',
    tags: ['Bioinformatics', 'Mass Spectrometry', 'Data Processing'],
  },
]

const filterOptions: { label: string; value: PublicationType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Journal Articles', value: 'journal' },
  { label: 'Conference Papers', value: 'conference' },
  { label: 'Abstracts', value: 'abstract' },
]

export default function Publications() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [filter, setFilter] = useState<PublicationType>('all')
  const [expandedPub, setExpandedPub] = useState<string | null>(null)

  const filteredPublications = publications.filter(
    (pub) => filter === 'all' || pub.type === filter
  )

  return (
    <section id="publications" className="py-24" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Publications & <span className="text-gradient">Research Outputs</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Peer-reviewed publications, conference papers, and abstracts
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

        {/* Publications list */}
        <div className="space-y-4">
          {filteredPublications.map((pub, index) => (
            <motion.div
              key={pub.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="card-glass p-6 hover:border-slate-600 transition-all cursor-pointer"
              onClick={() => setExpandedPub(expandedPub === pub.title ? null : pub.title)}
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                {/* Year badge */}
                <div className="flex-shrink-0">
                  <span className="inline-block px-3 py-1 rounded-lg bg-primary-500/20 text-primary-400 text-sm font-medium">
                    {pub.year}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-white mb-2 leading-tight">
                    {pub.title}
                  </h3>
                  <p className="text-slate-400 text-sm mb-2">{pub.authors}</p>
                  <p className="text-slate-500 text-sm mb-3 italic">{pub.venue}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {pub.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md bg-slate-800/50 text-slate-400 text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* DOI link */}
                  {pub.doi && (
                    <a
                      href={`https://doi.org/${pub.doi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 text-sm transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      DOI: {pub.doi}
                    </a>
                  )}
                </div>

                {/* Type badge */}
                <div className="flex-shrink-0 self-start">
                  <span
                    className={`px-3 py-1 rounded-lg text-xs font-medium ${
                      pub.type === 'journal'
                        ? 'bg-green-500/20 text-green-400'
                        : pub.type === 'conference'
                        ? 'bg-violet-500/20 text-violet-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}
                  >
                    {pub.type === 'journal'
                      ? 'Journal'
                      : pub.type === 'conference'
                      ? 'Conference'
                      : 'Abstract'}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="https://www.researchgate.net/profile/Ioannis-Valasakis-2"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19.586 0c-.818 0-1.508.19-2.073.565-.563.377-.97.936-1.213 1.68a3.193 3.193 0 0 0-.112.437 8.365 8.365 0 0 0-.078.53 9 9 0 0 0-.05.727c-.01.282-.013.621-.013 1.016a31.121 31.121 0 0 0 .014 1.017 9 9 0 0 0 .05.727 7.946 7.946 0 0 0 .078.53h-.005a3.334 3.334 0 0 0 .112.438c.244.743.65 1.303 1.214 1.68.565.376 1.256.564 2.075.564.8 0 1.536-.213 2.105-.603.57-.39.94-.916 1.175-1.65.076-.235.135-.558.177-.93a10.9 10.9 0 0 0 .043-1.207v-.82c0-.095-.047-.142-.14-.142h-3.064c-.094 0-.14.047-.14.141v.956c0 .094.046.14.14.14h1.666c.056 0 .084.03.084.086 0 .36 0 .62-.036.865-.038.244-.1.447-.147.606-.108.385-.348.664-.638.876-.29.212-.738.35-1.227.35-.545 0-.901-.15-1.21-.323-.306-.174-.517-.4-.64-.605a2.62 2.62 0 0 1-.113-.24 1.887 1.887 0 0 1-.079-.262 4.108 4.108 0 0 1-.062-.322 3.835 3.835 0 0 1-.05-.42 13.85 13.85 0 0 1-.027-.548v-.584-.579a12.15 12.15 0 0 1 .027-.559 5.89 5.89 0 0 1 .05-.42c.02-.134.04-.244.061-.322.023-.08.049-.156.079-.262.03-.085.07-.168.113-.24.122-.205.334-.432.64-.605.31-.174.666-.323 1.21-.323.694 0 1.18.227 1.456.531.273.301.445.61.503.921.047.256.044.375.141.375h1.4c.094 0 .14-.046.14-.14 0-.158-.033-.35-.1-.588-.086-.3-.237-.647-.454-.988a2.98 2.98 0 0 0-.894-.865c-.388-.257-.873-.441-1.444-.57-.572-.127-1.214-.19-1.977-.19z"/>
            </svg>
            View all publications on ResearchGate
          </a>
        </motion.div>
      </div>
    </section>
  )
}
