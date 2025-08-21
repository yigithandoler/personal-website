import { RetroCard } from "../ui/RetroCard"
import { useState, useEffect } from 'react'
import { fetchProjects as fetchProjectsService } from '../../services/projectsServices';
import { Press_Start_2P } from 'next/font/google'
import { useCoderContext } from '@/context/CoderContext';
import { Project } from '../../types';
import { useProjectsContext } from '@/context/ProjectsContext';
import Button from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';
import { useProjectsStore } from '@/store/useProjectsStore';
import { motion } from "framer-motion";

const pressStart2P = Press_Start_2P({
    weight: '400',
    subsets: ['latin'],
})

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const itemVariants = {
    hidden: {
        opacity: 0,
        y: 20
    },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5
        }
    }
};

interface ProjectsSectionProps {
    onGoToExperiences: () => void;
    onGoToAbout: () => void;
    onGoToFeedback: () => void;
    discardAnimation: boolean;
}



export const ProjectsSection = ({ onGoToExperiences, onGoToAbout, onGoToFeedback, discardAnimation }: ProjectsSectionProps) => {
    const [isBuzzing, setIsBuzzing] = useState(false);
    const { projectsState, setProjectsState } = useProjectsContext();
    const [nonCoderData, setNonCoderData] = useState<Project[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { isCoder } = useCoderContext();
    const { isFeedbackVisited } = useProjectsStore();

    const fetchProjects = async () => {
        if (projectsState.endpointPath === '/feedback') {
            setProjectsState({
                ...projectsState,
                showFeedbackMessage: true,
            });
            return;
        }

        if (projectsState.method === 'GET' &&
            projectsState.endpointPath !== '/projects' &&
            projectsState.endpointPath !== '/experiences') {
            setProjectsState({
                ...projectsState,
                isLoading: false,
                error: 'Invalid endpoint.',
                data: [],
                showExperiencesMessage: false,
            });
            return;
        }



        setProjectsState({
            ...projectsState,
            isLoading: true,
            error: null,
            showExperiencesMessage: false,
            showFeedbackMessage: false,
        });

        try {
            const fetchedData = await fetchProjectsService(projectsState.method, projectsState.endpointPath);
            const sortedData = [...fetchedData].sort((a, b) => {
                const dateA = new Date(a.endDate === 'Present' ? Date.now() : a.endDate);
                const dateB = new Date(b.endDate === 'Present' ? Date.now() : b.endDate);
                return dateB.getTime() - dateA.getTime();
            });
            if (projectsState.endpointPath === '/projects') {
                useProjectsStore.getState().setIsFeedbackVisited(true);
            }
            setProjectsState({
                ...projectsState,
                data: sortedData,
                showExperiencesMessage: projectsState.endpointPath === '/experiences',
                showFeedbackMessage: false,
                projectsCalled: projectsState.endpointPath === '/projects',
                isLoading: false,
                error: null,
            });
        } catch (err) {
            setProjectsState({
                method: projectsState.method,
                endpointPath: projectsState.endpointPath,
                data: [],
                isLoading: false,
                error: err instanceof Error ? err.message : 'An error occurred',
                isDropdownOpen: projectsState.isDropdownOpen,
                showExperiencesMessage: false,
                showFeedbackMessage: false,
                projectsCalled: projectsState.projectsCalled
            });
        }
    };

    const handleExperiencesClick = () => {
        setIsBuzzing(true);
        setTimeout(() => {
            setIsBuzzing(false);
            onGoToExperiences();
        }, 800);
    };

    const handleFeedbackClick = () => {
        setIsBuzzing(true);
        setTimeout(() => {
            setIsBuzzing(false);
            onGoToFeedback();
        }, 800);
    };

    const handleAboutClick = () => {
        setIsBuzzing(true);
        setTimeout(() => {
            setIsBuzzing(false);
            onGoToAbout();
        }, 800);
    };

    const handleNavigation = (direction: 'back' | 'forward') => {
        if (direction === 'back') {
            handleExperiencesClick();
        } else if (direction === 'forward' && isFeedbackVisited) {
            handleFeedbackClick();
        }
    };

    const handleTabChange = (tab: string) => {
        if (tab === 'experiences') {
            handleExperiencesClick();
        }
        if (tab === 'about') {
            handleAboutClick();
        }
        if (tab === 'feedback') {
            handleFeedbackClick();
        }
    };


    useEffect(() => {
        const fetchInitialProjects = async () => {
            try {
                const fetchedData = await fetchProjectsService('GET', '/projects');
                const sortedData = [...fetchedData].sort((a, b) => {
                    const dateA = new Date(a.endDate === 'Present' ? Date.now() : a.endDate);
                    const dateB = new Date(b.endDate === 'Present' ? Date.now() : b.endDate);
                    return dateB.getTime() - dateA.getTime();
                });
                setNonCoderData(sortedData as Project[]);
                setIsLoading(false);
            } catch (err) {
                setProjectsState({
                    ...projectsState,
                    data: [],
                    isLoading: false,
                    error: err instanceof Error ? err.message : 'An error occurred',
                });
            }
        };
        fetchInitialProjects();
    }, []);

    const handleMethodChange = (newMethod: 'GET' | 'POST') => {
        setProjectsState({
            ...projectsState,
            method: newMethod,
            isDropdownOpen: false,
            data: [],
        });
    };

    const handleEndpointChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setProjectsState({
            ...projectsState,
            endpointPath: e.target.value,
        });
    };

    return (
        <section
            className="space-y-4"
            aria-label="Projects Section"
        >
            <RetroCard
                currentPage='projects'
                onNavigate={handleNavigation}
                onTabChange={handleTabChange}
                canGoBack={true}
                canGoForward={isFeedbackVisited}
                animate={discardAnimation ? 'slideOutUp' : 'slideInDown'}
                className={`${isBuzzing ? 'screen-buzz' : ''} overflow-hidden`}
                aria-live="polite"
            >
                <div className="p-4 h-full">
                    {!isCoder && projectsState.isLoading ? (
                        <div
                            className="flex items-center justify-center h-32"
                            role="status"
                            aria-label="Loading projects"
                        >
                            <p className='text-arcade-purple'>
                                Loading projects
                                <span className="animate-bounce inline-block" style={{ animationDelay: '0ms' }}>.</span>
                                <span className="animate-bounce inline-block" style={{ animationDelay: '200ms' }}>.</span>
                                <span className="animate-bounce inline-block" style={{ animationDelay: '400ms' }}>.</span>
                            </p>
                        </div>
                    ) : (
                        <>
                            {isCoder ? (
                                <div className="h-full">
                                    {projectsState.projectsCalled ? (
                                        <h1 className="text-arcade-purple animate-bounce"> Finally, try navigating to  <span className="text-red-500">&quot;/feedback&quot;</span> page.</h1>
                                    ) : (
                                        <h1 className="text-arcade-purple"> Try calling the endpoint /projects</h1>
                                    )}
                                    <div className="flex items-center space-x-4 mb-4">

                                        <div className="relative">

                                            <button
                                                type="button"
                                                onClick={() => setProjectsState({
                                                    ...projectsState,
                                                    isDropdownOpen: !projectsState.isDropdownOpen,
                                                })}
                                                aria-haspopup="listbox"
                                                aria-expanded={projectsState.isDropdownOpen}
                                                aria-label="Select HTTP method"
                                                className={`px-3 py-3 border rounded-md bg-gray-50 flex items-center w-[120px] justify-between
                                                    ${projectsState.method === 'GET' ? 'text-arcade-purple' : 'text-orange-500'}`}
                                            >
                                                {projectsState.method}
                                                <svg className={`w-4 h-4 ml-2 transition-transform ${projectsState.isDropdownOpen ? 'rotate-180' : ''}`}
                                                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </button>

                                            {projectsState.isDropdownOpen && (
                                                <div
                                                    role="listbox"
                                                    aria-label="HTTP methods"
                                                    className="fixed bg-white border rounded-md shadow-lg"
                                                    style={{
                                                        top: 'auto',
                                                        width: '100px',
                                                    }}
                                                >
                                                    <button
                                                        role="option"
                                                        aria-selected={projectsState.method === 'GET'}
                                                        onClick={() => handleMethodChange('GET')}
                                                        className="w-full px-3 py-2 text-left text-arcade-purple hover:bg-gray-100"
                                                    >
                                                        GET
                                                    </button>
                                                    <button
                                                        onClick={() => handleMethodChange('POST')}
                                                        className="w-full px-3 py-2 text-left text-orange-500 hover:bg-gray-100"
                                                    >
                                                        POST
                                                    </button>
                                                </div>
                                            )}
                                        </div>

                                        <input
                                            type="text"
                                            value={projectsState.endpointPath}
                                            onChange={handleEndpointChange}
                                            placeholder="/projects"
                                            aria-label="API endpoint path"
                                            className="px-3 py-2 border rounded-md flex-1 text-gray-600 placeholder:text-gray-500 placeholder:opacity-35"
                                        />
                                        <button
                                            onClick={fetchProjects}
                                            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                                            disabled={projectsState.isLoading}
                                            aria-busy={projectsState.isLoading}
                                        >
                                            {projectsState.isLoading ? (
                                                <span>Loading...</span>
                                            ) : (
                                                'Send'
                                            )}
                                        </button>
                                    </div>

                                    {projectsState.error && (
                                        <div
                                            className="text-red-500 mb-4"
                                            role="alert"
                                            aria-live="assertive"
                                        >
                                            {projectsState.error}
                                        </div>
                                    )}


                                    {projectsState.showExperiencesMessage && (
                                        <div className="text-arcade-purple mb-4 italic">
                                            I guess you really liked my experiences section! 😊
                                        </div>
                                    )}

                                    {projectsState.showFeedbackMessage && (
                                        <div className="text-arcade-purple mb-4 italic">
                                            That is a request. I think you should type that in URL bar...
                                        </div>
                                    )}

                                    <div
                                        className={`space-y-4 ${pressStart2P.className}`}
                                        role="list"
                                        aria-label="Projects list"
                                    >
                                        <motion.div
                                            variants={containerVariants}
                                            initial="hidden"
                                            animate="show"
                                        >
                                            {projectsState.data.map((item) => (
                                                <motion.div
                                                    key={item.id}
                                                    variants={itemVariants}
                                                    className="p-4 border-2 border-arcade-purple rounded cursor-pointer hover:bg-arcade-purple/10 transition-colors bg-white/80 mb-4"
                                                    role="listitem"
                                                    tabIndex={0}
                                                >
                                                    {'company' in item ? (
                                                        <>

                                                            <h3 className="text-sm font-bold text-arcade-purple">{item.company} - {item.position}</h3>
                                                            <p className="text-sm text-gray-500">{item.startDate} - {item.endDate}</p>
                                                            <ul className="text-xs mt-2 text-gray-500 list-disc pl-4">
                                                                {item.description.map((bullet, index) => (
                                                                    <li key={index}>{bullet}</li>
                                                                ))}
                                                            </ul>
                                                            <div className="text-sm mt-2">
                                                                <span className="font-bold text-arcade-purple">Technologies:</span>
                                                                <div
                                                                    className="flex flex-wrap gap-2 mt-1"
                                                                    role="list"
                                                                    aria-label="Technologies used"
                                                                >
                                                                    {item.technologies.map((tech, index) => (
                                                                        <span
                                                                            key={index}
                                                                            className="bg-arcade-purple text-white p-1 rounded-md"
                                                                            role="listitem"
                                                                        >
                                                                            {tech}
                                                                        </span>
                                                                    ))}
                                                                </div>
                                                            </div>

                                                        </>
                                                    ) : (
                                                        <>
                                                            <h3 className="text-sm font-bold text-arcade-purple">{item.name}</h3>
                                                            <p className="text-sm text-gray-500">{item.startDate} - {item.endDate}</p>
                                                            <p className="text-sm text-gray-500">{item.description}</p>
                                                            <div className="text-sm mt-2">
                                                                <span className="font-bold text-arcade-purple">Technologies:</span>
                                                                <div
                                                                    className="flex flex-wrap gap-2 mt-1"
                                                                    role="list"
                                                                    aria-label="Technologies used"
                                                                >
                                                                    {item.technologies.map((tech, index) => (
                                                                        <span
                                                                            key={index}
                                                                            className="bg-arcade-purple text-white p-1 rounded-md"
                                                                            role="listitem"
                                                                        >
                                                                            {tech}
                                                                        </span>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </>
                                                    )}
                                                </motion.div>
                                            ))}
                                        </motion.div>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    {isLoading ? (
                                        <div className="flex items-center justify-center h-32">
                                            <p className='text-arcade-purple'>
                                                Loading projects
                                                <span className="animate-bounce inline-block" style={{ animationDelay: '0ms' }}>.</span>
                                                <span className="animate-bounce inline-block" style={{ animationDelay: '200ms' }}>.</span>
                                                <span className="animate-bounce inline-block" style={{ animationDelay: '400ms' }}>.</span>
                                            </p>
                                        </div>
                                    ) : (
                                        <div className={`${pressStart2P.className}`}>
                                            <motion.div
                                                variants={containerVariants}
                                                initial="hidden"
                                                animate="show"
                                                className="space-y-4"
                                            >
                                                {nonCoderData.map((project) => (
                                                    <motion.div
                                                        key={project.id}
                                                        variants={itemVariants}
                                                        className="p-4 border-2 border-arcade-purple rounded cursor-pointer hover:bg-arcade-purple/10 transition-colors bg-white/80"
                                                    >
                                                        <h3 className="text-sm font-bold text-arcade-purple">{project.name}</h3>
                                                        <p className="text-sm text-gray-500">{project.startDate} - {project.endDate}</p>
                                                        <p className="text-xs mt-2 text-gray-500">{project.description}</p>
                                                        <div className="text-sm mt-2">
                                                            <span className="font-bold text-arcade-purple">Technologies:</span>
                                                            <div
                                                                className="flex flex-wrap gap-2 mt-1"
                                                                role="list"
                                                                aria-label="Technologies used"
                                                            >
                                                                {project.technologies.map((tech, index) => (
                                                                    <span
                                                                        key={index}
                                                                        className="bg-arcade-purple text-white p-1 rounded-md"
                                                                        role="listitem"
                                                                    >
                                                                        {tech}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                ))}
                                                <motion.div
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    transition={{ delay: 0.5 }}
                                                    className="flex justify-end"
                                                >
                                                    <Button onClick={handleFeedbackClick} variant='primary' className={`mt-4 w-fit hover:bg-[#FBF6E9] hover:border-2 hover:border-arcade-purple hover:text-arcade-purple opacity-100 translate-x-0 transition-opacity duration-700 delay-300 animate-bounce`}>
                                                        <div className='flex items-center gap-2'>
                                                            Go to Feedback <ArrowRight />
                                                        </div>
                                                    </Button>
                                                </motion.div>
                                            </motion.div>
                                        </div>
                                    )}
                                </>
                            )}
                        </>
                    )}


                </div>

            </RetroCard>
        </section>
    )
}