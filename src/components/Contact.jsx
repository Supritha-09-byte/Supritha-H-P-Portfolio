import { motion } from 'framer-motion'
import { Mail, Phone, Linkedin, Github, Send, ExternalLink } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Get In Touch</h2>
                    <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full mb-8"></div>
                    <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-8"
                    >
                        <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Contact Information</h3>

                            <div className="space-y-6">
                                <a
                                    href={`mailto:${portfolioData.email}`}
                                    className="flex items-center p-4 bg-white dark:bg-slate-900 rounded-2xl hover:shadow-md hover:border-blue-500 transition-all border border-slate-100 dark:border-slate-700 group"
                                >
                                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-xl flex items-center justify-center mr-4 shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Email Me</p>
                                        <p className="text-slate-900 dark:text-white font-bold break-all">{portfolioData.email}</p>
                                    </div>
                                </a>

                                <div className="flex items-center p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-700">
                                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-xl flex items-center justify-center mr-4 shrink-0">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Call Me</p>
                                        <p className="text-slate-900 dark:text-white font-bold">{portfolioData.phone}</p>
                                    </div>
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <a
                                        href={portfolioData.links.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 flex items-center justify-center p-4 bg-slate-100 dark:bg-slate-700 hover:bg-blue-600 hover:text-white rounded-2xl transition-all font-bold"
                                    >
                                        <Linkedin size={20} className="mr-2" />
                                        <span>LinkedIn</span>
                                    </a>
                                    <a
                                        href={portfolioData.links.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 flex items-center justify-center p-4 bg-slate-100 dark:bg-slate-700 hover:bg-slate-900 hover:text-white rounded-2xl transition-all font-bold"
                                    >
                                        <Github size={20} className="mr-2" />
                                        <span>GitHub</span>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 bg-blue-600 rounded-3xl text-white shadow-xl">
                            <h4 className="text-xl font-bold mb-4">Let's build something together!</h4>
                            <p className="text-blue-100 mb-6"> Currently open to roles and collaborations in Software Development and AI.</p>
                            <a
                                href={portfolioData.links.resume}
                                target="_blank"
                                className="inline-flex items-center space-x-2 px-6 py-2 bg-white text-blue-600 rounded-full font-bold hover:bg-blue-50 transition-colors"
                            >
                                <span>Download Resume</span>
                                <ExternalLink size={16} />
                            </a>
                        </div>
                    </motion.div>

                    {/* Simple Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <form className="bg-slate-50 dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-6">
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Send Message</h3>
                            <p className="text-slate-500 dark:text-slate-400 mb-8 font-medium">Have a specific inquiry? Fill out the form below.</p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
                                    <input
                                        type="email"
                                        className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Subject</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
                                    placeholder="Project Inquiry"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Message</label>
                                <textarea
                                    rows="4"
                                    className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white resize-none"
                                    placeholder="Your message here..."
                                ></textarea>
                            </div>

                            <button
                                type="button"
                                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                            >
                                <span>Send Message</span>
                                <Send size={18} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default Contact
