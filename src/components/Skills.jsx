import { motion } from 'framer-motion'
import { Code2, Database, Layout, Terminal, Star } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

const Skills = () => {
    const iconMap = {
        languages: <Terminal className="w-6 h-6" />,
        web: <Layout className="w-6 h-6" />,
        databases: <Database className="w-6 h-6" />,
        tools: <Code2 className="w-6 h-6" />,
        concepts: <Star className="w-6 h-6" />
    }

    const colorMap = {
        languages: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
        web: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
        databases: "bg-green-500/10 text-green-600 dark:text-green-400",
        tools: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
        concepts: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400"
    }

    return (
        <section id="skills" className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Technical Skills</h2>
                    <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full mb-8"></div>
                    <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        A comprehensive set of tools and technologies I've mastered and used in various projects.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {Object.entries(portfolioData.skills).map(([category, items], index) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-center space-x-4 mb-6">
                                <div className={`p-3 rounded-xl ${colorMap[category]}`}>
                                    {iconMap[category]}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white capitalize">
                                    {category}
                                </h3>
                            </div>

                            <div className="flex flex-wrap gap-2 text-wrap">
                                {items.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-4 py-1.5 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-sm font-medium border border-slate-100 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 transition-colors"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Skills
