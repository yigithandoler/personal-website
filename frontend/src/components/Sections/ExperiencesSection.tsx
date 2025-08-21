import { RetroCard } from '../ui/RetroCard';
import { CardBody } from "@nextui-org/react";
import { useEffect, useState } from 'react';
import { getExperiences } from '../../services/experiencesService';
import { Exp } from '../../services/experiencesService';
import { useDisclosure } from "@nextui-org/react";
import { Press_Start_2P } from 'next/font/google'
import { useCoderContext } from '@/context/CoderContext';
import { useIdeContext } from '@/context/IdeContext';
import Button from '@/components/ui/Button';
import { ArrowRight } from "lucide-react";
import { useExperiencesStore } from '@/store/useExperiencesStore';
import { motion } from "framer-motion";
import { sendGAEvent } from '@next/third-parties/google';

interface ExperiencesSectionProps {
  onGoToAbout: () => void;
  onGoToProjects: () => void;
  discardAnimation: boolean;
}

const pressStart2P = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
})

// Add this container variant for staggered children
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2 // Delay between each child animation
    }
  }
};

// Add this item variant for individual items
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

export const ExperiencesSection = ({ onGoToAbout, onGoToProjects, discardAnimation }: ExperiencesSectionProps) => {
  const [isBuzzing, setIsBuzzing] = useState(false);
  const [experiences, setExperiences] = useState<Exp[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedExp, setSelectedExp] = useState<Exp | null>(null);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { isCoder } = useCoderContext();
  const { ideState, setIdeState } = useIdeContext();
  const [ideCommand, setIdeCommand] = useState(ideState.ideCommand);
  const [terminalCommand, setTerminalCommand] = useState(ideState.terminalCommand);
  const [terminalLines, setTerminalLines] = useState(ideState.terminalLines);
  const [canRunFile, setCanRunFile] = useState(ideState.canRunFile);
  const [terminalPlaceholder, setTerminalPlaceholder] = useState(ideState.terminalPlaceholder);
  const [idePrompt, setIdePrompt] = useState(ideState.idePrompt);
  const [isTyping, setIsTyping] = useState(false);
  const [output, setOutput] = useState<Exp[] | null>(null);
  const { isProjectsVisited } = useExperiencesStore();

  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        const experiences = await getExperiences();
        const sortedExperiences = experiences.sort((a, b) => {
          return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
        });
        setExperiences(sortedExperiences);
      } finally {
        setIsLoading(false);
      }
    };
    fetchExperiences();
  }, []);

  useEffect(() => {
    return () => {
      setIdeState({
        ideCommand,
        terminalCommand,
        terminalLines,
        canRunFile,
        terminalPlaceholder,
        idePrompt,
      });
    };
  }, [ideCommand, terminalCommand, terminalLines, canRunFile, terminalPlaceholder, idePrompt, setIdeState]);

  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscKey);
    return () => window.removeEventListener('keydown', handleEscKey);
  }, [isOpen, onClose]);

  const handleClickOutside = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleAboutClick = () => {
    setIsBuzzing(true);
    setTimeout(() => {
      setIsBuzzing(false);
      onGoToAbout();
    }, 800);
  };

  const handleProjectsClick = () => {
    useExperiencesStore.getState().setIsProjectsVisited(true);
    sendGAEvent({ event: 'Noncoder projects go', value: 'true' });
    setIsBuzzing(true);
    setTimeout(() => {
      setIsBuzzing(false);
      onGoToProjects();
    }, 800);
  };

  const handleNavigation = (direction: 'back' | 'forward') => {
    if (direction === 'back') {
      handleAboutClick();
    } else if (direction === 'forward' && isProjectsVisited) {
      handleProjectsClick();
    }
  };

  const handleTabChange = (tab: string) => {
    if (tab === 'about') {
      handleAboutClick();
    } else if (tab === 'projects') {
      handleProjectsClick();
    }
  };

  const handleExpClick = (exp: Exp) => {
    setSelectedExp(exp);
    onOpen();
  };

  const simulateTerminalOutput = async (command: string) => {
    if (isTyping) return;

    setIsTyping(true);
    setTerminalLines(prev => [...prev, { text: command, type: 'input' }]);

    if (command.trim() === 'cd projects') {
      setTerminalLines(prev => [...prev, { text: command, type: 'input' }]);
      await new Promise(resolve => setTimeout(resolve, 200));
      handleProjectsClick();
      return;
    } else if (command.trim() === 'node experiences.js') {
      await new Promise(resolve => setTimeout(resolve, 500));

      const outputLines = experiences.map(exp => ({
        text: `${exp.company} - ${exp.position} (${exp.startDate} - ${exp.endDate})`,
        company: exp.company
      }));

      for (const line of outputLines) {
        await new Promise(resolve => setTimeout(resolve, 100));
        setTerminalLines(prev => [...prev, { text: line.text, type: 'output', company: line.company }]);
      }
      setTerminalPlaceholder('ls');
    } else if (command.trim() === 'ls') {
      await new Promise(resolve => setTimeout(resolve, 200));
      setTerminalLines(prev => [...prev, { text: 'projects experiences.js ', type: 'output' }]);
      setTerminalPlaceholder('cd projects');
    }

    setIsTyping(false);
  };

  const handleCommandSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const cmd = e.currentTarget.placeholder === '.getExperiences();'
        ? ideCommand.trim()
        : terminalCommand.trim();

      if (e.currentTarget.placeholder === '.getExperiences();') {
        // Code IDE input
        if (cmd === '.getExperiences();') {
          setIdePrompt({ message: 'Okay, now run the file', isError: false });
          setTerminalLines([]);
          sendGAEvent({ event: 'Experiences Called', value: 'True' });
          setCanRunFile(true);
        } else {
          setIdePrompt({ message: 'Check your syntax', isError: true });
          setOutput(null);
          setCanRunFile(false);
        };
      } else {
        // Terminal input
        switch (cmd) {
          case 'node experiences.js':
            if (canRunFile) {
              setOutput(null);
              sendGAEvent({ event: 'File ran', value: 'true' });
              simulateTerminalOutput(cmd);
            } else {
              setTerminalLines(prev => [...prev,
              { text: cmd, type: 'input' },
              { text: 'Error: Must call .getExperiences() first', type: 'output' }
              ]);
            }
            break;
          case 'ls':
            simulateTerminalOutput(cmd);
            break;
          case 'clear':
            setTerminalLines([]);
            break;
          case 'cd projects':
            simulateTerminalOutput(cmd);
            sendGAEvent({ event: 'project entered', value: 'true' });
            break;
          default:
            setTerminalLines(prev => [...prev,
            { text: cmd, type: 'input' },
            { text: 'Command not found: ' + cmd, type: 'output' }
            ]);
        }
        setTerminalCommand('');
      }
    }
  };

  // Add keyboard handler for experience cards
  const handleExpKeyPress = (e: React.KeyboardEvent, exp: Exp) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleExpClick(exp);
    }
  };

  return (
    <div className="space-y-4" role="region" aria-label="Experiences Section">
      <RetroCard
        currentPage='experiences'
        onNavigate={handleNavigation}
        onTabChange={handleTabChange}
        canGoBack={true}
        canGoForward={isProjectsVisited}
        animate={discardAnimation ? 'slideOutUp' : 'slideInDown'}
        className={`${isBuzzing ? 'screen-buzz' : ''} overflow-hidden`}
        aria-label="Experience navigation card"
      >
        {isLoading ? (
          <CardBody>
            <div className="flex items-center justify-center h-32" role="status" aria-live="polite">
              <p className='text-arcade-purple'>
                Loading experiences
                <span className="sr-only">Loading...</span>
                <span className="animate-bounce inline-block" style={{ animationDelay: '0ms' }}>.</span>
                <span className="animate-bounce inline-block" style={{ animationDelay: '200ms' }}>.</span>
                <span className="animate-bounce inline-block" style={{ animationDelay: '400ms' }}>.</span>
              </p>
            </div>
          </CardBody>
        ) : (
          <CardBody className="overflow-y-auto">
            {isCoder ? (
              <div className="space-y-4">
                {/* Code IDE */}
                <div
                  className="bg-[#1e1e1e] text-white p-4 rounded"
                  role="region"
                  aria-label="Code IDE"
                >
                  <div className="text-arcade-purple text-sm mb-2">
                    <div className="text-red-500 animate-pulse">
                      {"/* experiences.js - Press Enter to save the file */"}
                    </div>
                    <div className="text-arcade-purple">
                      {"/* First, complete the code. (Try calling the method .getExperiences()) */"}
                    </div>
                    <div className="text-arcade-purple">
                      {"/* Then, run the file. (Try running the command 'node experiences.js') */"}
                    </div>
                    <div className="text-arcade-purple">
                      {"/* Look at the experiences details by clicking on the experience. */"}
                    </div>
                    <div>
                      {"/* Then, try running the command 'ls' to see the existing folders. */"}
                    </div>
                    <div className="text-arcade-purple">
                      {"/* Then get it into that one folder by running the command 'cd [folder_name]' */"}
                    </div>
                  </div>
                  <div className="mb-4">
                    <span className="text-[#569cd6]">const</span>{' '}
                    <span className="text-[#4ec9b0]">experiences</span>{' '}
                    <span className="text-white">=</span>{' '}
                    <span className="text-[#4ec9b0]">new Experiences();</span>
                  </div>
                  <div className="flex flex-col">
                    <div className="flex">
                      <span className="text-[#4ec9b0]">experiences</span>
                      <input
                        type="text"
                        value={ideCommand}
                        onChange={(e) => setIdeCommand(e.target.value)}
                        onKeyDown={handleCommandSubmit}
                        className="bg-transparent border-none outline-none flex-1 ml-0 placeholder:text-gray-400 placeholder:opacity-35"
                        placeholder=".getExperiences();"
                        aria-label="Code input"
                        aria-describedby="code-prompt"
                      />
                    </div>
                    {idePrompt && (
                      <div
                        id="code-prompt"
                        className={`mt-2 text-sm ${idePrompt.isError ? 'text-red-500' : 'text-green-500'}`}
                        role="alert"
                      >
                        {idePrompt.message}
                      </div>
                    )}
                  </div>
                  {output && (
                    <div className="mt-4 bg-[#1e1e1e] p-4 rounded ">
                      <div className="flex items-center mb-2 text-gray-400">
                        <span className="mr-2">➜</span>
                        <span className="text-[#4ec9b0]">experiences</span>
                        <span className="text-white">{ideCommand}</span>
                      </div>
                      <div className="border-l-2 border-[#4ec9b0] pl-4">
                        {output.map((exp, index) => (
                          <div
                            key={index}
                            className="mb-4 cursor-pointer hover:bg-[#333333] p-2 rounded"
                            onClick={() => handleExpClick(exp)}
                          >
                            <span className="text-[#4ec9b0]">{exp.company}</span>
                            <span className="text-gray-400"> {exp.startDate} - {exp.endDate}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Terminal */}
                <div
                  className="bg-[#1e1e1e] text-white rounded overflow-hidden"
                  role="region"
                  aria-label="Terminal"
                >
                  <div className="bg-[#333333] px-4 py-2 text-sm font-medium">
                    Terminal
                  </div>
                  <div className="p-4">
                    {terminalLines.map((line, index) => (
                      <div key={index} className="mb-1">
                        {line.type === 'input' ? (
                          <div className="flex">
                            <span className="text-green-500 mr-2">➜</span>
                            <span>{line.text}</span>
                          </div>
                        ) : (
                          <div
                            className={`text-gray-300 text-xs ${line.company
                              ? 'hover:text-blue-600 hover:underline hover:cursor-pointer'
                              : ''
                              }`}
                            onClick={() => {
                              if (line.company) {
                                const exp = experiences.find(e => e.company === line.company);
                                if (exp) {
                                  setSelectedExp(exp);
                                  onOpen();
                                }
                              }
                            }}
                          >
                            {line.text}
                          </div>
                        )}
                      </div>
                    ))}
                    <div className="flex">
                      <span className="text-green-500 mr-2">➜</span>
                      <input
                        type="text"
                        value={terminalCommand}
                        onChange={(e) => setTerminalCommand(e.target.value)}
                        onKeyDown={handleCommandSubmit}
                        className="bg-transparent border-none outline-none flex-1 placeholder:text-gray-400 placeholder:opacity-35"
                        placeholder={terminalPlaceholder}
                        aria-label="Terminal input"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="show"
                  className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ${pressStart2P.className}`}
                  role="list"
                  aria-label="Experience cards"
                >
                  {experiences.map((exp, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      className="p-4 border-2 border-arcade-purple rounded cursor-pointer hover:bg-arcade-purple/10 transition-colors bg-white/80"
                      onClick={() => handleExpClick(exp)}
                      onKeyDown={(e) => handleExpKeyPress(e, exp)}
                      role="listitem"
                      tabIndex={0}
                      aria-label={`${exp.company} - ${exp.position}`}
                    >
                      <h3 className="text-sm font-bold text-arcade-purple">{exp.company}</h3>
                      <h4 className="text-sm text-gray-800">{exp.position}</h4>
                      <p className="text-sm text-gray-500">{exp.startDate} - {exp.endDate}</p>
                    </motion.div>
                  ))}
                </motion.div>
                {selectedExp && (
                  <div className='flex justify-end mt-4 animate-bounce w-full'>
                    <Button onClick={handleProjectsClick} variant='primary' className={`mt-4 w-fit hover:bg-[#FBF6E9] hover:border-2 hover:border-arcade-purple hover:text-arcade-purple opacity-100 translate-x-0 transition-opacity duration-700 delay-300 animate-bounce`}>
                      <div className='flex items-center gap-2'>
                        Go to Projects <ArrowRight />
                      </div>
                    </Button>
                  </div>
                )}
              </>
            )}

            {/* Retro Modal */}
            {isOpen && selectedExp && (
              <div
                className={`fixed inset-0 flex items-center justify-center z-5 ${pressStart2P.className}`}
                onClick={handleClickOutside}
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
              >
                <div className="w-full max-w-2xl mx-4">
                  <div className="bg-white border-4 border-arcade-purple rounded-lg shadow-lg">
                    <div className="bg-arcade-purple p-3">
                      <h2 id="modal-title" className="text-white text-xl">{selectedExp.company}</h2>
                    </div>
                    <div className="p-6 ">
                      <h4 className="text-lg text-arcade-purple font-bold">{selectedExp.position}</h4>
                      <p className="text-sm text-gray-500">{selectedExp.startDate} - {selectedExp.endDate}</p>
                      <ul className="mt-4 text-gray-700 text-xs list-disc pl-4">
                        {selectedExp.description.map((point, index) => (
                          <li key={index} className="mb-2">{point}</li>
                        ))}
                      </ul>
                      <div className="mt-4 text-sm">
                        <span className="font-bold text-arcade-purple">Technologies:</span>{' '}
                        <div className="flex flex-wrap gap-2">
                          {selectedExp.technologies.map((tech, index) => (
                            <span key={index} className="bg-arcade-purple text-white p-1 rounded-md">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="mt-6 text-right">
                        <button
                          onClick={onClose}
                          className="px-4 py-2 bg-arcade-purple text-white rounded hover:bg-arcade-purple/80 transition-colors"
                          aria-label="Close modal"
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardBody>
        )}
      </RetroCard>
    </div>
  );
}; 