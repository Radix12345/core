import React, { useState, useEffect } from 'react';

// --- ICONS (Inline SVGs) ---
const Compass = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"></circle>
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
  </svg>
);

const Heart = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
  </svg>
);

const Zap = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
  </svg>
);

const Wind = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"></path>
  </svg>
);

const Anchor = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="5" r="3"></circle>
    <line x1="12" y1="22" x2="12" y2="8"></line>
    <path d="M5 12H2a10 10 0 0 0 20 0h-3"></path>
  </svg>
);

const ChevronRight = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

const ArrowRight = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const CheckCircle = ({ size=24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const XCircle = ({ size=24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="15" y1="9" x2="9" y2="15"></line>
    <line x1="9" y1="9" x2="15" y2="15"></line>
  </svg>
);

const RefreshCw = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="23 4 23 10 17 10"></polyline>
    <polyline points="1 20 1 14 7 14"></polyline>
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
  </svg>
);

// --- EXPANDED DATA STRUCTURE ---

const bookContent = {
  foundation: {
    title: "The Foundation",
    icon: <Anchor className="w-6 h-6" />,
    lessons: [
      {
        id: "f1",
        title: "Live As If Your Father Were Dead",
        content: "Many men live in the shadow of their fathers (or mothers), either trying to please them or rebel against them. To be free, you must love them, but cut the cord. You must be your own authority.",
        action: "Imagine your father has passed. How would your life choices change if you needed no one's approval?"
      },
      {
        id: "f2",
        title: "Stop Hoping for Completion",
        content: "You think, 'One day I'll handle this problem, and then I'll relax.' This is a delusion. Life is an ongoing creative challenge. The problems never end; your capacity to handle them just grows.",
        action: "Catch yourself saying 'I'll relax when...' and instead relax *now* amidst the chaos."
      },
      {
        id: "f3",
        title: "The 3 Stages of Man",
        content: "1. The Macho Jerk (Selfish). 2. The Sensitive Nice Guy (Pleases others, suppresses self). 3. The Superior Man (Sensitive but directional; loving but unshakeable). Most modern men are stuck in stage 2.",
        action: "Are you suppressing your truth to be 'nice'? That is regression, not evolution."
      },
      {
        id: "f4",
        title: "Lean Just Beyond Your Edge",
        content: "Growth happens at the boundary of fear. If you are comfortable, you are asleep. If you are overwhelmed, you are tense. Find the edge where you are slightly afraid, and lean in.",
        action: "Identify one fear you are avoiding today. Step 1% into it."
      }
    ]
  },
  purpose: {
    title: "Purpose & Work",
    icon: <Compass className="w-6 h-6" />,
    lessons: [
      {
        id: "p1",
        title: "Purpose Must Come First",
        content: "If you prioritize your relationship over your mission, you weaken yourself. She will feel it. She wants you to love her, but she wants your mission to be your god. If she is your god, she becomes your mother.",
        action: "Schedule your 'Mission Time' before you schedule your 'Date Time'."
      },
      {
        id: "p2",
        title: "Never Change Your Mind to Please Her",
        content: "If she challenges a decision and you change it just to avoid conflict, you lose her trust. If she offers wisdom that genuinely changes your perspective, change it. But never collapse your truth for peace.",
        action: "The next time she disagrees, pause. Only change if your internal compass agrees."
      },
      {
        id: "p3",
        title: "Money is Energy",
        content: "Don't view money as a static thing to hoard. View it as energy to facilitate your purpose. If you are drained by your work, you are leaking energy, no matter how much you earn.",
        action: "Is your work charging you or draining you?"
      }
    ]
  },
  women: {
    title: "Woman as Nature",
    icon: <Heart className="w-6 h-6" />,
    lessons: [
      {
        id: "w1",
        title: "She is Not a Problem to Solve",
        content: "The Feminine is like the ocean or the weather. You don't 'fix' a storm. You withstand it. When she is emotional, she doesn't want logic; she wants your unmoving presence and love.",
        action: "When she is upset, do not offer a solution. Offer a hug and deep breath."
      },
      {
        id: "w2",
        title: "The Constant Test",
        content: "She tests you to feel your strength. If you get angry, defensive, or collapse, she feels unsafe. If you stay loving and solid, she relaxes. The test is a gift: it shows you where you are weak.",
        action: "Treat her next complaint as a barometer for your own stability."
      },
      {
        id: "w3",
        title: "You Are Responsible for the Mood",
        content: "The Masculine impacts the mood; the Feminine reflects it. If the mood is stagnant, do not blame her. It is your job to cut through the stagnation with humor, love, or decisiveness.",
        action: "If the energy is heavy, do something physical or playful to break it."
      },
      {
        id: "w4",
        title: "She is the Oracle",
        content: "Her intuition feels things your logic misses. She can sense 'off' energy in people or places before you do. Respect her feelings as data, even if they aren't 'logical'.",
        action: "Ask her: 'What does your gut say about this?'"
      }
    ]
  },
  polarity: {
    title: "Polarity & Dark Side",
    icon: <Zap className="w-6 h-6" />,
    lessons: [
      {
        id: "pol1",
        title: "Choose Your Opposite",
        content: "If you want a feminine woman (radiant, emotional, flowing), you must inhabit the masculine (still, directive, solid). If you become soft/flowing, she must become hard/directive to balance the system.",
        action: "Are you forcing her to be the 'man' by being indecisive?"
      },
      {
        id: "pol2",
        title: "The Dark Masculine",
        content: "She doesn't just want the 'nice guy'. She wants the part of you that can ravish her. Not abuse, but the intense, loving desire that claims her. She wants to be 'taken' by your love.",
        action: "Be more assertive in your affection. Don't ask for a kiss; take her in your arms."
      },
      {
        id: "pol3",
        title: "Attraction is Inevitable",
        content: "You will be attracted to other women. This is the masculine responding to feminine radiance. Do not suppress it or shame it. Enjoy the energy, but channel it back into your purpose or your woman.",
        action: "Feel the energy of attraction, breathe it up your spine, and don't act on it unconsciously."
      }
    ]
  },
  sex: {
    title: "Sexual Mastery",
    icon: <Wind className="w-6 h-6" />,
    lessons: [
      {
        id: "s1",
        title: "Ejaculation is a Loss of Vitality",
        content: "For a man, frequent ejaculation depletes the drive to conquer the world. Learn to separate orgasm (whole body bliss) from ejaculation (release of seed).",
        action: "Stop release for 7 days and notice the increase in your drive."
      },
      {
        id: "s2",
        title: "Breathe the Energy",
        content: "When sexual energy builds, do not just release it. Pull it up the spine. Use the breath to move the pleasure from your genitals to your heart and head.",
        action: "Inhale deep, clench PC muscles, pull the feeling upward."
      },
      {
        id: "s3",
        title: "Soul Gazing",
        content: "Keep your eyes open during intimacy. Don't hide in fantasy. Look at her. Connect heart to heart, not just body to body.",
        action: "Try to maintain eye contact during the peak of intimacy."
      }
    ]
  }
};

const dailyQuotes = [
  "The world is not a problem to be solved; it is a mystery to be enjoyed.",
  "Your fear is the sharpest definition of your true self.",
  "You are always right, but you are not always effective.",
  "Never change your mind just to please a woman. But if she offers wisdom, change it immediately.",
  "A man's highest purpose is his priority, not his relationship.",
  "The feminine abundance is attracted to the masculine emptiness.",
  "Admit that you want to conquer the world. It’s okay.",
  "Your woman knows your weaknesses better than anybody. She is the oracle.",
  "Pain is the universe's way of telling you that you are making yourself a victim.",
  "The most erotic moment for a woman is feeling that you are Shiva, the divine masculine: unperturbable.",
  "Your purpose must be deeper than your relationship. If not, she will never trust you."
];

// --- COMPONENTS ---

const Header = ({ activeTab, setActiveTab }) => (
  <div className="fixed top-0 left-0 right-0 bg-slate-900 border-b border-slate-800 z-50 px-4 py-4 flex justify-between items-center shadow-lg">
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 bg-amber-600 rounded-sm flex items-center justify-center font-bold text-slate-900 shadow-[0_0_10px_rgba(217,119,6,0.5)]">
        C
      </div>
      <h1 className="text-xl font-bold tracking-wider text-slate-100 hidden sm:block">THE CORE</h1>
    </div>
    <div className="flex gap-4 text-xs font-bold tracking-widest text-slate-500 uppercase">
      <button onClick={() => setActiveTab('compass')} className={`transition-colors ${activeTab === 'compass' ? 'text-amber-500' : 'hover:text-slate-300'}`}>Compass</button>
      <button onClick={() => setActiveTab('codex')} className={`transition-colors ${activeTab === 'codex' ? 'text-amber-500' : 'hover:text-slate-300'}`}>Codex</button>
      <button onClick={() => setActiveTab('dojo')} className={`transition-colors ${activeTab === 'dojo' ? 'text-amber-500' : 'hover:text-slate-300'}`}>Dojo</button>
    </div>
  </div>
);

const CompassView = () => {
  const [redPill, setRedPill] = useState("");
  const [mission, setMission] = useState(() => {
    try { return localStorage.getItem('userMission') || "Identify your deepest purpose..."; } catch(e) { return "Identify your deepest purpose..."; }
  });
  const [isEditing, setIsEditing] = useState(false);
  const [completedLessons, setCompletedLessons] = useState(0);

  const generateRedPill = () => {
    // Collect all content: Quotes + Lessons for a huge pool of wisdom
    const allLessonContent = Object.values(bookContent).flatMap(cat => cat.lessons.map(l => l.content));
    const fullPool = [...dailyQuotes, ...allLessonContent];
    
    // Pick random
    const randomContent = fullPool[Math.floor(Math.random() * fullPool.length)];
    setRedPill(randomContent);
  };

  useEffect(() => {
    generateRedPill();
    try {
        const progress = JSON.parse(localStorage.getItem('coreProgress') || "[]");
        setCompletedLessons(progress.length);
    } catch(e) {}
  }, []);

  const saveMission = () => {
    try { localStorage.setItem('userMission', mission); } catch(e) {}
    setIsEditing(false);
  };

  const totalLessons = Object.values(bookContent).reduce((acc, cat) => acc + cat.lessons.length, 0);
  const progressPercent = Math.round((completedLessons / totalLessons) * 100);

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      {/* Daily Red Pill Card */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-xl border border-slate-700 shadow-xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
          <Compass size={120} />
        </div>
        
        <div className="flex justify-between items-start mb-4 relative z-10">
            <h2 className="text-amber-500 text-xs font-bold tracking-widest uppercase">Daily Red Pill</h2>
            <button 
                onClick={generateRedPill}
                className="text-slate-500 hover:text-amber-500 transition-colors p-1 hover:bg-slate-800 rounded-full"
                title="New Insight"
            >
                <RefreshCw size={18} />
            </button>
        </div>
        
        <p className="text-xl font-serif italic text-slate-200 leading-relaxed border-l-2 border-amber-600 pl-4 relative z-10 min-h-[80px]">
            "{redPill}"
        </p>
      </div>

      {/* Progress Bar */}
      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
         <div className="flex justify-between text-xs font-bold uppercase text-slate-500 mb-2">
             <span>Mastery Progress</span>
             <span className={progressPercent === 100 ? "text-amber-500" : ""}>{progressPercent}%</span>
         </div>
         <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
             <div className="h-full bg-amber-600 transition-all duration-1000" style={{width: `${progressPercent}%`}}></div>
         </div>
      </div>

      {/* Mission Editor */}
      <div className="space-y-2">
        <h2 className="text-slate-500 text-xs font-bold tracking-widest uppercase ml-1">Your Mission</h2>
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors">
          {isEditing ? (
            <div className="space-y-4">
              <textarea 
                className="w-full bg-slate-800 text-slate-200 p-4 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500 h-32 leading-relaxed"
                value={mission}
                onChange={(e) => setMission(e.target.value)}
                autoFocus
              />
              <button 
                onClick={saveMission}
                className="bg-amber-600 text-slate-900 px-6 py-3 rounded font-bold hover:bg-amber-500 transition-colors w-full uppercase tracking-wider text-sm"
              >
                Commit to Mission
              </button>
            </div>
          ) : (
            <div onClick={() => setIsEditing(true)} className="cursor-pointer group">
              <p className="text-lg text-slate-300 font-medium leading-relaxed group-hover:text-amber-100 transition-colors">
                {mission}
              </p>
              <div className="mt-4 flex items-center text-xs text-slate-500 group-hover:text-amber-500 transition-colors uppercase font-bold tracking-wider">
                <span>Refine</span>
                <ChevronRight size={14} />
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Quick Tip */}
      <div className="bg-blue-900/10 p-4 rounded-lg border border-blue-900/30 flex items-center gap-4">
         <div className="p-3 bg-blue-900/20 rounded-full text-blue-400">
             <Anchor size={20} />
         </div>
         <div>
             <h3 className="font-bold text-slate-200 text-sm uppercase tracking-wide">Stay Solid</h3>
             <p className="text-sm text-slate-400">The weather changes. The mountain does not.</p>
         </div>
      </div>
    </div>
  );
};

const CodexView = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [readLessons, setReadLessons] = useState([]);

  useEffect(() => {
    try {
        const saved = JSON.parse(localStorage.getItem('coreProgress') || "[]");
        setReadLessons(saved);
    } catch(e) {}
  }, []);

  const toggleLessonRead = (id) => {
      let newRead;
      if (readLessons.includes(id)) {
          newRead = readLessons.filter(l => l !== id);
      } else {
          newRead = [...readLessons, id];
      }
      setReadLessons(newRead);
      localStorage.setItem('coreProgress', JSON.stringify(newRead));
  };

  if (selectedCategory) {
    const categoryData = bookContent[selectedCategory];
    return (
      <div className="animate-fade-in pb-20">
        <button 
          onClick={() => setSelectedCategory(null)} 
          className="mb-6 flex items-center text-slate-400 hover:text-amber-500 transition-colors text-sm font-bold uppercase tracking-widest"
        >
          <ArrowRight className="rotate-180 mr-2" size={16} /> Library
        </button>
        
        <div className="flex items-center gap-4 mb-8">
            <div className="p-4 bg-slate-800 rounded-lg text-amber-500 shadow-lg border border-slate-700">
                {categoryData.icon}
            </div>
            <h2 className="text-2xl font-bold text-slate-100">{categoryData.title}</h2>
        </div>

        <div className="space-y-6">
          {categoryData.lessons.map((lesson) => {
            const isRead = readLessons.includes(lesson.id);
            return (
                <div key={lesson.id} className={`p-6 rounded-xl border shadow-lg transition-all ${isRead ? 'bg-slate-900 border-slate-800 opacity-75' : 'bg-slate-800 border-l-4 border-l-amber-600 border-y-slate-700 border-r-slate-700'}`}>
                <div className="flex justify-between items-start mb-2">
                    <h3 className={`text-lg font-bold ${isRead ? 'text-slate-400' : 'text-slate-100'}`}>{lesson.title}</h3>
                    <button onClick={() => toggleLessonRead(lesson.id)} className={`text-slate-500 hover:text-amber-500 transition-colors ${isRead ? 'text-green-500' : ''}`}>
                        {isRead ? <CheckCircle size={24} /> : <div className="w-6 h-6 rounded-full border-2 border-slate-600" />}
                    </button>
                </div>
                <p className="text-slate-400 mb-4 leading-relaxed text-sm">{lesson.content}</p>
                <div className={`p-3 rounded border ${isRead ? 'bg-slate-950/30 border-slate-800' : 'bg-slate-900/50 border-slate-700/50'}`}>
                    <span className="text-amber-500 text-xs font-bold uppercase block mb-1">Action</span>
                    <p className="text-slate-300 text-sm">{lesson.action}</p>
                </div>
                </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Calculate stats for category view
  const getProgress = (catKey) => {
      const lessons = bookContent[catKey].lessons;
      const readCount = lessons.filter(l => readLessons.includes(l.id)).length;
      return `${readCount}/${lessons.length}`;
  };

  return (
    <div className="grid grid-cols-1 gap-4 animate-fade-in pb-20">
      <h2 className="text-slate-500 text-xs font-bold tracking-widest uppercase mb-2">The Pillars</h2>
      {Object.keys(bookContent).map((key) => (
        <button
          key={key}
          onClick={() => setSelectedCategory(key)}
          className="bg-slate-800 p-6 rounded-xl flex items-center justify-between hover:bg-slate-750 transition-all border border-slate-800 hover:border-amber-500/50 group"
        >
          <div className="flex items-center gap-4">
            <div className="text-slate-400 group-hover:text-amber-500 transition-colors">
              {bookContent[key].icon}
            </div>
            <div className="text-left">
              <h3 className="text-lg font-bold text-slate-200 group-hover:text-white">{bookContent[key].title}</h3>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-bold mt-1">
                  {getProgress(key)} Completed
              </p>
            </div>
          </div>
          <ChevronRight className="text-slate-600 group-hover:text-amber-500" />
        </button>
      ))}
    </div>
  );
};

const DojoView = () => {
  const [activeTool, setActiveTool] = useState(null);

  // --- TOOLS ---

  const TestSimulator = () => {
    const [step, setStep] = useState('scenario');
    const [result, setResult] = useState(null);

    const scenario = {
      text: "You make a decision about where to go for dinner. She sighs and says, 'We always go there. You never ask me what I want.'",
      options: [
        { text: "Apologize immediately and ask her where she wants to go.", type: 'weak', outcome: "Collapse. You doubted your own leadership instantly. Now she has to lead." },
        { text: "Get annoyed. 'You said you didn't care five minutes ago!'", type: 'weak', outcome: "Defensive. You let her mood penetrate your calm. You are now fighting the weather." },
        { text: "Smile, kiss her forehead, and say, 'We are going here tonight. I'll take you somewhere special next week.'", type: 'strong', outcome: "Mastery. You heard her, you loved her, but you remained the captain of the ship." }
      ]
    };

    if (step === 'scenario') {
      return (
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h3 className="text-amber-500 text-sm font-bold uppercase mb-4 tracking-widest">Scenario: The Indecision Trap</h3>
            <p className="text-xl text-slate-200 mb-8 font-medium">"{scenario.text}"</p>
            <div className="space-y-3">
                {scenario.options.map((opt, i) => (
                    <button 
                        key={i}
                        onClick={() => { setResult(opt); setStep('result'); }}
                        className="w-full text-left p-4 bg-slate-900 hover:bg-slate-700 rounded-lg text-slate-300 border border-slate-800 hover:border-slate-600 transition-colors"
                    >
                        {opt.text}
                    </button>
                ))}
            </div>
        </div>
      );
    }
    return (
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 text-center animate-fade-in">
             <div className="flex justify-center mb-6">
                 {result.type === 'strong' ? <CheckCircle size={64} className="text-green-500" /> : <XCircle size={64} className="text-red-500" />}
             </div>
             <h3 className={`text-2xl font-bold mb-4 ${result.type === 'strong' ? 'text-green-400' : 'text-red-400'}`}>
                 {result.type === 'strong' ? 'Superior Response' : 'Polarity Lost'}
             </h3>
             <p className="text-slate-300 mb-8 leading-relaxed">{result.outcome}</p>
             <button onClick={() => {setStep('scenario'); setActiveTool(null);}} className="bg-slate-700 px-6 py-3 rounded text-white font-bold hover:bg-slate-600 w-full">Complete Training</button>
        </div>
    );
  };

  const BreathPacer = () => {
      const [phase, setPhase] = useState('Inhale');
      useEffect(() => {
          const interval = setInterval(() => {
              setPhase(p => p === 'Inhale' ? 'Hold' : (p === 'Hold' ? 'Exhale' : 'Inhale'));
          }, 4000); 
          return () => clearInterval(interval);
      }, []);

      return (
          <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 flex flex-col items-center justify-center min-h-[400px]">
              <div className="relative flex items-center justify-center">
                  <div className={`absolute w-48 h-48 rounded-full border-2 border-amber-500/30 transition-all duration-[4000ms] ${phase === 'Inhale' ? 'scale-110 opacity-100' : 'scale-90 opacity-50'}`}></div>
                  <div className={`w-32 h-32 rounded-full bg-amber-600 flex items-center justify-center shadow-[0_0_30px_rgba(217,119,6,0.6)] transition-all duration-[4000ms] ${phase === 'Inhale' ? 'scale-125' : (phase === 'Hold' ? 'scale-110' : 'scale-90 opacity-80')}`}>
                      <span className="text-xl font-bold text-slate-900 uppercase tracking-widest">{phase}</span>
                  </div>
              </div>
              
              <div className="mt-12 text-center space-y-2">
                  <h3 className="text-slate-200 font-bold uppercase tracking-widest text-sm">Transmutation Cycle</h3>
                  <p className="text-slate-400 text-sm max-w-xs mx-auto">
                    {phase === 'Inhale' && "Pull energy up from the base of the spine."}
                    {phase === 'Hold' && "Circulate energy in the brain and heart."}
                    {phase === 'Exhale' && "Relax the front of the body. Smile."}
                  </p>
              </div>
              <button onClick={() => setActiveTool(null)} className="mt-8 text-slate-500 hover:text-white text-xs uppercase font-bold tracking-widest">End Session</button>
          </div>
      )
  }

  const MoodShifter = () => {
      // Simple prompt generator for when the energy is stuck
      const shifts = [
          "Physically pick her up and spin her around. Growl playfully.",
          "Stop talking. Look deep into her eyes. Breathe slow.",
          "Leave the room for 5 minutes. Reset your own state. Return with purpose.",
          "Make a joke about how serious you are both being. Laugh at the absurdity."
      ];
      const [shift, setShift] = useState(shifts[0]);

      return (
          <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 text-center">
              <Heart className="w-12 h-12 text-pink-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-100 mb-2">Stagnant Energy?</h3>
              <p className="text-slate-400 mb-6 text-sm">The Masculine is responsible for breaking the stagnation. Try this:</p>
              <div className="bg-slate-900 p-6 rounded border border-slate-800 mb-6">
                  <p className="text-lg text-amber-500 font-medium">"{shift}"</p>
              </div>
              <button onClick={() => setShift(shifts[Math.floor(Math.random() * shifts.length)])} className="bg-slate-700 text-white px-6 py-2 rounded font-bold text-sm uppercase">
                  Give me another
              </button>
              <div className="mt-6">
                <button onClick={() => setActiveTool(null)} className="text-slate-500 text-xs font-bold uppercase">Back</button>
              </div>
          </div>
      );
  };

  if (activeTool === 'test') return <div className="animate-fade-in"><TestSimulator /></div>;
  if (activeTool === 'breath') return <div className="animate-fade-in"><BreathPacer /></div>;
  if (activeTool === 'mood') return <div className="animate-fade-in"><MoodShifter /></div>;

  return (
    <div className="grid grid-cols-1 gap-4 animate-fade-in pb-20">
        <h2 className="text-slate-500 text-xs font-bold tracking-widest uppercase mb-2">Training Ground</h2>
        
        <button onClick={() => setActiveTool('test')} className="bg-gradient-to-r from-slate-800 to-slate-900 p-6 rounded-xl border border-slate-800 flex items-center justify-between hover:border-amber-500/30 group transition-all">
            <div className="flex items-center gap-4">
                <div className="bg-red-900/20 p-3 rounded text-red-500 group-hover:bg-red-900/40 transition-colors"><Zap size={24} /></div>
                <div className="text-left">
                    <h3 className="font-bold text-slate-200">Test Simulator</h3>
                    <p className="text-xs text-slate-500 uppercase tracking-wider mt-1">Emotional Regulation</p>
                </div>
            </div>
            <ChevronRight className="text-slate-600 group-hover:text-amber-500" />
        </button>

        <button onClick={() => setActiveTool('breath')} className="bg-gradient-to-r from-slate-800 to-slate-900 p-6 rounded-xl border border-slate-800 flex items-center justify-between hover:border-amber-500/30 group transition-all">
            <div className="flex items-center gap-4">
                <div className="bg-blue-900/20 p-3 rounded text-blue-500 group-hover:bg-blue-900/40 transition-colors"><Wind size={24} /></div>
                <div className="text-left">
                    <h3 className="font-bold text-slate-200">Energy Breath</h3>
                    <p className="text-xs text-slate-500 uppercase tracking-wider mt-1">Sexual Transmutation</p>
                </div>
            </div>
            <ChevronRight className="text-slate-600 group-hover:text-amber-500" />
        </button>

        <button onClick={() => setActiveTool('mood')} className="bg-gradient-to-r from-slate-800 to-slate-900 p-6 rounded-xl border border-slate-800 flex items-center justify-between hover:border-amber-500/30 group transition-all">
            <div className="flex items-center gap-4">
                <div className="bg-pink-900/20 p-3 rounded text-pink-500 group-hover:bg-pink-900/40 transition-colors"><Heart size={24} /></div>
                <div className="text-left">
                    <h3 className="font-bold text-slate-200">Mood Breaker</h3>
                    <p className="text-xs text-slate-500 uppercase tracking-wider mt-1">Stagnation Killer</p>
                </div>
            </div>
            <ChevronRight className="text-slate-600 group-hover:text-amber-500" />
        </button>
    </div>
  );
};

const App = () => {
  const [activeTab, setActiveTab] = useState('compass');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-amber-500 selection:text-slate-900">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="pt-24 px-4 max-w-md mx-auto">
        {activeTab === 'compass' && <CompassView />}
        {activeTab === 'codex' && <CodexView />}
        {activeTab === 'dojo' && <DojoView />}
      </main>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default App;