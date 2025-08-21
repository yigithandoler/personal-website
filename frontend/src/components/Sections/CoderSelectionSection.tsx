import { RetroCard } from "../ui/RetroCard"
import { useCoderContext } from "@/context/CoderContext";
import { useState, useEffect } from 'react';

interface CoderSelectionSectionProps {
    onGoToAbout: () => void;
    handleSelection: (isCoder: boolean) => void;
}

export const CoderSelectionSection = ({ onGoToAbout, handleSelection }: CoderSelectionSectionProps) => {

    const { setIsCoder } = useCoderContext();
    const [isBuzzing, setIsBuzzing] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 720);
        };

        // Check on mount
        handleResize();

        // Add resize listener
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleCoderSelect = (isCoder: boolean) => {
        setIsCoder(isCoder);
        setIsBuzzing(true);
        handleSelection(isCoder);

        setTimeout(() => {
            setIsBuzzing(false);
            onGoToAbout();
        }, 800);
    }

    return (
        <RetroCard
            onNavigate={onGoToAbout}
            canGoBack={false}
            canGoForward={false}
            className={isBuzzing ? 'screen-buzz' : ''}
            aria-label="Profile Selection"
        >
            <div className="w-full h-full inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center">
                <div className="w-full max-w-4xl p-4 sm:p-8 text-center" role="document">
                    <h2 className={`font-bold text-white mb-6 sm:mb-12 animate-fade-in 
                             tracking-tight ${isMobile ? 'text-2xl' : 'text-4xl'}`}
                        id="dialog-title"
                        tabIndex={-1}
                    >
                        Select Your Profile
                    </h2>
                    <div className="flex flex-col md:flex-row gap-4 sm:gap-8 justify-center items-center"
                        role="radiogroup"
                        aria-labelledby="dialog-title"
                    >
                        <button
                            onClick={() => handleCoderSelect(false)}
                            className="w-full md:w-[400px] group relative"
                            role="radio"
                            aria-checked={false}
                            aria-label="Non-coder profile selection"
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    handleCoderSelect(false);
                                }
                            }}
                        >
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-arcade-purple to-arcade-pink 
                                rounded-lg blur opacity-60 group-hover:opacity-100 transition duration-1000 
                                group-hover:duration-200 animate-tilt"></div>
                            <div className="relative flex flex-col items-center px-4 sm:px-7 py-4 sm:py-6 bg-black rounded-lg 
                                leading-none hover:text-white transition-all duration-200 
                                hover:-translate-y-2 hover:scale-105">

                                <span className="text-xl sm:text-2xl font-bold text-arcade-purple group-hover:text-white 
                                   transition-colors duration-200">
                                    I don&apos;t know how to code
                                </span>
                                <span className='text-xs sm:text-sm text-gray-400 mt-3 sm:mt-5'>Which is perfectly fine. Enjoy the website with easy navigation. </span>
                            </div>
                        </button>

                        {isMobile ? (
                            <div className="w-full md:w-[400px] p-3 sm:p-4 border border-arcade-purple rounded-lg"
                                role="alert"
                                aria-live="polite"
                            >
                                <p className="text-arcade-purple text-xs">
                                    Coder mode is only available on PC or tablets (screen width ≥ 720px)
                                </p>
                            </div>
                        ) : (
                            <button
                                onClick={() => handleCoderSelect(true)}
                                className="w-full md:w-[400px] group relative"
                                role="radio"
                                aria-checked={false}
                                aria-label="Coder profile selection"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        handleCoderSelect(true);
                                    }
                                }}
                            >
                                <div className="absolute -inset-0.5 bg-gradient-to-r from-arcade-purple to-arcade-pink 
                                    rounded-lg blur opacity-60 group-hover:opacity-100 transition duration-1000 
                                    group-hover:duration-200 animate-tilt"></div>
                                <div className="relative flex flex-col items-center px-4 sm:px-7 py-4 sm:py-6 bg-black rounded-lg 
                                    leading-none hover:text-white transition-all duration-200 
                                    hover:-translate-y-2 hover:scale-105">

                                    <span className="text-xl sm:text-2xl font-bold text-arcade-purple group-hover:text-white 
                                       transition-colors duration-200">
                                        I know how to code
                                    </span>
                                    <span className='text-xs sm:text-sm text-gray-400 mt-3 sm:mt-5'>Don&apos;t worry, I will be there to guide you. Enjoy the website.</span>
                                </div>
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </RetroCard>
    )
}
