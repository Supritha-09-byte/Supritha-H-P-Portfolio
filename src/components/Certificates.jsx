import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Award, ExternalLink, X, Calendar, Building2 } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

const Certificates = () => {
    const [selectedCert, setSelectedCert] = useState(null)

    return (
        <section id="certificates" className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Certifications</h2>
                    <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full mb-8"></div>
                    <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        Recognition and professional training I've completed to expand my expertise.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {portfolioData.certifications.map((cert, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 dark:border-slate-800 cursor-pointer group"
                            onClick={() => setSelectedCert(cert)}
                        >
                            <div className="flex flex-col sm:flex-row">
                                <div className="sm:w-1/3 bg-slate-100 dark:bg-slate-800 flex items-center justify-center p-8">
                                    <Award size={48} className="text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform" />
                                </div>
                                <div className="sm:w-2/3 p-6 flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                            {cert.title}
                                        </h3>
                                        <div className="space-y-2 mb-4">
                                            <div className="flex items-center text-slate-500 dark:text-slate-400 text-sm">
                                                <Building2 size={14} className="mr-2 shrink-0" />
                                                <span>{cert.organization}</span>
                                            </div>
                                            <div className="flex items-center text-slate-500 dark:text-slate-400 text-sm">
                                                <Calendar size={14} className="mr-2 shrink-0" />
                                                <span>{cert.period}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <button className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 text-sm font-bold">
                                        <span>View Details</span>
                                        <ExternalLink size={14} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Modal / Lightbox */}
            <AnimatePresence>
                {selectedCert && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
                        onClick={() => setSelectedCert(null)}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                className="absolute top-4 right-4 p-2 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors z-10"
                                onClick={() => setSelectedCert(null)}
                            >
                                <X size={20} />
                            </button>

                            <div className="p-8">
                                <div className="flex items-center space-x-4 mb-6">
                                    <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-2xl flex items-center justify-center">
                                        <Award size={32} />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight">
                                            {selectedCert.title}
                                        </h3>
                                        <p className="text-blue-600 dark:text-blue-400 font-semibold">{selectedCert.organization}</p>
                                    </div>
                                </div>

                                <div className="aspect-[4/3] bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-hidden mb-8 border border-slate-200 dark:border-slate-700">
                                    {selectedCert.image.toLowerCase().endsWith('.pdf') ? (
                                        <iframe
                                            src={selectedCert.image}
                                            className="w-full h-full border-none"
                                            title={selectedCert.title}
                                        ></iframe>
                                    ) : (
                                        <img
                                            src={selectedCert.image}
                                            alt={selectedCert.title}
                                            className="w-full h-full object-contain"
                                        />
                                    )}
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4">
                                    <a
                                        href={selectedCert.image}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-xl font-bold text-center hover:bg-blue-700 transition-colors"
                                    >
                                        Open Full View
                                    </a>
                                    <button
                                        onClick={() => setSelectedCert(null)}
                                        className="flex-1 px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-white rounded-xl font-bold text-center hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}

export default Certificates
