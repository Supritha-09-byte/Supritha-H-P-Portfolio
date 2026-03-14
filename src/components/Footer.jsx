import { portfolioData } from '../data/portfolio'

const Footer = () => {
    return (
        <footer className="py-12 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="mb-6">
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                        {portfolioData.name}
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-2">{portfolioData.role}</p>
                </div>

                <div className="flex justify-center space-x-6 mb-8 text-slate-400">
                    <a href={portfolioData.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400">GitHub</a>
                    <a href={portfolioData.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400">LinkedIn</a>
                    <a href={`mailto:${portfolioData.email}`} className="hover:text-blue-600 dark:hover:text-blue-400">Email</a>
                </div>

                <p className="text-slate-400 dark:text-slate-600 text-sm">
                    &copy; {new Date().getFullYear()} {portfolioData.name}. All rights reserved.
                </p>
            </div>
        </footer>
    )
}

export default Footer
