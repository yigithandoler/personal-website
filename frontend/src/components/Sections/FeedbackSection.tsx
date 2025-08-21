import { RetroCard } from '../ui/RetroCard';
import { useState } from 'react';
import { Press_Start_2P } from 'next/font/google';
import { useCoderContext } from '@/context/CoderContext';
import { Button, Input, Textarea } from "@nextui-org/react";
import { fetchFeedback } from '@/services/feedbackServices';
import { StarIcon } from 'lucide-react';

const pressStart2P = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
})

interface FeedbackSectionProps {
  onGoToAbout: () => void;
  onGoToExperiences: () => void;
  onGoToProjects: () => void;
  discardAnimation: boolean;
}

export const FeedbackSection = ({
  onGoToAbout,
  onGoToExperiences,
  onGoToProjects,
  discardAnimation
}: FeedbackSectionProps) => {
  const [isBuzzing, setIsBuzzing] = useState(false);
  const { isCoder } = useCoderContext();
  const [feedback, setFeedback] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [endpointPath, setEndpointPath] = useState('');
  const [method, setMethod] = useState<'GET' | 'POST'>('GET');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [stars, setStars] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [selectedStars, setSelectedStars] = useState<number>(0);
  const [submitDisabled, setSubmitDisabled] = useState(true);

  const handleProjectsClick = () => {
    setIsBuzzing(true);
    setTimeout(() => {
      setIsBuzzing(false);
      onGoToProjects();
    }, 800);
  };

  const handleNavigation = (direction: 'back' | 'forward') => {
    if (direction === 'back') {
      handleProjectsClick();
    }
  };

  const handleTabChange = (tab: string) => {
    if (tab === 'projects') {
      handleProjectsClick();
    } else if (tab === 'about') {
      onGoToAbout();
    } else if (tab === 'experiences') {
      onGoToExperiences();
    }
  };

  const handleNoCoderSubmit = async () => {
    setIsSubmitting(true);
    setError(null);
    if (email === '' || feedback === '' || stars === '') {
      setError('Please fill all fields');
      setIsSubmitting(false);
      return;
    }
    await fetchFeedback("POST", "/leave-feedback", {
      email,
      feedback,
      stars: parseInt(stars)
    });
    setIsSubmitted(true);
    setIsSubmitting(false);
    setEmail('');
    setFeedback('');
    setStars('');
  }

  const handleSubmit = async () => {


    setIsSubmitting(true);
    setError(null);

    if (endpointPath !== '/leave-feedback' &&
      endpointPath !== '/projects' &&
      endpointPath !== '/experiences') {
      setError('Invalid endpoint. Please use /leave-feedback');
      setIsSubmitting(false);
      return;
    }

    try {
      if (method === 'POST' && endpointPath === '/leave-feedback') {
        if (feedback === '') {
          setError('Feedback cannot be empty');
          setIsSubmitting(false);
          return;
        }

        if (stars === '') {
          setError('Stars cannot be empty');
          setIsSubmitting(false);
          return;
        }

        if (parseInt(stars) < 1 || parseInt(stars) > 5) {
          setError('Stars must be between 1 and 5');
          setIsSubmitting(false);
          return;
        }
        await fetchFeedback(method, endpointPath, {
          email,
          feedback,
          stars: parseInt(stars)
        });
        setIsSubmitted(true);
        setFeedback('');
        setStars('');
      } else if (endpointPath === '/projects') {
        setError('I see you really liked my projects section! 😊');
      } else if (endpointPath === '/experiences') {
        setError('Checking out my experiences again? ����');
      } else if (endpointPath === '/leave-feedback') {
        setError('Shouldn\'t it be POST?');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error submitting feedback:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDropdownKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsDropdownOpen(!isDropdownOpen);
    }
  };

  return (
    <section className="space-y-4" aria-label="Feedback Form">
      <RetroCard
        currentPage='feedback'
        onNavigate={handleNavigation}
        onTabChange={handleTabChange}
        canGoBack={true}
        canGoForward={false}
        animate={discardAnimation ? 'slideOutUp' : 'slideInDown'}
        className={`${isBuzzing ? 'screen-buzz' : ''} overflow-hidden`}
      >
        <div className="p-6">
          {isCoder ? (
            <div className="space-y-4" role="form" aria-label="Developer Feedback Form">
              <div className="text-arcade-purple mb-4">


              </div>

              <div className="flex items-center space-x-4 mb-4">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    onKeyPress={handleDropdownKeyPress}
                    aria-haspopup="listbox"
                    aria-expanded={isDropdownOpen}
                    aria-label="Select HTTP Method"
                  >
                    {method}
                    <svg className={`w-4 h-4 ml-2 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
                      fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {isDropdownOpen && (
                    <div
                      role="listbox"
                      aria-label="HTTP Methods"
                      tabIndex={0}
                    >
                      <button
                        role="option"
                        aria-selected={method === 'GET'}
                        onClick={() => {
                          setMethod('GET');
                          setIsDropdownOpen(false);
                        }}
                        className="w-full px-3 py-2 text-left text-arcade-purple hover:bg-gray-100"
                      >
                        GET
                      </button>
                      <button
                        role="option"
                        aria-selected={method === 'POST'}
                        onClick={() => {
                          setMethod('POST');
                          setIsDropdownOpen(false);
                        }}
                        className="w-full px-3 py-2 text-left text-orange-500 hover:bg-gray-100"
                      >
                        POST
                      </button>
                    </div>
                  )}
                </div>

                <input
                  type="text"
                  value={endpointPath}
                  onChange={(e) => setEndpointPath(e.target.value)}
                  placeholder="/leave-feedback"
                  aria-label="API Endpoint"
                  className="px-3 py-2 border rounded-md flex-1 text-gray-600 placeholder:text-gray-500 placeholder:opacity-35"
                />
                <button
                  onClick={handleSubmit}
                  className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Loading...' : 'Send'}
                </button>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-white border-2 border-arcade-purple p-4 rounded-md w-full  ">
                  <div className="text-arcade-purple">{"{"}</div>
                  <div className="flex items-start ml-4">
                    <div className="text-arcade-purple">&quot;email&quot;:</div>
                    <textarea
                      placeholder='Your Email (optional)'
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      rows={1}
                      style={{ resize: 'none' }}
                      onInput={(e) => {
                        const target = e.target as HTMLTextAreaElement;
                        target.style.height = 'auto';
                        target.style.height = `${target.scrollHeight}px`;
                      }}
                      className="inline-block w-full bg-transparent text-arcade-purple focus:outline-none overflow-hidden"
                      aria-label="Email Address"
                    />
                    <div className="text-arcade-purple">&quot;,</div>
                  </div>
                  <div className="flex items-start ml-4">
                    <div className="text-arcade-purple">&quot;feedback&quot;:</div>
                    <textarea
                      placeholder='Your Feedback'
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      rows={1}
                      style={{ resize: 'none' }}
                      onInput={(e) => {
                        const target = e.target as HTMLTextAreaElement;
                        target.style.height = 'auto';
                        target.style.height = `${target.scrollHeight}px`;
                      }}
                      className="inline-block w-full bg-transparent text-arcade-purple focus:outline-none overflow-hidden"
                      aria-label="Feedback Message"
                    />
                    <div className="text-arcade-purple">&quot;,</div>
                  </div>
                  <div className="flex items-start ml-4">
                    <div className="text-arcade-purple">&quot;stars&quot;: &quot;</div>
                    <input
                      placeholder='Out of 5'
                      value={stars}

                      type='number'
                      onChange={(e) => setStars(e.target.value)}
                      className="inline-block w-fit bg-transparent text-arcade-purple focus:outline-none focus:border-none"
                      aria-label="Rating (1-5 stars)"
                      min="1"
                      max="5"
                    />
                    <div className="text-arcade-purple">&quot;</div>
                  </div>
                  <div className="text-arcade-purple">{"}"}</div>
                </div>
              </div>
              {error && (
                <div className="text-red-500 mt-2" role="alert">
                  {error}
                </div>
              )}
              <h2 className="text-xl text-arcade-purple mb-6">
                {isSubmitted ? 'Thank you for your feedback! This is the end of my Personal Website. Thank you for visiting!' : ''}
              </h2>
            </div>
          ) : (
            <div className={`space-y-4 ${pressStart2P.className}`} role="form" aria-label="User Feedback Form">
              <Input
                type="email"
                label="Email"
                aria-label="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white"
                errorMessage={"Please insert a valid email"}
                isInvalid={email !== "" && !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)}
                onValueChange={(value) => {
                  setEmail(value);
                  setSubmitDisabled(
                    !value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/) ||
                    !feedback.trim() ||
                    !stars
                  );
                }}
              />

              <Textarea
                label="Your Feedback"
                aria-label="Feedback Message"
                value={feedback}
                onChange={(e) => {
                  setFeedback(e.target.value);
                  setSubmitDisabled(
                    !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/) ||
                    !e.target.value.trim() ||
                    !stars
                  );
                }}
                className="w-full"
              />

              <div
                className="flex justify-center"
                role="radiogroup"
                aria-label="Rating"
              >
                {[1, 2, 3, 4, 5].map((index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={`${index} star${index !== 1 ? 's' : ''}`}
                    aria-pressed={selectedStars === index}
                    onClick={() => {
                      setSelectedStars(index);
                      setStars(index.toString());
                      setSubmitDisabled(
                        !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/) ||
                        !feedback.trim() ||
                        !index
                      );
                    }}
                  >
                    <StarIcon
                      className={`w-10 h-10 cursor-pointer transition-colors ${index <= selectedStars ? 'text-arcade-purple' : 'text-red-300'
                        }`}
                    />
                  </button>
                ))}
              </div>
              <div className="flex justify-center">
                <Button
                  onClick={handleNoCoderSubmit}
                  isLoading={isSubmitting}
                  className="bg-arcade-purple text-white"
                  isDisabled={submitDisabled}
                >
                  Submit Feedback
                </Button>
              </div>

              {error && (
                <div className="text-red-500 mt-2 text-center" role="alert">
                  {error}
                </div>
              )}
              {isSubmitted && (
                <div className="text-arcade-purple" role="alert">
                  Thank you for your feedback! This is the end of my Personal Website. Thank you for visiting!
                </div>
              )}
            </div>
          )}
        </div>
      </RetroCard>
    </section>
  );
};