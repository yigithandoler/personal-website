import { useEffect } from 'react';
import { useState } from 'react';
import { Tabs, Tab } from '@nextui-org/tabs';
import { BackgroundBeamsWithCollision } from '@/components/ui/background-beams-with';
import { AboutSection } from '@/components/Sections/AboutSection';
import { ExperiencesSection } from '@/components/Sections/ExperiencesSection';
import { ProjectsSection } from '@/components/Sections/ProjectsSection';
import { useAboutStore } from '@/store/useAboutStore';
import { useExperiencesStore } from '@/store/useExperiencesStore';
import { FeedbackSection } from '@/components/Sections/FeedbackSection';
import { useProjectsStore } from '@/store/useProjectsStore';
import { useCoderContext } from '@/context/CoderContext';
import { usePowerContext } from '@/context/PowerContext';
import { CoderSelectionSection } from '@/components/Sections/CoderSelectionSection';

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedTab, setSelectedTab] = useState('coder-selection');
  const { setIsAboutDone, setDiscardAnimation, discardAnimation } = useAboutStore();
  const { setIsProjectsVisited } = useExperiencesStore();
  const { setIsFeedbackVisited } = useProjectsStore();
  const [isCoderSelected, setIsCoderSelected] = useState(false);
  const { setIsCoder, isCoder } = useCoderContext();
  const { setIsOpen } = usePowerContext();

  useEffect(() => {
    setIsOpen(true);
  }, [setIsOpen]);

  useEffect(() => {
    setIsVisible(false);
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, [selectedTab]);

  useEffect(() => {
    if (isCoderSelected) {
      setIsCoderSelected(true);
    }
  }, [isCoderSelected]);

  const handleGoToExperiences = () => {
    setIsAboutDone(true);
    setDiscardAnimation(true);
    setSelectedTab('experiences');
  }

  const handleGoToAbout = () => {
    setIsAboutDone(true);
    setDiscardAnimation(true);
    setSelectedTab('about');
  }

  const handleFirstAbout = () => {
    setIsAboutDone(false);
    setDiscardAnimation(true);
    setSelectedTab('about');
  }

  const handleGoToProjects = () => {
    setIsAboutDone(true);
    setDiscardAnimation(true);
    setSelectedTab('projects');
    setIsProjectsVisited(true);
  }

  const handleGoToFeedback = () => {
    setIsAboutDone(true);
    setDiscardAnimation(true);
    setSelectedTab('feedback');
    setIsFeedbackVisited(true);
  }

  const handleTabChange = (key: string) => {
    setDiscardAnimation(false);
    setSelectedTab(key);
  }

  const handleSelection = (isCoder: boolean) => {
    setIsCoder(isCoder);
    setIsCoderSelected(true);
    localStorage.setItem('isCoder', JSON.stringify(isCoder));
  };

  return (
    <main className='min-h-screen relative'>
      <BackgroundBeamsWithCollision>
        <div
          className={true ? 'opacity-100' : 'opacity-0'}
          role="region"
          aria-label="Main content"
        >
          <Tabs
            aria-label="Navigation Tabs"
            color='primary'
            selectedKey={selectedTab}
            onSelectionChange={(key) => handleTabChange(key.toString())}
            className={`w-full items-center justify-center ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}
            classNames={{
              tabList: "gap-2 md:gap-6 w-full relative rounded-none p-0 items-center justify-center flex-wrap",
              cursor: "w-full bg-arcade-purple",
              tab: `max-w-fit px-0 p-2 md:p-4 ${isCoderSelected && !isCoder ? 'text-arcade-purple' : 'opacity-0 pointer-events-none invisible'
                }`,
              tabContent: "group-data-[selected=true]:text-arcade-purple text-sm md:text-lg group group-hover:animate-rainbow"
            }}
            variant='underlined'
            keyboardActivation="manual"
          >
            <Tab
              key="coder-selection"
              title={<span aria-label="Coder Selection Section">Coder Selection</span>}
              className="[&[role='tab']]:hidden"
            >
              <CoderSelectionSection
                onGoToAbout={handleFirstAbout}
                handleSelection={handleSelection}
                aria-label="Select your coding experience"
              />
            </Tab>
            <Tab
              key="about"
              title={<span aria-label="About Section">About</span>}
            >
              <AboutSection
                onGoToExperiences={handleGoToExperiences}
                onGoToProjects={handleGoToProjects}
                onGoToFeedback={handleGoToFeedback}
                aria-label="About information"
              />
            </Tab>
            <Tab key="experiences" title="Experiences">
              <ExperiencesSection
                onGoToAbout={handleGoToAbout}
                onGoToProjects={handleGoToProjects}
                discardAnimation={discardAnimation}
              />
            </Tab>
            <Tab key="projects" title="Projects">
              <ProjectsSection
                onGoToAbout={handleGoToAbout}
                onGoToExperiences={handleGoToExperiences}
                onGoToFeedback={handleGoToFeedback}
                discardAnimation={discardAnimation}
              />
            </Tab>
            <Tab key="feedback" title="Feedback">
              <FeedbackSection
                onGoToAbout={handleGoToAbout}
                onGoToExperiences={handleGoToExperiences}
                onGoToProjects={handleGoToProjects}
                discardAnimation={discardAnimation}
              />
            </Tab>
          </Tabs>
        </div>
      </BackgroundBeamsWithCollision>
    </main>
  );
}