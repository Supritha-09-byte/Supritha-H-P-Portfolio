import { motion } from 'framer-motion'
import { GraduationCap, MapPin, Calendar, Award } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

const About = () => {
    return (
        <section id="about" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">About Me</h2>
                    <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full mb-8"></div>
                    <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
                        {portfolioData.about}
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {portfolioData.education.map((edu, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="bg-slate-50 dark:bg-slate-800 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 dark:border-slate-700 relative overflow-hidden group"
                        >
                            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/5 -mr-8 -mt-8 rounded-full transition-transform group-hover:scale-150"></div>

                            <div className="w-12 h-12 bg-blue-600/10 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center mb-6">
                                <GraduationCap size={24} />
                            </div>

                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{edu.degree}</h3>
                            <p className="text-blue-600 dark:text-blue-400 font-semibold mb-4">{edu.institution}</p>

                            <div className="space-y-3">
                                <div className="flex items-center text-slate-500 dark:text-slate-400 text-sm">
                                    <Calendar size={16} className="mr-2" />
                                    <span>{edu.period}</span>
                                </div>
                                <div className="flex items-center text-slate-500 dark:text-slate-400 text-sm">
                                    <MapPin size={16} className="mr-2" />
                                    <span>{edu.location}</span>
                                </div>
                                <div className="flex items-center text-slate-500 dark:text-slate-400 text-sm">
                                    <Award size={16} className="mr-2" />
                                    <span>Score: {edu.score}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Experience / Current Role card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-12 bg-gradient-to-r from-blue-600 to-indigo-700 p-8 md:p-12 rounded-3xl text-white shadow-xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 -mr-20 -mt-20 rounded-full blur-3xl"></div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="text-center md:text-left">
                            <span className="inline-block px-4 py-1 bg-white/20 rounded-full text-sm font-semibold mb-4 backdrop-blur-sm">Current Focus</span>
                            <h3 className="text-3xl font-bold mb-4">{portfolioData.experience[0].title} at {portfolioData.experience[0].organization}</h3>
                            <p className="text-blue-50/80 max-w-2xl text-lg leading-relaxed">
                                {portfolioData.experience[0].description}
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default About
