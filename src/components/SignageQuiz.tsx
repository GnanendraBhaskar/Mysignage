import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Award, Activity, FileText, ChevronRight, Terminal } from 'lucide-react';

const ElysiumSignboardMockup = () => {
  return (
    <div className="relative w-full aspect-[4/3] sm:aspect-[1.2] md:aspect-[1.4] lg:aspect-[1.2] rounded-3xl overflow-hidden shadow-xl border border-zinc-150 bg-[#EADCC9]" id="elysium-sign-mockup">
      {/* Plaster architectural background image with leaf shadows */}
      <img 
        src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800" 
        alt="Elysium Noosa Stucco Wall" 
        className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-90"
        referrerPolicy="no-referrer"
      />
      
      {/* Left-side visual architectural element (glass-tinted entry partition) */}
      <div className="absolute inset-y-0 left-0 w-[24%] bg-gradient-to-r from-zinc-900/80 to-zinc-950/70 border-r border-[#635543]/20 backdrop-blur-[2px] flex flex-col justify-between p-4 text-[7px] text-zinc-500 font-mono tracking-widest uppercase">
        <div className="opacity-40">SECTION 01A</div>
        <div className="opacity-30">CSI GENERAL</div>
      </div>

      {/* Main stucco signboard face */}
      <div className="absolute inset-y-0 left-[24%] right-0 p-4 sm:p-6 md:p-8 flex flex-col justify-center items-center text-center select-none">
        
        {/* Elysium Logo */}
        <div className="flex flex-col items-center mb-4 sm:mb-6">
          {/* Gold Stylized Y Logo */}
          <div className="text-[#C5A880] text-3xl sm:text-4xl lg:text-5xl font-serif font-light tracking-wide -mb-1 select-none">
            Y
          </div>
          
          {/* "ELYSIUM" title */}
          <h3 className="font-display text-sm sm:text-base lg:text-xl font-black uppercase text-[#BCA374] tracking-[0.25em] mt-1 select-none leading-none">
            ELYSIUM
          </h3>
          
          {/* "NOOSA" subtitle */}
          <p className="text-[7px] sm:text-[9px] font-mono text-[#D4AF37] tracking-[0.45em] font-medium uppercase mt-1 select-none mr-[-0.45em]">
            NOOSA
          </p>
        </div>

        {/* Directions Panel */}
        <div className="w-full max-w-[180px] sm:max-w-[220px] space-y-2.5 sm:space-y-3 font-sans text-left border-t border-[#C5A880]/20 pt-4">
          
          {/* Group 1: pointing left */}
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[10px] sm:text-xs font-extrabold text-[#7D6B54] tracking-wider">
              <span className="text-[#BCA374] font-serif text-[10px] sm:text-xs font-bold">&lsaquo;</span>
              <span>CHARIA</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] sm:text-xs font-extrabold text-[#7D6B54] tracking-wider">
              <span className="text-[#BCA374] font-serif text-[10px] sm:text-xs font-bold">&lsaquo;</span>
              <span>HASTINGS ST</span>
            </div>
          </div>

          <div className="h-[1px] bg-[#C5A880]/15 my-1"></div>

          {/* Group 2: pointing right */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[10px] sm:text-xs font-extrabold text-[#7D6B54] tracking-wider">
              <span>RIVIERA BAR</span>
              <span className="text-[#BCA374] font-serif text-[10px] sm:text-xs font-bold">&rsaquo;</span>
            </div>
            <div className="flex items-center justify-between text-[10px] sm:text-xs font-extrabold text-[#7D6B54] tracking-wider">
              <span>ELYSIUM SPA</span>
              <span className="text-[#BCA374] font-serif text-[10px] sm:text-xs font-bold">&rsaquo;</span>
            </div>
            <div className="flex items-center justify-between text-[10px] sm:text-xs font-extrabold text-[#7D6B54] tracking-wider">
              <span>NOOSA WHARF</span>
              <span className="text-[#BCA374] font-serif text-[10px] sm:text-xs font-bold">&rsaquo;</span>
            </div>
          </div>

        </div>

      </div>

      {/* Shadow overlay and leaf shadow visual highlights */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent pointer-events-none"></div>
      <div className="absolute top-2 right-4 text-[7px] text-[#817058]/40 font-mono tracking-widest font-bold">MONOLITH B4</div>
    </div>
  );
};

export default function SignageQuiz() {
  const [hasStarted, setHasStarted] = useState(false);
  const [step, setStep] = useState(1);
  const [industry, setIndustry] = useState(''); // 'education' or 'corporate'
  
  // Rating slider states (0-4 index mapping)
  const [streetAppealScore, setStreetAppealScore] = useState(2);
  const [streetAppealSlider, setStreetAppealSlider] = useState(50);

  const [conditionScore, setConditionScore] = useState(2);
  const [conditionSlider, setConditionSlider] = useState(50);

  const [brandingScore, setBrandingScore] = useState(2);
  const [valuesScore, setValuesScore] = useState(2);
  const [wayfindingScore, setWayfindingScore] = useState(2);
  const [directionalScore, setDirectionalScore] = useState(2);

  // Form states
  const [firstName, setFirstName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [emailInput, setEmailInput] = useState('');
  
  // Errors & Process indicators
  const [showSectorError, setShowSectorError] = useState(false);
  const [showFormError, setShowFormError] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);

  // Reset helper
  const handleReset = () => {
    setIndustry('');
    setStreetAppealScore(2);
    setStreetAppealSlider(50);
    setConditionScore(2);
    setConditionSlider(50);
    setBrandingScore(2);
    setValuesScore(2);
    setWayfindingScore(2);
    setDirectionalScore(2);
    setFirstName('');
    setCompanyName('');
    setEmailInput('');
    setShowSectorError(false);
    setShowFormError(false);
    setStep(1);
    setHasStarted(false);
  };

  // Intro Landing state
  if (!hasStarted) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center text-left py-4" id="signage-assessment-quiz-intro-section">
        {/* Left column */}
        <div className="lg:col-span-12 xl:col-span-7 space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-[2.5px] bg-[#E05A2B]"></div>
            <span className="text-[#E05A2B] font-mono text-[10px] md:text-xs uppercase tracking-widest font-black">
              SIGNAGE ASSESSMENT QUIZ
            </span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl lg:text-6.5xl font-black uppercase text-zinc-900 tracking-tight leading-none mt-2">
            DO YOUR SIGNS <br className="hidden sm:inline" />
            NEED A <span className="text-[#E05A2B]">REFRESH?</span>
          </h2>

          <p className="text-xs sm:text-sm text-zinc-650 font-sans leading-relaxed max-w-2xl">
            Before you start this quiz, take a moment to visit your organisation but consider the impression it leaves on new visitors. What is your initial impression? Is it easy to find your way around? By completing this quiz, we will help you determine whether your signs need a refresh. For the most accurate assessment, view your signage as if you were seeing it for the first time.
          </p>

          <div className="pt-2">
            <button
              onClick={() => setHasStarted(true)}
              className="group bg-[#E05A2B] hover:bg-[#c84c20] text-white font-mono text-xs sm:text-sm uppercase tracking-wider py-4 px-8 font-black rounded-lg shadow-md hover:shadow-lg transition-all transform hover:translate-y-[-1px] flex items-center gap-2 cursor-pointer"
            >
              <span>START THE QUIZ</span>
              <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
            </button>
          </div>
        </div>

        {/* Right column (Visual Elysium signboard) */}
        <div className="hidden xl:block lg:col-span-5 w-full">
          <ElysiumSignboardMockup />
        </div>
      </div>
    );
  }

  // Linear Stages Config
  const STAGES = [
    { label: 'INDUSTRY', index: 1 },
    { label: 'STREET APPEAL', index: 2 },
    { label: 'CONDITION', index: 3 },
    { label: 'BRANDING', index: 4 },
    { label: 'VALUES', index: 5 },
    { label: 'WAYFINDING', index: 6 },
    { label: 'DIRECTIONAL', index: 7 }
  ];

  return (
    <div className="bg-white py-6 px-1 text-zinc-950 w-full" id="real-signage-audit-quiz-workflow">
      
      {/* 1. TOP STEPPER PROGRESS TIMELINE */}
      <div className="w-full max-w-4xl mx-auto my-6 px-4 select-none" id="quiz-custom-horizontal-stepper">
        <div className="flex items-center justify-between relative">
          {/* Base progress bar track */}
          <div className="absolute top-[13px] left-[3%] right-[3%] h-[1.5px] bg-zinc-200 z-0"></div>
          
          {/* Active progress track overlay */}
          <div 
            className="absolute top-[13px] left-[3%] h-[1.5px] bg-[#eb5b2c] z-0 transition-all duration-300" 
            style={{ width: `${Math.min(100, Math.max(0, ((Math.min(7, step) - 1) / 6) * 94))}%` }}
          ></div>

          {STAGES.map((stg, i) => {
            const isCompleted = step > stg.index;
            const isActive = step === stg.index;
            return (
              <div key={stg.label} className="flex flex-col items-center relative z-10 flex-1">
                {/* Node Box element mimicking progress indicators */}
                <button
                  type="button"
                  onClick={() => {
                    if (stg.index < step) {
                      setStep(stg.index);
                    }
                  }}
                  className={`w-[26px] h-[26px] rounded-sm flex items-center justify-center transition-all duration-300 text-xs font-bold leading-none select-none cursor-pointer ${
                    isCompleted 
                      ? 'bg-[#eb5b2c]/15 border border-[#eb5b2c] text-[#eb5b2c]' 
                      : isActive 
                        ? 'bg-[#eb5b2c] border border-[#eb5b2c] text-white shadow-sm scale-110' 
                        : 'bg-[#d8d8d8] border border-transparent text-zinc-500 hover:bg-zinc-300'
                  }`}
                  disabled={stg.index >= step}
                >
                  {isCompleted ? (
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  ) : (
                    <div className={`w-[8px] h-[8px] rounded-sm ${isActive ? 'bg-white' : 'bg-transparent'}`} />
                  )}
                </button>
                
                {/* Micro Label under the node */}
                <span 
                  className={`text-[8px] sm:text-[9px] font-mono font-black uppercase tracking-widest mt-2 block transition-all text-center leading-none ${
                    isActive 
                      ? 'text-[#eb5b2c]' 
                      : isCompleted 
                        ? 'text-[#eb5b2c]/75' 
                        : 'text-zinc-400'
                  }`}
                >
                  {stg.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. CHIEF CONTENT CARD FRAME */}
      <div className="w-full max-w-4xl mx-auto py-4 px-2 select-none text-center">
        
        {/* Step Indicator 1/7, 2/7... */}
        {step <= 7 && (
          <p className="text-zinc-400 font-sans text-xs sm:text-sm font-semibold tracking-wide mb-1 select-none">
            {step}/7
          </p>
        )}

        {/* STEP 1: INDUSTRY */}
        {step === 1 && (
          <div className="animate-fade-in space-y-6">
            <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight">
              Select your industry
            </h3>
            <p className="text-xs sm:text-sm text-zinc-650 max-w-xl mx-auto leading-relaxed">
              Choose the option that best matches your organisation so we can tailor the quiz to your needs.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 max-w-3xl mx-auto">
              
              {/* EDUCATION SELECTOR */}
              <button
                type="button"
                onClick={() => {
                  setIndustry('education');
                  setShowSectorError(false);
                }}
                className={`group flex flex-col items-center bg-white rounded-sm overflow-hidden border p-3 cursor-pointer text-center transition-all ${
                  industry === 'education' 
                    ? 'border-2 border-[#eb5b2c] shadow-md bg-zinc-50/40 scale-[1.01]' 
                    : 'border-zinc-200 hover:border-zinc-350 bg-white'
                }`}
              >
                <div className="relative w-full aspect-[4/3] rounded-sm overflow-hidden mb-3">
                  <img 
                    src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800"
                    alt="Education Pylon"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className={`font-sans text-xs sm:text-sm font-extrabold tracking-widest mt-1 mb-1 ${
                  industry === 'education' ? 'text-[#eb5b2c]' : 'text-zinc-500'
                }`}>
                  EDUCATION
                </span>
              </button>

              {/* CORPORATE SELECTOR */}
              <button
                type="button"
                onClick={() => {
                  setIndustry('corporate');
                  setShowSectorError(false);
                }}
                className={`group flex flex-col items-center bg-white rounded-sm overflow-hidden border p-3 cursor-pointer text-center transition-all ${
                  industry === 'corporate' 
                    ? 'border-2 border-[#eb5b2c] shadow-md bg-zinc-50/40 scale-[1.01]' 
                    : 'border-zinc-200 hover:border-zinc-350 bg-white'
                }`}
              >
                <div className="relative w-full aspect-[4/3] rounded-sm overflow-hidden mb-3">
                  <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800"
                    alt="Corporate Facade"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className={`font-sans text-xs sm:text-sm font-extrabold tracking-widest mt-1 mb-1 ${
                  industry === 'corporate' ? 'text-[#eb5b2c]' : 'text-zinc-500'
                }`}>
                  CORPORATE
                </span>
              </button>

            </div>

            <div className="pt-6 max-w-3xl mx-auto">
              {showSectorError && (
                <p className="text-[#eb5b2c] font-sans font-bold text-xs sm:text-sm mb-4" id="quiz-warn-msg">
                  Please select a pathway to continue.
                </p>
              )}

              <button
                type="button"
                onClick={() => {
                  if (!industry) {
                    setShowSectorError(true);
                  } else {
                    setShowSectorError(false);
                    setStep(2);
                  }
                }}
                className="font-mono text-xs sm:text-sm uppercase tracking-widest font-black py-4 px-8 border border-[#eb5b2c] text-[#eb5b2c] hover:bg-[#eb5b2c] hover:text-white transition-all w-full text-center cursor-pointer rounded-sm"
              >
                NEXT QUESTION &rarr;
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: STREET APPEAL */}
        {step === 2 && (
          <div className="animate-fade-in space-y-6 max-w-3xl mx-auto">
            <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight">
              How does your organisation's signage appear to first-time visitors?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-650 max-w-xl mx-auto leading-relaxed">
              Try to view your signage as if it is the first time you are seeing it.
            </p>

            {/* Draggable Before-After image block */}
            <div className="relative w-full aspect-[16/10] sm:aspect-[1.8] rounded-xl overflow-hidden border border-zinc-200 shadow-sm select-none">
              {/* Before state (neglected) */}
              <img 
                src="https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=800" 
                alt="Worn Site Signage" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              
              {/* After state (pristine) clipped dynamically */}
              <div 
                className="absolute inset-0 z-10 overflow-hidden" 
                style={{ clipPath: `inset(0 0 0 ${streetAppealSlider}%)` }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800" 
                  alt="Premium Signage Site" 
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  style={{ width: '100%', height: '100%' }}
                />
              </div>

              {/* Badges */}
              <div className="absolute bottom-4 left-4 z-20 bg-black/60 backdrop-blur-sm text-white px-3 py-1 text-[9px] sm:text-[10px] font-mono tracking-wider uppercase rounded-sm font-bold leading-none select-none">
                UNCLEAR
              </div>
              <div className="absolute bottom-4 right-4 z-20 bg-black/60 backdrop-blur-sm text-white px-3 py-1 text-[9px] sm:text-[10px] font-mono tracking-wider uppercase rounded-sm font-bold leading-none select-none">
                CLEAR
              </div>

              {/* Slider Handle overlay */}
              <div 
                className="absolute top-0 bottom-0 w-[1.5px] bg-[#eb5b2c] z-20 pointer-events-none"
                style={{ left: `${streetAppealSlider}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-sm border-2 border-[#eb5b2c] bg-white/70 backdrop-blur-md flex items-center justify-center shadow-lg pointer-events-none z-20">
                  <span className="text-[#eb5b2c] text-xs font-bold leading-none select-none">&lsaquo;&rsaquo;</span>
                </div>
              </div>

              {/* Transparent background input to capture mouse / touch slider */}
              <input 
                type="range"
                min="0"
                max="100"
                value={streetAppealSlider}
                onChange={(e) => setStreetAppealSlider(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                aria-label="Street appeal slider"
              />
            </div>

            {/* 5-points rating selector */}
            <div className="pt-2">
              <RatingControl val={streetAppealScore} onChange={setStreetAppealScore} />
            </div>

            {/* Back & Next Navigation buttons */}
            <div className="pt-4 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="border border-zinc-300 text-zinc-600 hover:bg-zinc-50 transition-all font-mono font-bold py-3.5 px-6 text-xs uppercase cursor-pointer rounded-sm"
              >
                &larr; BACK
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="flex-1 bg-[#eb5b2c] text-white hover:bg-[#d64a1d] transition-all font-mono font-black py-4 px-6 text-xs tracking-wider uppercase text-center cursor-pointer rounded-sm shadow-md"
              >
                NEXT &rarr;
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: CONDITION */}
        {step === 3 && (
          <div className="animate-fade-in space-y-6 max-w-3xl mx-auto">
            <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight">
              What is the current condition of your organisation's signage?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-650 max-w-xl mx-auto leading-relaxed">
              Is it faded, damaged, leaning or peeling?
            </p>

            {/* Draggable Before-After Condition image block */}
            <div className="relative w-full aspect-[16/10] sm:aspect-[1.8] rounded-xl overflow-hidden border border-zinc-200 shadow-sm select-none">
              {/* Before state (worn out) */}
              <img 
                src="https://images.unsplash.com/photo-1604147706283-d7119b5b822c?q=80&w=800" 
                alt="Worn / mossy sign" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              
              {/* After state (restored) clipped dynamically */}
              <div 
                className="absolute inset-0 z-10 overflow-hidden" 
                style={{ clipPath: `inset(0 0 0 ${conditionSlider}%)` }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" 
                  alt="Restored signage" 
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  style={{ width: '100%', height: '100%' }}
                />
              </div>

              {/* Badges */}
              <div className="absolute bottom-4 left-4 z-20 bg-black/60 backdrop-blur-sm text-white px-3 py-1 text-[9px] sm:text-[10px] font-mono tracking-wider uppercase rounded-sm font-bold leading-none select-none">
                WORN
              </div>
              <div className="absolute bottom-4 right-4 z-20 bg-black/60 backdrop-blur-sm text-white px-3 py-1 text-[9px] sm:text-[10px] font-mono tracking-wider uppercase rounded-sm font-bold leading-none select-none">
                WELL-MAINTAINED
              </div>

              {/* Slider Handle divider */}
              <div 
                className="absolute top-0 bottom-0 w-[1.5px] bg-[#eb5b2c] z-20 pointer-events-none"
                style={{ left: `${conditionSlider}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-sm border-2 border-[#eb5b2c] bg-white/70 backdrop-blur-md flex items-center justify-center shadow-lg pointer-events-none z-20">
                  <span className="text-[#eb5b2c] text-xs font-bold leading-none select-none">&lsaquo;&rsaquo;</span>
                </div>
              </div>

              {/* Draggable overlay input range */}
              <input 
                type="range"
                min="0"
                max="100"
                value={conditionSlider}
                onChange={(e) => setConditionSlider(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                aria-label="Condition slider"
              />
            </div>

            {/* 5-points condition rating selector */}
            <div className="pt-2">
              <RatingControl val={conditionScore} onChange={setConditionScore} />
            </div>

            {/* Back & Next Navigation buttons */}
            <div className="pt-4 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="border border-zinc-300 text-zinc-600 hover:bg-zinc-50 transition-all font-mono font-bold py-3.5 px-6 text-xs uppercase cursor-pointer rounded-sm"
              >
                &larr; BACK
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="flex-1 bg-[#eb5b2c] text-white hover:bg-[#d64a1d] transition-all font-mono font-black py-4 px-6 text-xs tracking-wider uppercase text-center cursor-pointer rounded-sm shadow-md"
              >
                NEXT &rarr;
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: BRANDING */}
        {step === 4 && (
          <div className="animate-fade-in space-y-6 max-w-3xl mx-auto">
            <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight">
              How clear and consistent is your organisation's branding?
            </h3>

            {/* Single clean brand layout image card */}
            <div className="relative w-full aspect-[16/10] sm:aspect-[1.8] rounded-xl overflow-hidden border border-zinc-200 shadow-sm select-none">
              <img 
                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800" 
                alt="Consistent Branding Compound" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 z-20 bg-black/60 backdrop-blur-sm text-white px-3 py-1 text-[9px] sm:text-[10px] font-mono tracking-wider uppercase rounded-sm font-bold leading-none select-none">
                CLEAR & CONSISTENT
              </div>
            </div>

            {/* 5-points branding rating selector */}
            <div className="pt-2">
              <RatingControl val={brandingScore} onChange={setBrandingScore} />
            </div>

            {/* Back & Next Navigation buttons */}
            <div className="pt-4 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="border border-zinc-300 text-zinc-600 hover:bg-zinc-50 transition-all font-mono font-bold py-3.5 px-6 text-xs uppercase cursor-pointer rounded-sm"
              >
                &larr; BACK
              </button>
              <button
                type="button"
                onClick={() => setStep(5)}
                className="flex-1 bg-[#eb5b2c] text-white hover:bg-[#d64a1d] transition-all font-mono font-black py-4 px-6 text-xs tracking-wider uppercase text-center cursor-pointer rounded-sm shadow-md"
              >
                NEXT &rarr;
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: VALUES */}
        {step === 5 && (
          <div className="animate-fade-in space-y-6 max-w-3xl mx-auto">
            <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight">
              How well are your values reinforced throughout your organisation?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-650 max-w-xl mx-auto leading-relaxed font-sans">
              Are your staff able to recall them easily?
            </p>

            {/* Single Lobby plaque values image card */}
            <div className="relative w-full aspect-[16/10] sm:aspect-[1.8] rounded-xl overflow-hidden border border-zinc-200 shadow-sm select-none">
              <img 
                src="https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&q=80&w=800" 
                alt="Values communication plaques" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 z-20 bg-black/60 backdrop-blur-sm text-white px-3 py-1 text-[9px] sm:text-[10px] font-mono tracking-wider uppercase rounded-sm font-bold leading-none select-none">
                CLEARLY COMMUNICATED
              </div>
            </div>

            {/* 5-points values rating selector */}
            <div className="pt-2">
              <RatingControl val={valuesScore} onChange={setValuesScore} />
            </div>

            {/* Back & Next Navigation buttons */}
            <div className="pt-4 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setStep(4)}
                className="border border-zinc-300 text-zinc-600 hover:bg-zinc-50 transition-all font-mono font-bold py-3.5 px-6 text-xs uppercase cursor-pointer rounded-sm"
              >
                &larr; BACK
              </button>
              <button
                type="button"
                onClick={() => setStep(6)}
                className="flex-1 bg-[#eb5b2c] text-white hover:bg-[#d64a1d] transition-all font-mono font-black py-4 px-6 text-xs tracking-wider uppercase text-center cursor-pointer rounded-sm shadow-md"
              >
                NEXT &rarr;
              </button>
            </div>
          </div>
        )}

        {/* STEP 6: WAYFINDING */}
        {step === 6 && (
          <div className="animate-fade-in space-y-6 max-w-3xl mx-auto">
            <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight">
              How easy is it for people to find their way around your organisation?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-650 max-w-xl mx-auto leading-relaxed font-sans">
              Do you get calls from visitors asking for specific directions?
            </p>

            {/* Single totem directional sign image card */}
            <div className="relative w-full aspect-[16/10] sm:aspect-[1.8] rounded-xl overflow-hidden border border-zinc-200 shadow-sm select-none">
              <img 
                src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=800" 
                alt="Outdoor pylon wayfinding totem guide" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 z-20 bg-black/60 backdrop-blur-sm text-white px-3 py-1 text-[9px] sm:text-[10px] font-mono tracking-wider uppercase rounded-sm font-bold leading-none select-none">
                EASY TO NAVIGATE
              </div>
            </div>

            {/* 5-points wayfinding rating selector */}
            <div className="pt-2">
              <RatingControl val={wayfindingScore} onChange={setWayfindingScore} />
            </div>

            {/* Back & Next Navigation buttons */}
            <div className="pt-4 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setStep(5)}
                className="border border-zinc-300 text-zinc-600 hover:bg-zinc-50 transition-all font-mono font-bold py-3.5 px-6 text-xs uppercase cursor-pointer rounded-sm"
              >
                &larr; BACK
              </button>
              <button
                type="button"
                onClick={() => setStep(7)}
                className="flex-1 bg-[#eb5b2c] text-white hover:bg-[#d64a1d] transition-all font-mono font-black py-4 px-6 text-xs tracking-wider uppercase text-center cursor-pointer rounded-sm shadow-md"
              >
                NEXT &rarr;
              </button>
            </div>
          </div>
        )}

        {/* STEP 7: DIRECTIONAL */}
        {step === 7 && (
          <div className="animate-fade-in space-y-6 max-w-3xl mx-auto">
            <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
              Once visitors have signed in to your office, how easy is it for them to navigate their way around?
            </h3>

            {/* Single interior hallway directions hanging sign image card */}
            <div className="relative w-full aspect-[16/10] sm:aspect-[1.8] rounded-xl overflow-hidden border border-zinc-200 shadow-sm select-none">
              <img 
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800" 
                alt="Interior medical/corridor hanging directory sign" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 z-20 bg-black/60 backdrop-blur-sm text-white px-3 py-1 text-[9px] sm:text-[10px] font-mono tracking-wider uppercase rounded-sm font-bold leading-none select-none">
                CLEARLY GUIDED
              </div>
            </div>

            {/* 5-points internal directional layout rating selector */}
            <div className="pt-2">
              <RatingControl val={directionalScore} onChange={setDirectionalScore} />
            </div>

            {/* Back & Finish Navigation buttons */}
            <div className="pt-4 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setStep(6)}
                className="border border-zinc-300 text-zinc-600 hover:bg-zinc-50 transition-all font-mono font-bold py-3.5 px-6 text-xs uppercase cursor-pointer rounded-sm"
              >
                &larr; BACK
              </button>
              <button
                type="button"
                onClick={() => {
                  // Jump to details-form entry state
                  setStep(8);
                }}
                className="flex-1 bg-[#eb5b2c] text-white hover:bg-[#d64a1d] transition-all font-mono font-black py-4 px-6 text-xs tracking-wider uppercase text-center cursor-pointer rounded-sm shadow-md"
              >
                FINISH QUIZ &rarr;
              </button>
            </div>
          </div>
        )}

        {/* STEP 8: CONTACT DATA FORM */}
        {step === 8 && (
          <div className="animate-fade-in space-y-6 max-w-md mx-auto py-4">
            
            <div className="text-center space-y-2">
              <h3 className="font-sans text-3xl font-extrabold text-zinc-900 uppercase tracking-tight">
                Get your results
              </h3>
              <p className="text-xs sm:text-sm text-zinc-650 max-w-sm mx-auto leading-relaxed">
                Enter your details below to get your results and next steps.
              </p>
            </div>

            {/* Interactive calculation form inputs */}
            <div className="space-y-4 text-left pt-2 font-sans">
              <div>
                <input 
                  type="text"
                  placeholder="First Name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full text-zinc-850 rounded-xs border border-zinc-300 bg-white px-4 py-3 placeholder-zinc-400 focus:border-[#eb5b2c] focus:outline-none focus:ring-1 focus:ring-[#eb5b2c]/20 text-xs sm:text-sm h-12 transition-all font-sans"
                />
              </div>

              <div>
                <input 
                  type="text"
                  placeholder="Company Name"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full text-zinc-850 rounded-xs border border-zinc-300 bg-white px-4 py-3 placeholder-zinc-400 focus:border-[#eb5b2c] focus:outline-none focus:ring-1 focus:ring-[#eb5b2c]/20 text-xs sm:text-sm h-12 transition-all font-sans"
                />
              </div>

              <div>
                <input 
                  type="email"
                  placeholder="Email*"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full text-zinc-850 rounded-xs border border-zinc-300 bg-white px-4 py-3 placeholder-zinc-400 focus:border-[#eb5b2c] focus:outline-none focus:ring-1 focus:ring-[#eb5b2c]/20 text-xs sm:text-sm h-12 transition-all font-sans"
                  required
                />
              </div>
            </div>

            {/* Action buttons & loading overlay */}
            <div className="pt-4 space-y-3">
              {showFormError && (
                <p className="text-[#eb5b2c] font-sans font-bold text-xs" id="quiz-form-error-msg">
                  Please provide your email address to unlock custom codes.
                </p>
              )}

              {isCalculating ? (
                <div className="py-2 text-center flex flex-col items-center justify-center gap-3">
                  <Activity className="h-8 w-8 text-[#eb5b2c] animate-spin" />
                  <p className="text-[11px] font-mono text-zinc-500 uppercase tracking-widest font-bold">
                    Tallying structural sightlines & access compliance...
                  </p>
                </div>
              ) : (
                <div className="flex gap-4">
                  {/* Back to Step 7 */}
                  <button
                    type="button"
                    onClick={() => setStep(7)}
                    className="border border-zinc-300 text-zinc-600 hover:bg-zinc-50 transition-all font-mono font-bold py-3.5 px-6 text-xs uppercase cursor-pointer rounded-sm"
                  >
                    &larr; BACK
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!emailInput || !emailInput.includes('@')) {
                        setShowFormError(true);
                      } else {
                        setShowFormError(false);
                        setIsCalculating(true);
                        setTimeout(() => {
                          setIsCalculating(false);
                          setStep(9); // Show strategic spec sheet results page
                        }, 1200);
                      }
                    }}
                    className="flex-1 bg-[#eb5b2c] text-white hover:bg-[#d64a1d] transition-all font-mono font-black py-3.5 px-6 text-xs tracking-wider uppercase text-center cursor-pointer rounded-sm shadow-md"
                  >
                    GET YOUR RESULTS &rarr;
                  </button>
                </div>
              )}
            </div>

          </div>
        )}

        {/* STEP 9: STRATEGY INSIGHT RESULTS SHOWCASE */}
        {step === 9 && (
          <div className="animate-fade-in text-left space-y-6 max-w-3xl mx-auto py-2">
            
            {/* Success title header banner */}
            <div className="p-6 bg-[#eb5b2c]/5 border border-[#eb5b2c]/20 rounded-lg flex flex-col sm:flex-row items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-[#eb5b2c] text-white flex items-center justify-center shrink-0 shadow-md">
                <Check className="h-6 w-6 stroke-[3]" />
              </div>
              <div className="text-center sm:text-left space-y-0.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#eb5b2c] font-bold">
                  Assessment Completed Successfully
                </span>
                <h4 className="text-lg font-sans font-black uppercase text-zinc-900 tracking-tight leading-none">
                  Prepared for {firstName} at {companyName || 'Corporate Partner'}
                </h4>
              </div>
            </div>

            {/* Calculations metrics card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="quiz-calculated-matrix-row">
              
              {/* Score breakdown bar */}
              <div className="bg-zinc-50 border border-zinc-200 p-4 rounded-lg flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono text-zinc-400 uppercase font-bold block mb-1">
                    Signage Health Code
                  </span>
                  <p className="text-3xl font-sans font-black text-zinc-850 leading-none">
                    {Math.round(((streetAppealScore + conditionScore + brandingScore + valuesScore + wayfindingScore + directionalScore) / 24) * 100)}%
                  </p>
                </div>
                <div className="mt-3 text-[11px] text-zinc-500 font-sans leading-snug">
                  Based on rating averages for condition, orientation, wayfinding, and corporate visual clarity.
                </div>
              </div>

              {/* Strategy suite alignment */}
              <div className="bg-zinc-50 border border-zinc-200 p-4 rounded-lg flex flex-col justify-between md:col-span-2">
                <div>
                  <span className="text-[10px] font-mono text-[#eb5b2c] uppercase font-bold block mb-1">
                    System Recommendation Matches
                  </span>
                  <p className="text-base font-sans font-extrabold text-zinc-900 leading-tight">
                    {industry === 'education' 
                      ? 'Campus Monolithic Wayfinding and Digital Framework' 
                      : 'Corporate Elite Architectural Prestige Suite'}
                  </p>
                </div>
                <div className="mt-3 text-[11px] text-zinc-500 leading-snug font-sans">
                  {industry === 'education' 
                    ? 'Engineered to guide student directories safely, incorporating AS1170.2 double-column concrete pylon monuments and high-contrast wayfinding monoliths.' 
                    : 'A sleek collection highlighting warm LED-backlit brushed titanium lettering and strict disability AS1428.1 compliance.'}
                </div>
              </div>

            </div>

            {/* Target module list panel */}
            <div className="border border-zinc-200 p-5 rounded-lg space-y-3 font-sans">
              <span className="text-[10px] font-mono text-zinc-400 uppercase font-bold block">
                Targeted architectural assets to deploy
              </span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {industry === 'education' ? (
                  <>
                    <div className="flex items-center gap-2 text-xs text-zinc-700">
                      <div className="h-2 w-2 rounded-full bg-[#eb5b2c]" />
                      <span>Double-Column Concrete Pylons (AS1170)</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-zinc-700">
                      <div className="h-2 w-2 rounded-full bg-[#eb5b2c]" />
                      <span>Campus Zone Wayfinding Monoliths</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-zinc-700">
                      <div className="h-2 w-2 rounded-full bg-[#eb5b2c]" />
                      <span>Bright Digital LED Bulletin Interfaces</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-zinc-700">
                      <div className="h-2 w-2 rounded-full bg-[#eb5b2c]" />
                      <span>School Gate Identification Monuments</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-2 text-xs text-zinc-700">
                      <div className="h-2 w-2 rounded-full bg-[#eb5b2c]" />
                      <span>Warm Backlit Brushed Titanium Lettering</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-zinc-700">
                      <div className="h-2 w-2 rounded-full bg-[#eb5b2c]" />
                      <span>AS1428.1 Disability Raising-Tactile Panels</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-zinc-700">
                      <div className="h-2 w-2 rounded-full bg-[#eb5b2c]" />
                      <span>Laser-Etched Frosted Lobby Dividers</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-zinc-700">
                      <div className="h-2 w-2 rounded-full bg-[#eb5b2c]" />
                      <span>Corridor Hanging Directory Signs</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Compliance box cards */}
            <div className="border border-zinc-200 p-5 rounded-lg space-y-2 font-sans bg-zinc-50/50">
              <span className="text-[10px] font-mono text-zinc-400 uppercase font-bold block">
                Australian safety & access compliance codes
              </span>
              <div className="space-y-1.5 pt-1">
                <div className="flex items-start gap-2 text-[11px] text-zinc-650">
                  <span className="text-emerald-600 font-extrabold">&bull;</span>
                  <span>AS1428.1 Braille/raised tactile layout restricted guidelines</span>
                </div>
                <div className="flex items-start gap-2 text-[11px] text-zinc-650">
                  <span className="text-emerald-600 font-extrabold">&bull;</span>
                  <span>AS1170.2 Heavy wind pylon building safety codes</span>
                </div>
                <div className="flex items-start gap-2 text-[11px] text-zinc-650">
                  <span className="text-emerald-600 font-extrabold">&bull;</span>
                  <span>AS5637 Indoor polymer wall/barrier fire retardant limits</span>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="rounded-sm border border-zinc-300 py-3 px-6 text-xs font-mono font-bold text-zinc-600 hover:bg-zinc-50 transition-all uppercase cursor-pointer"
              >
                Reset Assessment
              </button>
              
              <button
                type="button"
                onClick={() => {
                  window.print();
                }}
                className="flex shadow-md flex-1 justify-center items-center gap-2 rounded-sm bg-[#eb5b2c] py-3 text-xs font-mono font-black text-white hover:bg-[#d64a1d] transition-all uppercase cursor-pointer"
              >
                <FileText className="h-4 w-4" />
                Print / Save Blueprint PDF
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

// --------------------------------------------------------------------------------------
// HELPER INTERNAL COMMODITY COMPONENTS
// --------------------------------------------------------------------------------------

// 1. RatingControl renders the 5-point rating track with a square thumb
const RatingControl = ({ val, onChange }: { val: number; onChange: (v: number) => void }) => {
  const ratings = ['Very poor', 'Poor', 'Average', 'Good', 'Very good'];
  return (
    <div className="w-full max-w-2xl mx-auto py-3 px-1" id="quiz-rating-control-composite">
      {/* Labels row */}
      <div className="flex justify-between items-center mb-2.5">
        {ratings.map((label, i) => (
          <button
            type="button"
            key={label}
            onClick={() => onChange(i)}
            className={`flex-1 text-center font-sans transition-all text-[11px] sm:text-[12px] tracking-wide cursor-pointer ${
              val === i ? 'text-zinc-900 font-extrabold underline decoration-[#eb5b2c] decoration-2' : 'text-zinc-400 hover:text-zinc-600 font-medium'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Styled rating track line slider bar */}
      <div className="relative w-full h-[6px] bg-zinc-200 rounded-full flex items-center select-none">
        
        {/* Track Line Highlight up to selected index */}
        <div 
          className="absolute top-0 left-0 h-full bg-[#eb5b2c]/30 rounded-full transition-all duration-300"
          style={{ width: `${(val / 4) * 100}%` }}
        />

        {/* Square indicator thumb slider handle */}
        <div 
          className="absolute w-[20px] h-[20px] bg-[#d3d3d3] border border-zinc-400 shadow-sm rounded-sm transition-all duration-300 transform -translate-x-1/2 flex items-center justify-center cursor-ew-resize hover:bg-zinc-350 active:scale-95 z-20"
          style={{ left: `${(val / 4) * 100}%` }}
        >
          {/* Subtle inside vertical line decor */}
          <div className="w-1 h-3 bg-zinc-400 rounded-xs"></div>
        </div>

        {/* Transparent native range slider mapping to 5 index stops */}
        <input 
          type="range"
          min="0"
          max="4"
          step="1"
          value={val}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30"
          aria-label="Rating slider track"
        />
      </div>
    </div>
  );
};
