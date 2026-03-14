import { useState, useEffect } from 'react'
import { Link } from 'react-scroll'
import { Menu, X, Moon, Sun, FileText, Download } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

const Navbar = ({ darkMode, toggleDarkMode }) => {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinks = [
        { name: 'Home', to: 'home' },
        { name: 'About', to: 'about' },
        { name: 'Skills', to: 'skills' },
        { name: 'Projects', to: 'projects' },
        { name: 'Certificates', to: 'certificates' },
        { name: 'Contact', to: 'contact' },
    ]

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <div className="flex-shrink-0">
                        <Link to="home" smooth={true} duration={500} className="text-2xl font-bold cursor-pointer bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                            {portfolioData.name}
                        </Link>
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.to}
                                smooth={true}
                                duration={500}
                                spy={true}
                                activeClass="text-blue-600 dark:text-blue-400 font-semibold"
                                className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}

                        <div className="flex items-center space-x-4 border-l border-slate-300 dark:border-slate-700 pl-8">
                            <a
                                href={portfolioData.links.resume}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center space-x-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full text-sm font-medium transition-all shadow-md hover:shadow-lg"
                            >
                                <FileText size={16} />
                                <span>Resume</span>
                            </a>

                            <button
                                onClick={toggleDarkMode}
                                className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                                aria-label="Toggle dark mode"
                            >
                                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                            </button>
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center space-x-4">
                        <button
                            onClick={toggleDarkMode}
                            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                        >
                            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 inline-flex items-center justify-center rounded-md text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 focus:outline-none"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Nav */}
            <div className={`md:hidden absolute w-full transition-all duration-300 ease-in-out ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'} overflow-hidden bg-white dark:bg-slate-900 shadow-xl`}>
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-slate-100 dark:border-slate-800">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.to}
                            smooth={true}
                            duration={500}
                            onClick={() => setIsOpen(false)}
                            className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <div className="flex flex-col space-y-2 p-3 border-t border-slate-100 dark:border-slate-800">
                        <a
                            href={portfolioData.links.resume}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center space-x-2 px-4 py-3 bg-blue-600 text-white rounded-lg font-medium"
                        >
                            <FileText size={18} />
                            <span>View Resume</span>
                        </a>
                        <a
                            href={portfolioData.links.resume}
                            download
                            className="flex items-center justify-center space-x-2 px-4 py-3 border border-blue-600 text-blue-600 dark:text-blue-400 rounded-lg font-medium"
                        >
                            <Download size={18} />
                            <span>Download Resume</span>
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
