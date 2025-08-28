import React, { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const featuresData = [
  {
    title: "Elegant User Interface",
    description:
      "A beautifully designed, intuitive, and responsive UI that provides a seamless user experience across all devices. Focus on clarity and ease of use.",
    content: "linear-gradient(to bottom, #ef4444, #f87171, #fca5a5)",
  },
  {
    title: "Seamless Integration",
    description:
      "Effortlessly connect with your favorite tools and services. Our robust API and extensive library of plugins make integration a breeze.",
    content: "linear-gradient(to bottom, #8b5cf6, #a78bfa, #c4b5fd)",
  },
  {
    title: "Advanced Analytics",
    description:
      "Gain valuable insights with our powerful analytics dashboard. Track performance, monitor user engagement, and make data-driven decisions.",
    content: "linear-gradient(to bottom, #3b82f6, #60a5fa, #93c5fd)",
  },
  {
    title: "Top-Tier Security",
    description:
      "Your data is protected with end-to-end encryption and multi-layered security protocols, ensuring privacy and peace of mind.",
    content: "linear-gradient(to bottom, #22c55e, #4ade80, #86efac)",
  },
  {
    title: "24/7 Customer Support",
    description:
      "Our dedicated support team is available around the clock to assist you with any questions or issues you may encounter.",
    content: "linear-gradient(to bottom, #f97316, #fb923c, #fdba74)",
  },
];

export default function FeatureShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const touchStartY = useRef(0);
  const isThrottled = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleAdvance = (direction) => {
      if (isThrottled.current) return;
      isThrottled.current = true;
      setTimeout(() => {
        isThrottled.current = false;
      }, 800);

      setActiveIndex((prev) => {
        if (direction === "down") {
          return Math.min(featuresData.length - 1, prev + 1);
        } else {
          return Math.max(0, prev - 1);
        }
      });
    };

    const wheelHandler = (e) => {
      const rect = section.getBoundingClientRect();
      const isSticky = rect.top <= 1 && rect.top >= -1;

      if (isSticky) {
        e.preventDefault();
        if (e.deltaY > 0) handleAdvance("down");
        else if (e.deltaY < 0) handleAdvance("up");
      }
    };

    const touchStartHandler = (e) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const touchMoveHandler = (e) => {
      const rect = section.getBoundingClientRect();
      const isSticky = rect.top <= 1 && rect.top >= -1;

      if (isSticky) {
        e.preventDefault();
        const touchCurrentY = e.touches[0].clientY;
        const deltaY = touchStartY.current - touchCurrentY;

        if (Math.abs(deltaY) > 50) {
          if (deltaY > 0) handleAdvance("down");
          else handleAdvance("up");
          touchStartY.current = touchCurrentY;
        }
      }
    };

    window.addEventListener("wheel", wheelHandler, { passive: false });
    window.addEventListener("touchstart", touchStartHandler, {
      passive: false,
    });
    window.addEventListener("touchmove", touchMoveHandler, { passive: false });

    return () => {
      window.removeEventListener("wheel", wheelHandler);
      window.removeEventListener("touchstart", touchStartHandler);
      window.removeEventListener("touchmove", touchMoveHandler);
    };
  }, []);

  const handlePrev = () => setActiveIndex((prev) => Math.max(0, prev - 1));
  const handleNext = () =>
    setActiveIndex((prev) => Math.min(featuresData.length - 1, prev + 1));
  const currentFeature = featuresData[activeIndex];

  return (
    <div className="bg-white">
      <section
        ref={sectionRef}
        className="sticky top-0 h-screen w-full bg-white flex flex-col justify-center overflow-hidden"
      >
        <div className="container mx-auto px-4 w-full">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* --- Left Column: Text Content --- */}
            <div className="md:col-span-3 text-center md:text-left order-3 md:order-1">
              <p className="text-blue-500 font-semibold mb-2">
                Feature No.{activeIndex + 1}
              </p>

              <div className="flex justify-between items-center mb-4">
                <h2 className="text-3xl font-bold text-gray-800 transition-all duration-300">
                  {currentFeature.title}
                </h2>
                <div className="flex items-center space-x-2 md:hidden">
                  <button
                    onClick={handlePrev}
                    disabled={activeIndex === 0}
                    className="p-2 border rounded-full text-gray-600 hover:bg-gray-100 disabled:opacity-50"
                    aria-label="Previous"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={activeIndex === featuresData.length - 1}
                    className="p-2 border rounded-full text-gray-600 hover:bg-gray-100 disabled:opacity-50"
                    aria-label="Next"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>

              <p className="text-gray-600 mb-8">{currentFeature.description}</p>

              <div className="hidden md:flex items-center justify-center md:justify-start space-x-4">
                <button
                  onClick={handlePrev}
                  disabled={activeIndex === 0}
                  className="p-2 border rounded-full text-gray-600 hover:bg-gray-100 disabled:opacity-50"
                  aria-label="Previous"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={handleNext}
                  disabled={activeIndex === featuresData.length - 1}
                  className="p-2 border rounded-full text-gray-600 hover:bg-gray-100 disabled:opacity-50"
                  aria-label="Next"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            {/* --- Center Column (iPhone) --- */}
            <div className="md:col-span-6 flex justify-center order-1 md:order-2">
              <div className="w-56 h-[450px] sm:w-64 sm:h-[512px] bg-gray-800 rounded-[40px] border-[10px] border-gray-800 shadow-2xl relative overflow-hidden flex-shrink-0">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-xl z-10"></div>
                <div
                  className="w-full h-full bg-blue-400 transition-all duration-500 ease-in-out"
                  style={{ background: currentFeature.content }}
                ></div>
              </div>
            </div>

            {/* --- Right Column: Feature List --- */}
            <div className="md:col-span-3 order-2 md:order-3">
              <div className="flex justify-center items-center space-x-3 md:hidden">
                {featuresData.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Go to feature ${index + 1}`}
                    className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                      activeIndex === index ? "bg-blue-500" : "bg-gray-300"
                    }`}
                  ></button>
                ))}
              </div>

              {/* --- Desktop-only vertical list --- */}
              <div className="hidden md:block space-y-1">
                <h3 className="text-lg font-bold text-gray-800 mb-4 text-left">
                  Feature Showcase
                </h3>
                {featuresData.map((feature, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className="w-full text-left p-2 rounded-lg relative transition-colors duration-300"
                  >
                    {activeIndex === index && (
                      <div className="absolute left-0 top-0 h-full w-1 bg-blue-500 rounded-r-full"></div>
                    )}
                    <p
                      className={`font-semibold text-sm ml-4 ${
                        activeIndex === index
                          ? "text-blue-500"
                          : "text-gray-700"
                      }`}
                    >
                      Feature {index + 1} :{" "}
                      <span className="font-normal text-gray-500">
                        {feature.title.split(" ")[0]}
                      </span>
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
