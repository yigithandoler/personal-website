import { TypeAnimation } from 'react-type-animation';
import { CardHeader, CardBody } from "@nextui-org/react";
import { RetroCard } from '../ui/RetroCard';
import Button from '../ui/Button';
import { ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCoderContext } from '@/context/CoderContext';
import { useAboutStore } from '@/store/useAboutStore';

interface AboutSectionProps {
  onGoToExperiences: () => void;
  onGoToProjects: () => void;
  onGoToFeedback: () => void;
}

export const AboutSection = ({
  onGoToExperiences,
  onGoToProjects,
  onGoToFeedback,
}: AboutSectionProps) => {
  const {
    isAboutDone,
    isTextAnimationDone,
    discardAnimation,
    setIsTextAnimationDone,
  } = useAboutStore();
  const [isBuzzing, setIsBuzzing] = useState(false);
  const { isCoder } = useCoderContext();
  const [notFoundError, setNotFoundError] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isTextAnimationDone && isHydrated) {
      const scrollInterval = setInterval(scrollToBottom, 50);
      return () => clearInterval(scrollInterval);
    }
  }, [isTextAnimationDone, isHydrated]);

  if (!isHydrated) {
    return null;
  }

  const scrollToBottom = () => {
    const content = document.getElementById('retro-card-content');
    if (content) {
      content.scrollTop = content.scrollHeight;
    }
  };

  const handleExperiencesClick = () => {
    setIsBuzzing(true);

    setTimeout(() => {
      setIsBuzzing(false);
      onGoToExperiences();
    }, 800);
  };

  // Navigation handler for RetroCard
  const handleNavigation = (direction: 'back' | 'forward') => {
    if (direction === 'forward') {
      handleExperiencesClick();
    }
  };

  const handleProjectsClick = () => {
    setIsBuzzing(true);
    setTimeout(() => {
      setIsBuzzing(false);
      onGoToProjects();
    }, 800);
  };

  const handleTabChange = (tab: string) => {
    if (tab === 'experiences') {
      handleExperiencesClick();

      setNotFoundError(false);
    }
    else if (tab === 'projects') {
      handleProjectsClick();
      setNotFoundError(false);
    }
    else if (tab === 'feedback') {
      onGoToFeedback();
      setNotFoundError(false);
    }
    else {
      setNotFoundError(true);
    }
  };

  return (
    <section aria-label="About Me">
      <RetroCard
        animate={discardAnimation ? 'slideOutUp' : 'slideInDown'}
        className={isBuzzing ? 'screen-buzz' : ''}
        currentPage='about'
        onNavigate={handleNavigation}
        onTabChange={handleTabChange}
        canGoBack={false}
        canGoForward={isAboutDone}
        isTextAnimationDone={isTextAnimationDone}
      >
        <div className='flex justify-center items-center mb-2 animate-pulse' role="alert">
          {notFoundError ? (
            <p className='text-sm text-red-500'>404 Not Found will throw for that page.</p>
          ) : (
            <p className='text-sm text-red-500'>Hint! Read the text below to learn more about me. Patience is a virtue.</p>
          )}
        </div>
        <CardHeader>
          <div className="flex flex-col items-center justify-center">
            {isAboutDone ? (
              <h1 className="text-3xl font-bold text-arcade-purple mb-4">
                Yigithan Doler, Mobile Developer
              </h1>
            ) : (
              <TypeAnimation
                sequence={[
                  'Yigithan Doler, Mobile Developer',
                ]}
                wrapper="h1"
                cursor={true}
                repeat={0}
                className="text-3xl font-bold text-arcade-purple mb-4"
                aria-label="Typing animation: Yigithan Doler, Mobile Developer"
              />
            )}
          </div>
        </CardHeader>
        <CardBody>
          <div className='flex flex-col gap-2 mr-10'>
            {isAboutDone ? (
              <div>
                <p className="text-lg font-bold text-gray-500 mb-4">
                Hi, I’m Yiğithan Döler, a Mobile and Web Developer with a degree in Computer Technologies and Information Systems from Bilkent University. I’ve gained professional experience working as a Web Developer at Promet Bilgi Sistemleri and Innova Technologies A.Ş., where I contributed to impactful projects and honed my skills in modern web technologies. Beyond my professional roles, I’ve also built my own mobile applications, combining creativity with technical expertise to deliver practical solutions. With a strong foundation in both mobile and web development, I strive to create user-focused, efficient, and scalable digital experiences.
                </p>
                <p className='text-sm text-red-500' aria-live="polite">
                  (You&apos;ve read this already. Hopefully...)
                </p>
              </div>
            ) : (
              <div className="w-full overflow-hidden">
                <TypeAnimation
                  sequence={[
                    "Hi, I’m Yiğithan Döler, a Mobile and Web Developer with a degree in Computer Technologies and Information Systems from Bilkent University. I’ve gained professional experience working as a Web Developer at Promet Bilgi Sistemleri and Innova Technologies A.Ş., where I contributed to impactful projects and honed my skills in modern web technologies. Beyond my professional roles, I’ve also built my own mobile applications, combining creativity with technical expertise to deliver practical solutions. With a strong foundation in both mobile and web development, I strive to create user-focused, efficient, and scalable digital experiences. ",
                    () => {
                      setIsTextAnimationDone(true);
                    }
                  ]}
                  wrapper="p"
                  cursor={true}
                  repeat={1}
                  className="text-lg font-bold text-gray-500 mb-4"
                  speed={95}
                  deletionSpeed={99}
                  style={{
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    overflowWrap: 'break-word',
                    width: '100%'
                  }}
                  aria-label="Typing animation introducing Yigithan Doler"
                />
              </div>
            )}

            <div className='flex justify-end'>
              {!isCoder ? (
                <Button
                  onClick={handleExperiencesClick}
                  variant='primary'
                  className={`mt-4 w-fit hover:bg-[#FBF6E9] hover:border-2 hover:border-arcade-purple hover:text-arcade-purple ${isTextAnimationDone ? 'opacity-100 translate-x-0 transition-opacity duration-700 delay-300 animate-bounce' : 'opacity-0 translate-x-8'}`}
                  aria-label="Navigate to Experiences section"
                >
                  <div className='flex items-center gap-2'>
                    Go to Experiences <ArrowRight aria-hidden="true" />
                  </div>
                </Button>
              ) : (
                <div
                  className={`mt-4 w-fit text-sm text-arcade-purple ${isTextAnimationDone ? 'opacity-100 translate-x-0 transition-opacity duration-700 delay-300 animate-bounce' : 'opacity-0 translate-x-8'}`}
                  role="note"
                >
                  <div className='flex items-center gap-2'>
                    Try navigating to the <span className='text-red-500'>&quot;/experiences&quot;</span> page.
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardBody>
      </RetroCard>
    </section>
  );
};
