'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/wizofe',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/wizofe',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    name: 'ResearchGate',
    href: 'https://www.researchgate.net/profile/Ioannis-Valasakis-2',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.586 0c-.818 0-1.508.19-2.073.565-.563.377-.97.936-1.213 1.68a3.193 3.193 0 0 0-.112.437 8.365 8.365 0 0 0-.078.53 9 9 0 0 0-.05.727c-.01.282-.013.621-.013 1.016a31.121 31.121 0 0 0 .014 1.017 9 9 0 0 0 .05.727 7.946 7.946 0 0 0 .078.53h-.005a3.334 3.334 0 0 0 .112.438c.244.743.65 1.303 1.214 1.68.565.376 1.256.564 2.075.564.8 0 1.536-.213 2.105-.603.57-.39.94-.916 1.175-1.65.076-.235.135-.558.177-.93a10.9 10.9 0 0 0 .043-1.207v-.82c0-.095-.047-.142-.14-.142h-3.064c-.094 0-.14.047-.14.141v.956c0 .094.046.14.14.14h1.666c.056 0 .084.03.084.086 0 .36 0 .62-.036.865-.038.244-.1.447-.147.606-.108.385-.348.664-.638.876-.29.212-.738.35-1.227.35-.545 0-.901-.15-1.21-.323-.306-.174-.517-.4-.64-.605a2.62 2.62 0 0 1-.113-.24 1.887 1.887 0 0 1-.079-.262 4.108 4.108 0 0 1-.062-.322 3.835 3.835 0 0 1-.05-.42 13.85 13.85 0 0 1-.027-.548v-.584-.579a12.15 12.15 0 0 1 .027-.559 5.89 5.89 0 0 1 .05-.42c.02-.134.04-.244.061-.322.023-.08.049-.156.079-.262.03-.085.07-.168.113-.24.122-.205.334-.432.64-.605.31-.174.666-.323 1.21-.323.694 0 1.18.227 1.456.531.273.301.445.61.503.921.047.256.044.375.141.375h1.4c.094 0 .14-.046.14-.14 0-.158-.033-.35-.1-.588-.086-.3-.237-.647-.454-.988a2.98 2.98 0 0 0-.894-.865c-.388-.257-.873-.441-1.444-.57-.572-.127-1.214-.19-1.977-.19zM7.305 11.56c-.93 0-1.653.202-2.169.606-.515.404-.773.967-.773 1.683 0 .538.154.975.46 1.306.308.331.745.583 1.31.755.566.173 1.24.3 2.02.38l.57.059c.293.032.52.072.684.118.163.047.29.11.376.19.088.08.132.19.132.332 0 .165-.074.296-.222.39-.148.097-.347.173-.596.23-.248.057-.534.086-.859.086-.437 0-.787-.057-1.053-.172a1.047 1.047 0 0 1-.554-.466 1.393 1.393 0 0 1-.148-.454c-.023-.173-.09-.26-.2-.26H5.18c-.093 0-.14.047-.14.142 0 .358.076.707.229 1.048.152.34.393.644.722.914.33.27.753.483 1.273.64.52.158 1.132.236 1.836.236.93 0 1.658-.192 2.18-.578.524-.385.786-.934.786-1.645 0-.538-.16-.965-.479-1.28-.318-.316-.77-.554-1.352-.716-.583-.16-1.272-.277-2.069-.347l-.354-.036a6.478 6.478 0 0 1-.662-.102 1.634 1.634 0 0 1-.458-.157.642.642 0 0 1-.255-.223.606.606 0 0 1-.084-.332c0-.165.068-.296.204-.39.136-.097.32-.17.553-.222.232-.053.495-.08.787-.08.387 0 .717.046.988.14.27.092.473.22.608.38.135.162.217.35.245.565.024.179.091.268.2.268h1.173c.093 0 .14-.046.14-.14 0-.311-.072-.623-.217-.938a2.12 2.12 0 0 0-.64-.786c-.286-.229-.647-.41-1.084-.544-.437-.135-.948-.202-1.532-.202z"/>
      </svg>
    ),
  },
  {
    name: 'Twitter',
    href: 'https://twitter.com/wizofe',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    name: 'Email',
    href: 'mailto:ioannis.valasakis@kcl.ac.uk',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-neural-500 flex items-center justify-center font-bold text-white">
                IV
              </div>
              <span className="font-semibold text-white">Ioannis Valasakis</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Research Software Engineer & PhD candidate specializing in deep learning
              for neuroscience, explainable AI, and autism spectrum disorder research.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { name: 'About', href: '#about' },
                { name: 'Research', href: '#research' },
                { name: 'Publications', href: '#publications' },
                { name: 'Projects', href: '#projects' },
                { name: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-primary-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <div className="flex gap-4 mb-4">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
            <p className="text-slate-400 text-sm">
              <strong className="text-slate-300">Location:</strong> Glasgow, Scotland
            </p>
            <p className="text-slate-400 text-sm">
              <strong className="text-slate-300">Affiliation:</strong> King&apos;s College London
            </p>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Ioannis Valasakis. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs">
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
