import { Card, Switch } from "@nextui-org/react";
import Button from "@/components/ui/Button";
import { ArrowDownIcon, ArrowLeftIcon, ArrowRightIcon, PowerIcon, Mail, Github, Linkedin } from "lucide-react";
import { usePowerContext } from "@/context/PowerContext";
import { useCoderContext } from "@/context/CoderContext";
import Image from "next/image";
import alert from "../../../public/alert.svg";
import Link from 'next/link';
import { useState, KeyboardEvent, useEffect } from 'react';


interface RetroCardProps {
  children: React.ReactNode;
  className?: string;
  animate?: 'slideOutUp' | 'slideInDown' | 'none';
  currentPage?: string;
  onNavigate: (direction: 'back' | 'forward') => void;
  canGoBack: boolean;
  canGoForward: boolean;
  onTabChange?: (tab: string) => void;
  isTextAnimationDone?: boolean;
}

const BASE_URL = 'https://yigithandoler.com/';

export const RetroCard = ({
  children,
  className = '',
  animate = 'none',
  currentPage = 'home',
  onNavigate,
  canGoBack = false,
  canGoForward = false,
  onTabChange,
  isTextAnimationDone = false,
}: RetroCardProps) => {
  const { isOpen, setIsOpen } = usePowerContext();
  const { isCoder, setIsCoder } = useCoderContext();
  const [inputValue, setInputValue] = useState(`${BASE_URL}${currentPage}`);
  const [isBuzzing, setIsBuzzing] = useState(false);
  const [isInitialRender, setIsInitialRender] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 720 && isCoder) {
        setIsCoder(false);
      }
    };

    // Check on mount
    handleResize();

    // Check on resize
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isCoder, setIsCoder]);

  useEffect(() => {
    // Set initial render flag to false after mount
    setIsInitialRender(false);
  }, []);

  const handlePower = () => {
    setIsOpen(!isOpen);
  }

  const handleNavigation = () => {
    const newPage = inputValue.split('/').pop() || '';
    if (newPage !== currentPage && onTabChange) {
      onTabChange(newPage);
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleNavigation();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === BASE_URL) {
      setInputValue(value);
    } else if (value.length < BASE_URL.length) {
      setInputValue(BASE_URL);
    } else {
      const path = value.slice(BASE_URL.length);
      setInputValue(BASE_URL + path);
    }
  };

  const handleCoderModeChange = () => {
    setIsBuzzing(true);
    setTimeout(() => {
      setIsBuzzing(false);

    }, 800);
    setIsCoder(!isCoder);
  };

  return (
    <div role="main">
      <Card
        className={`mx-auto sm:w-full md:w-[90%] mt-20 lg:w-[90%] xl:w-[90%] z-10 ${animate !== 'none' ? `animate-${animate}` : ''} ${isBuzzing ? 'screen-buzz' : ''} retro-computer-frame ${className}`}
        role="region"
        aria-label="Retro Computer Display"
      >
        <div className="metallic-shine"></div>
        <div className="screen">
          <div className="scanline"></div>
          <div className="w-full h-full bg-gradient-to-b from-gray-900 to-gray-600 relative">
            {(isOpen || isInitialRender) ? (
              <>
                <div className="absolute top-0 left-0 w-full h-full screen-content power-off z-10" aria-hidden={!isOpen}>
                  <div className="w-full h-full bg-gray-200"></div>
                </div>
                <div className="w-full h-full absolute top-0 left-0 flex flex-col items-center justify-between z-20 fade-in-delayed"
                  role="alert"
                  aria-label="Power is off">
                  <div className="flex-1"></div>
                  <div className="flex flex-col items-center animate-pulse">
                    <Image src={alert} alt="alert" className="w-16 h-16 text-arcade-purple flex justify-center items-center" />
                    <div className="ml-2 text-arcade-purple">Power Off</div>
                  </div>
                  <div className="flex-1"></div>
                  <div className="flex flex-col items-center mb-8 animate-pulse">
                    <div className="text-arcade-purple">Try this button</div>
                    <ArrowDownIcon className="w-10 h-10 text-arcade-purple flex justify-center items-center ml-2" />
                  </div>
                </div>
              </>
            ) : (
              <div className={`screen-content power-on bg-gray-200 z-10`} aria-hidden={isOpen}>
                <div className="browser-interface" role="navigation">
                  <div className="bg-arcade-purple text-gray-800 px-4 py-1 flex items-center justify-between" role="banner">
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-arcade-pink"></div>
                    </div>
                    <h1 className="text-sm">Yigithan&apos;s Browser</h1>
                    <div className="w-4"></div>
                  </div>

                  <nav className="bg-arcade-pink flex justify-end" aria-label="Social links">
                    <Link
                      href="mailto:yigithandoler@icloud.com"
                      className="px-4 py-2 mt-2 ml-4 bg-cyan-500 text-white text-sm border-r border-arcade-pink hover:bg-cyan-600 transition-colors flex items-center"
                      aria-label="Send email"
                    >
                      <Mail className="w-4 h-4 md:hidden" />
                      <span className="hidden md:inline">Mail</span>
                    </Link>
                    <Link
                      href="https://github.com/yigithandoler"
                      target="_blank"
                      className="px-4 py-2 mt-2 ml-1 bg-[#24292E] text-[#FBF6E9] text-sm border-r border-arcade-pink hover:bg-arcade-dark-blue transition-colors flex items-center"
                      aria-label="GitHub"
                    >
                      <Github className="w-4 h-4 md:hidden" />
                      <span className="hidden md:inline">GitHub</span>
                    </Link>
                    <Link
                      href="https://linkedin.com/in/yigithan-doler"
                      target="_blank"
                      className="px-4 py-2 mt-2 ml-1 mr-2 bg-[#1064c4] text-[#FBF6E9] text-sm border-r border-arcade-pink hover:bg-arcade-dark-blue transition-colors flex items-center"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="w-4 h-4 md:hidden" />
                      <span className="hidden md:inline">LinkedIn</span>
                    </Link>
                  </nav>

                  <div className="bg-arcade-pink p-2 flex items-center space-x-2" role="toolbar" aria-label="Navigation controls">
                    <div className="flex">
                      <button
                        onClick={() => canGoBack && onNavigate('back')}
                        disabled={!canGoBack}
                        aria-label="Go to previous page"
                        className={`flex justify-center items-center bg-arcade-purple p-2 rounded-sm ${canGoBack ? 'cursor-pointer hover:bg-arcade-dark-blue' : 'opacity-50 cursor-not-allowed'} transition-colors`}
                      >
                        <ArrowLeftIcon className="w-4 h-4 text-[#FBF6E9]" aria-hidden="true" />
                      </button>
                      <button
                        onClick={() => canGoForward && onNavigate('forward')}
                        disabled={!canGoForward}
                        aria-label="Go to next page"
                        className={`flex justify-center items-center bg-arcade-purple p-2 rounded-sm ml-2 ${canGoForward ? 'cursor-pointer hover:bg-arcade-dark-blue' : 'opacity-50 cursor-not-allowed'} transition-colors`}
                      >
                        <ArrowRightIcon className="w-4 h-4 text-[#FBF6E9]" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="flex-1 bg-gray-200 px-3 py-1 text-sm rounded-sm text-gray-600">
                      <input
                        type="text"
                        value={inputValue}
                        onChange={handleInputChange}
                        onKeyPress={handleKeyPress}
                        aria-label="URL navigation bar"
                        className={`w-full py-2 bg-transparent focus:outline-none ${isTextAnimationDone ? 'url-highlight' : ''}`}
                      />
                    </div>
                    <button
                      onClick={handleNavigation}
                      className="p-3 bg-arcade-purple text-[#FBF6E9] rounded-sm text-sm font-mono hover:bg-arcade-dark-blue transition-colors"
                      aria-label="Go"
                    >
                      Go
                    </button>
                  </div>

                  <main
                    className={`p-4 bg-gray-200 overflow-y-auto max-h-[50vh]`}
                    id="retro-card-content"
                    role="region"
                    aria-label="Main content"
                  >
                    {children}
                  </main>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="monitor-controls">
          <div className="monitor-button"></div>
          <div className="monitor-button"></div>
          <div className="monitor-button"></div>
          <div className="monitor-button"></div>
        </div>
        <div className="h-2 w-full mt-2 bg-arcade-purple shadow-2xl
          [box-shadow:0_0_5px_#8B5CF6,0_0_20px_#8B5CF6,0_0_30px_#8B5CF6]">
        </div>
        <div className="h-8 w-full flex items-center justify-between px-5 mt-1" role="toolbar" aria-label="System controls">
          <div className="flex-1 flex items-center gap-2">
            <Switch
              size="sm"
              color="secondary"
              isSelected={isCoder}
              onValueChange={handleCoderModeChange}
              className="text-arcade-purple hidden md:flex"
              aria-label="Toggle coder mode"
            />
            <span className="text-xs text-white">Coder Mode</span>
          </div>
          <Button
            className="border-2 mt-3 bg-cyan-500 border-cyan-600 rounded-md w-16 h-8 flex items-center justify-center shadow-2xl
            [box-shadow:0_0_5px_#06B6D4,0_0_20px_#06B6D4,0_0_30px_#06B6D4] hover:bg-cyan-600 transition-all duration-300"
            onClick={handlePower}
            aria-label={`${isOpen ? 'Turn on' : 'Turn off'} the computer`}
          >
            <PowerIcon className="w-4 h-4 text-white" aria-hidden="true" />
          </Button>
          <div className="flex-1 flex justify-end">
            {isOpen ? (
              <div className="w-3 h-3 bg-red-500 rounded-full shadow-2xl 
            animate-pulse
            [box-shadow:0_0_5px_#e72e2e,0_0_20px_#e72e2e,0_0_30px_#e72e2e]"
              ></div>
            ) : (
              <div className="w-3 h-3 bg-arcade-pink rounded-full shadow-2xl 
            animate-pulse
            [box-shadow:0_0_5px_#EC4899,0_0_20px_#EC4899,0_0_30px_#EC4899]"
              ></div>
            )}
          </div>
        </div>
      </Card>
      <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 flex flex-col items-center justify-center">
        <div className="h-48 w-32 hidden lg:block items-center justify-center bg-arcade-dark-blue/60 -z-50"></div>
        <div className="h-4 w-64 hidden lg:block items-center justify-center bg-arcade-dark-blue"></div>
      </div>
    </div>
  );
}; 