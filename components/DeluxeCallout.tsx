'use client';

import { useState, useCallback } from 'react';
import Rive from '@rive-app/react-canvas';

export default function DeluxeCallout() {
  const [isButtonHovered, setIsButtonHovered] = useState(false);

  const handleMouseEnter = useCallback(() => {
    setIsButtonHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsButtonHovered(false);
  }, []);

  const handleQuoteClick = useCallback(() => {
    window.dispatchEvent(new CustomEvent('open-modal-contact-form'));
  }, []);

  return (
    <div
      className="relative block rounded-b-lg bg-[#8ed462] py-fluid-4xl overflow-hidden"
      id="deluxecallout-4"
    >
      <div className="container">
        <div className="grid grid-cols-6 gap-gutter md:grid-cols-16">
          <div className="col-span-full md:col-start-2 md:col-span-14">
            <p className="heading-2xl text-center">
              Ready when
              <br className="block md:hidden" />
              you are!
            </p>

            <div className="mt-fluid-2xl flex flex-col items-center gap-6">
              <p className="heading-xs max-w-100 text-center text-balance md:max-w-140">
                Whether you're launching in one market or ten, we're here to make your research simple, smart, and human from day one.
                Let's talk about your next project.
              </p>

              {/* BUTTON */}
              <button
                type="button"
                className="relative inline-flex items-center gap-2 h-[60px] pl-7 pr-2 cursor-pointer z-10"
                onClick={handleQuoteClick}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <span className="absolute inset-0 bg-white rounded-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] z-0 shadow-sm" />

                {/* hover icon */}
                <span
                  className={
                    'absolute left-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-[44px] h-[44px] bg-[#8ED462] text-black rounded-full z-20 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ' +
                    (isButtonHovered ? 'scale-100' : 'scale-0')
                  }
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M7.5 15L12.5 10L7.5 5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>

                {/* text */}
                <span
                  className={
                    'relative z-10 text-lg font-medium text-black transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] px-1 ' +
                    (isButtonHovered ? 'translate-x-12' : 'translate-x-0')
                  }
                >
                  Get a quote
                </span>

                {/* default icon */}
                <span
                  className={
                    'relative z-10 flex items-center justify-center w-[44px] h-[44px] bg-[#8ED462] text-black rounded-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ' +
                    (isButtonHovered ? 'scale-0' : 'scale-100')
                  }
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M7.5 15L12.5 10L7.5 5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
            </div>

            {/* STATS – back in place */}
            <div className="body-md mt-60 grid gap-gutter max-md:hidden md:grid-cols-3">
              <div className="text-center font-medium leading-[1.25] tracking-[-0.04em]">
                Fast, high-quality insights
              </div>
              <div className="text-center font-medium leading-[1.25] tracking-[-0.04em]">
                One seamless project lead
              </div>
              <div className="text-center font-medium leading-[1.25] tracking-[-0.04em]">
                Built for multi-market studies
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIVE GIRL */}
      <div className="pointer-events-none absolute top-[-100vh] bottom-0 left-0 w-[56%] max-md:hidden">
        <div className="sticky top-0 flex h-screen w-full items-end">
          <div
            className={
              'aspect-[1979/1570] w-full md:w-[56vw] transition-transform duration-[300ms] ease-[var(--ease-smooth)] ' +
              (isButtonHovered ? 'translate-y-[12%]' : 'translate-y-[100%]')
            }
          >
            <div className="h-full w-full">
              {isButtonHovered && (
                <Rive
                  src="/rive/pop_up_girl.riv"
                  className="h-full w-full"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
