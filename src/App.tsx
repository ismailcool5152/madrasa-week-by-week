/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  Circle, 
  Calendar, 
  Bell, 
  BookMarked,
  UserCheck, 
  Sparkles, 
  Clock, 
  ChevronRight, 
  TrendingUp, 
  RotateCcw, 
  HelpCircle, 
  Send, 
  Award, 
  Heart,
  ExternalLink,
  Info
} from 'lucide-react';
import { 
  fiqhLessons, 
  akhbarLessons, 
  adabLessons,
  weeklyPlanner, 
  WeeklyPlan, 
  IslamicSyllabusItem 
} from './data';

const getAdabLessonByTopic = (topic: string) => {
  const t = topic.toLowerCase();
  if (t.includes('trust') || t.includes('amanah')) return adabLessons.find(l => l.id === 'ad_amanah');
  if (t.includes('generosity') || t.includes('sakhawat')) return adabLessons.find(l => l.id === 'ad_sakhawat');
  if (t.includes('salam') || t.includes('salaam') || t.includes('relation') || t.includes('kindred')) return adabLessons.find(l => l.id === 'ad_rahmah');
  if (t.includes('rizq') || t.includes('sustenance') || t.includes('charity')) return adabLessons.find(l => l.id === 'ad_rizq');
  if (t.includes('mithaq') || t.includes('loyalty') || t.includes('covenant')) return adabLessons.find(l => l.id === 'ad_mithaq');
  if (t.includes('speech') || t.includes('silence') || t.includes('tongue')) return adabLessons.find(l => l.id === 'ad_speech');
  if (t.includes('adabt') || t.includes('qasida')) return adabLessons.find(l => l.id === 'q_adabt_nafsi');
  return null;
};

export default function App() {
  // --- STATE ---
  const [activeTerm, setActiveTerm] = useState<1 | 2>(1);
  const [selectedWeek, setSelectedWeek] = useState<number>(1);
  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>({});
  
  // Lesson view status
  const [selectedLesson, setSelectedLesson] = useState<IslamicSyllabusItem | null>(null);
  
  // Custom automated reminder state
  const [reminderEmail, setReminderEmail] = useState('ismailcool5152@gmail.com');
  const [reminderChannel, setReminderPlatform] = useState<'email' | 'telegram'>('email');
  const [reminderActive, setReminderActive] = useState(true);
  const [reminderTime, setReminderTime] = useState('16:30');
  const [simulatedNotifications, setSimulatedNotifications] = useState<Array<{ id: string; text: string; time: string }>>([]);
  
  // Revision Trivia state
  const [quizScore, setQuizScore] = useState(0);
  const [quizCount, setQuizCount] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [streakCount, setStreakCount] = useState(1);

  // --- TRIVIA DATABASE MATCHES SYLLABUS ---
  const quizQuestions = [
    {
      question: "In Fiqh, what counts as 'Khushu' in Salat?",
      options: [
        "Praying as quickly as possible to save time",
        "Keeping the gaze strictly focused on the place of prostration (موضع السجود)",
        "Speaking loudly to make sure others hear your recitation",
        "Translating the Arabic verses internally during Sajdah only"
      ],
      correct: "Keeping the gaze strictly focused on the place of prostration (موضع السجود)",
      rationale: "Aligns with Fiqh Lesson 4 - Ayat of Khushu (Surah al-Mu'minun, v. 2)."
    },
    {
      question: "What is the correct Tartib (sequence) of performing Ghusl according to Islamic Fiqh?",
      options: [
        "Wash legs first, then head, followed by the arms",
        "Wash head & neck, then the right side of the body, then the left side of the body",
        "Purify torso, followed by hands, and lastly hair rinsing",
        "Any random order as long as water touches all body skin"
      ],
      correct: "Wash head & neck, then the right side of the body, then the left side of the body",
      rationale: "Aligns with the standard purification protocols detailed under Ghusl (Lesson 2)."
    },
    {
      question: "Which battle represents the heroic event where Maulana Ali (A.S.) slept on the Prophet's bed (Fida)?",
      options: [
        "The Conquest of Makkah",
        "The historical Migration (Hijrah) from Makkah to Madinah",
        "The Expedition of Tabuk",
        "The Battle of Uhud"
      ],
      correct: "The historical Migration (Hijrah) from Makkah to Madinah",
      rationale: "As detailed under Akhbar Lesson 1 (Surah Al-Baqarah, v. 207)."
    },
    {
      question: "Which companion traveled extensively to seek direct truth and attained the status of 'from us, the Ahl al-Bayt'?",
      options: [
        "Abu Dharr al-Ghifari",
        "Maulana Salman al-Farsi (R.A.)",
        "Ammar ibn Yasir",
        "Miqdad ibn Aswad"
      ],
      correct: "Maulana Salman al-Farsi (R.A.)",
      rationale: "Aligns with Akhbar Lesson 8, highlighting Salman's high loyalty."
    },
    {
      question: "Why was the Battle of Uhud lesson correlated to the archers' placement?",
      options: [
        "Because it proves that wealth is more important than faith",
        "Because non-obedience to the Prophet's strategy caused the critical setback",
        "To illustrate how to shoot arrows properly",
        "To determine who the main commander was"
      ],
      correct: "Because non-obedience to the Prophet's strategy caused the critical setback",
      rationale: "Demonstrates that absolute adherence (Farmanbardari) is key to protecting communities."
    }
  ];

  // --- INITIALIZE FROM LOCAL STORAGE ---
  useEffect(() => {
    try {
      const storedTasks = localStorage.getItem('grade8_checked_tasks');
      if (storedTasks) {
        setCheckedTasks(JSON.parse(storedTasks));
      }
      const storedEmail = localStorage.getItem('grade8_reminder_email');
      if (storedEmail) {
        setReminderEmail(storedEmail);
      }
      const storedActive = localStorage.getItem('grade8_reminder_active');
      if (storedActive !== null) {
        setReminderActive(storedActive === 'true');
      }
      const storedStreak = localStorage.getItem('grade8_streak');
      if (storedStreak) {
        setStreakCount(parseInt(storedStreak));
      }
    } catch (e) {
      console.error("Local storage restoration failed:", e);
    }
  }, []);

  const saveTasks = (newTasks: Record<string, boolean>) => {
    setCheckedTasks(newTasks);
    localStorage.setItem('grade8_checked_tasks', JSON.stringify(newTasks));
  };

  // --- DERIVED PROGRESS VARIABLES ---
  const currentWeekPlan = weeklyPlanner.find(
    (p) => p.term === activeTerm && p.week === selectedWeek
  ) || weeklyPlanner[0];

  const taskKeysForWeek = [
    `term${activeTerm}-week${selectedWeek}-hq`, 
    `term${activeTerm}-week${selectedWeek}-ha`, 
    `term${activeTerm}-week${selectedWeek}-fq`, 
    `term${activeTerm}-week${selectedWeek}-ak`, 
    `term${activeTerm}-week${selectedWeek}-ad`, 
  ];

  const completedTasksInActiveWeek = taskKeysForWeek.filter((k) => checkedTasks[k]).length;
  const totalTasksInWeek = taskKeysForWeek.length;
  const completionPercentage = Math.round((completedTasksInActiveWeek / totalTasksInWeek) * 100);

  // Global calculations for the current Term
  const totalWeeksInTerm = 20;
  const termTasksCount = totalWeeksInTerm * 5; 
  const keysForTerm = Array.from({ length: 20 }).flatMap((_, idx) => {
    const w = idx + 1;
    return [
      `term${activeTerm}-week${w}-hq`,
      `term${activeTerm}-week${w}-ha`,
      `term${activeTerm}-week${w}-fq`,
      `term${activeTerm}-week${w}-ak`,
      `term${activeTerm}-week${w}-ad`,
    ];
  });
  const completedTasksInTerm = keysForTerm.filter((k) => checkedTasks[k]).length;
  const termProgressPercentage = Math.round((completedTasksInTerm / termTasksCount) * 100);

  // --- ACTIONS ---
  const toggleTask = (key: string) => {
    const updated = { ...checkedTasks, [key]: !checkedTasks[key] };
    saveTasks(updated);
    
    if (updated[key]) {
      const incremented = streakCount + 1;
      setStreakCount(incremented);
      localStorage.setItem('grade8_streak', incremented.toString());
      triggerAudioPulse();
    }
  };

  const triggerAudioPulse = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(587.33, audioCtx.currentTime); 
      gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.35);
      
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.35);
    } catch (e) {
      // Audio fallback
    }
  };

  const handleTestReminder = () => {
    if (!reminderEmail) {
      alert("Please provide an email or handle first!");
      return;
    }

    const messageText = `Assalamu Alaikum Talib! 🌟 Here are your Grade 8 targets for Week ${selectedWeek}: 📖 Quran Hifz: ${currentWeekPlan.hq.target} of ${currentWeekPlan.hq.title}. 🕋 Fiqh assignment: ${currentWeekPlan.fq.topic}. Stay constant in daily deeds!`;
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newAlert = {
      id: Math.random().toString(36).substr(2, 9),
      text: messageText,
      time: timestamp
    };

    setSimulatedNotifications((prev) => [newAlert, ...prev].slice(0, 3));
    triggerAudioPulse();

    if ("Notification" in window) {
      Notification.requestPermission().then((permission) => {
        if (permission === "granted") {
          new Notification("Grade 8 Progress Reminder 🕌", {
            body: `Week ${selectedWeek} targets: ${currentWeekPlan.hq.title} ${currentWeekPlan.hq.target}.`,
            icon: "/icon.png"
          });
        }
      });
    }
  };

  const handleAnswerClick = (option: string) => {
    if (quizAnswered) return;
    setSelectedAnswer(option);
    setQuizAnswered(true);
    setQuizCount((c) => c + 1);
    
    if (option === quizQuestions[currentQuestionIdx].correct) {
      setQuizScore((s) => s + 1);
      triggerAudioPulse();
    }
  };

  const handleNextQuestion = () => {
    setSelectedAnswer(null);
    setQuizAnswered(false);
    setCurrentQuestionIdx((prev) => (prev + 1) % quizQuestions.length);
  };

  const handleSaveReminderSettings = () => {
    localStorage.setItem('grade8_reminder_email', reminderEmail);
    localStorage.setItem('grade8_reminder_active', reminderActive ? 'true' : 'false');
    
    const notification = {
      id: Math.random().toString(36).substr(2, 9),
      text: `Reminder preferences synchronized successfully at ${reminderTime} to ${reminderEmail}! ✅`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setSimulatedNotifications((prev) => [notification, ...prev]);
    triggerAudioPulse();
  };

  const handleResetProgress = () => {
    if (confirm("Are you sure you want to clear your learning checklist and start over?")) {
      setCheckedTasks({});
      localStorage.setItem('grade8_checked_tasks', JSON.stringify({}));
      setQuizScore(0);
      setQuizCount(0);
      setStreakCount(1);
      localStorage.setItem('grade8_streak', '1');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-slate-800 font-sans antialiased selection:bg-[#115E59]/10 selection:text-[#115E59]">
      
      {/* --- TOP EMBOSSED BAR (ARCHITECTURE HONESTENANCE BAR) --- */}
      <div className="bg-[#115E59] text-[#E0F2FE] text-[11px] px-4 py-2.5 flex flex-wrap justify-between items-center border-b border-emerald-950/20 font-mono tracking-tight shadow-sm">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 w-2 h-2 rounded-full bg-[#D97706] animate-pulse"></span>
          <span>AL-DARAJAT AL-THAMINAH (الدرجة الثامنة)</span>
          <span className="hidden md:inline text-teal-300/60 font-sans">|</span>
          <span className="hidden md:inline text-teal-200">ACADEMIC JOURNEY COMPANION</span>
        </div>
        <div className="flex items-center gap-4 text-[11px] text-teal-100/90 [unicode-bidi:isolate]">
          <span>Mithaq Loyalty Oath (ميثاق) Rulings Applied</span>
          <span>•</span>
          <span>School Year: 1447H / 2026</span>
          <span>•</span>
          <span className="text-[#FBBF24] font-medium font-sans">Jamea tus Saifiyah Reference</span>
        </div>
      </div>

      {/* --- HEADER --- */}
      <header className="relative bg-white border-b border-emerald-900/10 py-8 px-6 md:px-12 overflow-hidden shadow-xs">
        <div className="absolute inset-0 opacity-[0.015] pointer-events-none bg-[radial-gradient(#115e59_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 relative z-10">
          
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#115E59] to-[#0D9488] shadow-md flex items-center justify-center text-white font-mono text-2xl font-bold border-2 border-[#D97706]/40 select-none">
              <span className="text-[#FBBF24]">٨</span>
            </div>
            
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl md:text-3xl font-bold text-[#115E59] font-serif tracking-tight">
                  Al-Darajat al-Thaminah Syllabus Hub
                </h1>
                <span className="bg-[#D97706]/10 text-[#B45309] text-xs font-semibold px-2.5 py-0.5 rounded-full border border-[#D97706]/20">
                  Grade 8 Portal
                </span>
              </div>
              <p className="text-sm text-slate-500 mt-1 max-w-xl">
                Track your active tasks, explore Fiqh, Akhbar, and Adab lesson objectives, and manage automated email alerts to match weekly targets.
              </p>
            </div>
          </div>

          {/* Quick Stats Widget */}
          <div className="flex flex-wrap gap-4 w-full lg:w-auto mt-4 lg:mt-0 bg-[#FAF8F5] p-4 rounded-xl border border-slate-200/60">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-[#115E59]">
                <Clock className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="block text-[10px] text-slate-400 font-medium uppercase font-mono">Current streak</span>
                <span className="text-base font-bold text-[#B45309]">{streakCount} Days active 🔥</span>
              </div>
            </div>

            <div className="w-px bg-slate-200 hidden sm:block"></div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-500/10 text-amber-600">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] text-slate-400 font-medium uppercase font-mono">My Assessment Level</span>
                <span className="text-sm font-semibold text-slate-700">Level {Math.floor(quizScore / 3) + 1} ({quizScore} pts)</span>
              </div>
            </div>

            <div className="w-px bg-slate-200 hidden sm:block"></div>

            <button 
              onClick={handleResetProgress}
              title="Reset All checklist records to start term fresh" 
              className="p-2 rounded-lg hover:bg-red-500/5 text-slate-400 hover:text-red-500 transition-colors ml-auto md:ml-0"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

        </div>
      </header>

      {/* --- MAIN SPLIT CONTAINER --- */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* === COLUMN Left/Center (lg:col-span-8) - ACTIVE WEEK TRACKER & WORKSPACE === */}
        <section className="lg:col-span-8 flex flex-col gap-8">

          {/* 1. TERM & WEEK SELECTION PLATFORM */}
          <div className="bg-white rounded-2xl p-6 border border-emerald-900/5 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-6">
              <div>
                <h3 className="text-xs uppercase font-mono tracking-wider font-semibold text-slate-400">Step 1: Focus On Your Academic Term</h3>
                <span className="text-lg font-bold text-slate-800 font-serif">Curriculum Progression Timeline</span>
              </div>

              {/* Term Sliding Selection Buttons */}
              <div className="bg-[#FAF8F5] p-1 rounded-xl flex gap-1 border border-slate-200">
                <button
                  onClick={() => { setActiveTerm(1); setSelectedWeek(1); }}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-tight transition-all duration-300 ${
                    activeTerm === 1 
                      ? 'bg-[#115E59] text-white shadow-sm' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Term 1 (الفصل الأول)
                </button>
                <button
                  onClick={() => { setActiveTerm(2); setSelectedWeek(1); }}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-tight transition-all duration-300 ${
                    activeTerm === 2 
                      ? 'bg-[#115E59] text-white shadow-sm' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Term 2 (الفصل الثاني)
                </button>
              </div>
            </div>

            {/* Horizontal Grid of Weeks */}
            <div>
              <p className="text-xs font-semibold text-slate-500 mb-3 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                Select any week to review corresponding lesson assignments and workbook worksheets:
              </p>

              <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                {Array.from({ length: 20 }).map((_, index) => {
                  const wNum = index + 1;
                  const isSelected = selectedWeek === wNum;
                  
                  let accentStyle = "border-slate-200 text-slate-600 hover:bg-[#FAF8F5]";
                  if (wNum === 9) {
                    accentStyle = "border-amber-300 bg-amber-50/50 text-amber-700 hover:bg-amber-50"; 
                  } else if (wNum === 20) {
                    accentStyle = "border-rose-300 bg-rose-50/50 text-rose-700 hover:bg-rose-50"; 
                  }

                  if (isSelected) {
                    accentStyle = "bg-[#115E59] text-white border-[#115E59] shadow-sm font-bold";
                  }

                  return (
                    <button
                      key={wNum}
                      onClick={() => setSelectedWeek(wNum)}
                      className={`h-11 rounded-xl border text-xs font-medium transition-all flex flex-col justify-center items-center ${accentStyle}`}
                    >
                      <span className="text-[10px] uppercase font-mono opacity-80">W</span>
                      <span className="text-sm leading-tight">{wNum}</span>
                    </button>
                  );
                })}
              </div>

              {/* Term Global Progress Indicator */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#D97706]" />
                  <span className="text-xs text-slate-500 font-medium font-sans">
                    Term {activeTerm} Mastery: <strong className="text-slate-700">{completedTasksInTerm} / {termTasksCount}</strong> tasks successfully finished.
                  </span>
                </div>
                <div className="w-full sm:w-48 bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200">
                  <div 
                    className="bg-gradient-to-r from-[#D97706] to-[#115E59] h-full rounded-full transition-all duration-500"
                    style={{ width: `${termProgressPercentage}%` }}
                  ></div>
                </div>
              </div>

            </div>
          </div>

          {/* 2. SPECIFIC WEEK'S DETAILED SYLLABUS & CHECKLIST */}
          <div className="bg-white rounded-2xl border border-emerald-900/5 shadow-xs overflow-hidden">
            
            <div className="bg-[#FAF8F5] border-b border-slate-100 py-4 px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="bg-[#115E59] text-white text-[10px] font-bold font-mono px-3 py-1 rounded-full uppercase">
                  ACTIVE SCHEDULE
                </div>
                <span className="text-sm font-semibold text-[#115E59]">
                  Term {activeTerm} • Week {selectedWeek} Syllabus targets:
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium bg-white border border-slate-200 px-3 py-1 rounded-lg">
                <span className="inline-block w-2 bg-emerald-500 h-2 rounded-full animate-ping"></span>
                <span>Completed: <strong>{completionPercentage}%</strong></span>
              </div>
            </div>

            <div className="p-6 flex flex-col gap-6">

              <div className="flex flex-col gap-4">
                <h4 className="text-xs uppercase font-mono tracking-wider font-semibold text-slate-400">Weekly Tasks Board & Worksheets Checklist</h4>
                
                {/* Row 1: HQ - Hifz al-Quran */}
                <div className="group border border-slate-100 rounded-xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-teal-500/20 hover:bg-teal-50/10 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-teal-100 text-[#115E59] flex items-center justify-center font-bold font-serif shrink-0 mt-0.5">
                      HQ
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-bold text-slate-800">{currentWeekPlan.hq.title}</span>
                        <span className="bg-emerald-100/60 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase font-mono">
                          {currentWeekPlan.hq.target}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1 max-w-lg">{currentWeekPlan.hq.desc}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleTask(`term${activeTerm}-week${selectedWeek}-hq`)}
                    className={`w-full md:w-auto px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                      checkedTasks[`term${activeTerm}-week${selectedWeek}-hq`]
                        ? 'bg-emerald-500 text-white shadow-xs'
                        : 'bg-[#FAF8F5] text-slate-600 border border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {checkedTasks[`term${activeTerm}-week${selectedWeek}-hq`] ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        Done / Memorized!
                      </>
                    ) : (
                      <>
                        <Circle className="w-4 h-4 text-slate-400 shrink-0" />
                        Mark Completed
                      </>
                    )}
                  </button>
                </div>

                {/* Row 2: HA - Hifz al-Adiyyah / Tadrib */}
                <div className="group border border-slate-100 rounded-xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-teal-500/20 hover:bg-teal-50/10 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold font-serif shrink-0 mt-0.5">
                      HA
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-bold text-slate-800">{currentWeekPlan.ha.title}</span>
                        <span className="bg-amber-100/50 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded-md font-mono">
                          Recitation Practice
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1 max-w-lg">{currentWeekPlan.ha.desc}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleTask(`term${activeTerm}-week${selectedWeek}-ha`)}
                    className={`w-full md:w-auto px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                      checkedTasks[`term${activeTerm}-week${selectedWeek}-ha`]
                        ? 'bg-emerald-500 text-white shadow-xs'
                        : 'bg-[#FAF8F5] text-slate-600 border border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {checkedTasks[`term${activeTerm}-week${selectedWeek}-ha`] ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        Done / Memorized!
                      </>
                    ) : (
                      <>
                        <Circle className="w-4 h-4 text-slate-400 shrink-0" />
                        Mark Completed
                      </>
                    )}
                  </button>
                </div>

                {/* Row 3: FQ - Fiqh Lesson Reading */}
                <div className="group border border-slate-100 rounded-xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-teal-500/20 hover:bg-teal-50/10 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-purple-100 text-purple-800 flex items-center justify-center font-bold font-serif shrink-0 mt-0.5">
                      FQ
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-bold text-slate-800">{currentWeekPlan.fq.topic}</span>
                        {currentWeekPlan.fq.hasWb && (
                          <span className="bg-purple-100 text-purple-700 text-[9px] font-bold px-1.5 py-0.5 rounded-md">
                            Workbook Chores Included
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-1 max-w-lg">
                        Study lesson guidelines. Review related Fiqh objectives of knowledge and practice.
                      </p>
                      
                      <button 
                        onClick={() => {
                          const found = fiqhLessons.find(l => l.id === currentWeekPlan.fq.lessonId);
                          if (found) {
                            setSelectedLesson(found);
                            document.getElementById('encyclopaedia-section')?.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                        className="mt-2 text-xs font-semibold text-[#115E59] hover:underline flex items-center gap-1.5"
                      >
                        <BookMarked className="w-3.5 h-3.5" />
                        {"Inspect full lesson text, objectives & deeds →"}
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleTask(`term${activeTerm}-week${selectedWeek}-fq`)}
                    className={`w-full md:w-auto px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                      checkedTasks[`term${activeTerm}-week${selectedWeek}-fq`]
                        ? 'bg-emerald-500 text-white shadow-xs'
                        : 'bg-[#FAF8F5] text-slate-600 border border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {checkedTasks[`term${activeTerm}-week${selectedWeek}-fq`] ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        Read & Logged!
                      </>
                    ) : (
                      <>
                        <Circle className="w-4 h-4 text-slate-400 shrink-0" />
                        Mark Completed
                      </>
                    )}
                  </button>
                </div>

                {/* Row 4: AK - Akhbar Lesson */}
                <div className="group border border-slate-100 rounded-xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-teal-500/20 hover:bg-teal-50/10 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-800 flex items-center justify-center font-bold font-serif shrink-0 mt-0.5">
                      AK
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-bold text-slate-800">{currentWeekPlan.ak.topic}</span>
                        {currentWeekPlan.ak.hasWb && (
                          <span className="bg-indigo-100 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded-md font-mono">
                            Sub unit tests
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-1 max-w-lg">
                        Study history. Align historical actions with standard moral behaviors and covenants.
                      </p>
                      
                      <button 
                        onClick={() => {
                          const found = akhbarLessons.find(l => l.id === currentWeekPlan.ak.lessonId);
                          if (found) {
                            setSelectedLesson(found);
                            document.getElementById('encyclopaedia-section')?.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                        className="mt-2 text-xs font-semibold text-indigo-600 hover:underline flex items-center gap-1.5"
                      >
                        <BookMarked className="w-3.5 h-3.5" />
                        {"Review historical event, objectives & map →"}
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleTask(`term${activeTerm}-week${selectedWeek}-ak`)}
                    className={`w-full md:w-auto px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                      checkedTasks[`term${activeTerm}-week${selectedWeek}-ak`]
                        ? 'bg-emerald-500 text-white shadow-xs'
                        : 'bg-[#FAF8F5] text-slate-600 border border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {checkedTasks[`term${activeTerm}-week${selectedWeek}-ak`] ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        Read & Logged!
                      </>
                    ) : (
                      <>
                        <Circle className="w-4 h-4 text-slate-400 shrink-0" />
                        Mark Completed
                      </>
                    )}
                  </button>
                </div>

                {/* Row 5: AD - Adab Lesson */}
                <div className="group border border-slate-100 rounded-xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-teal-500/20 hover:bg-teal-50/10 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-rose-100 text-rose-800 flex items-center justify-center font-bold font-serif shrink-0 mt-0.5">
                      AD
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-bold text-slate-800">{currentWeekPlan.ad.topic}</span>
                        <span className="bg-rose-100/50 text-rose-700 text-[10px] sm:text-[10px] font-bold px-2 py-0.5 rounded-md font-mono">
                          Adab & Qasaid
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1 max-w-lg">{currentWeekPlan.ad.desc}</p>

                      {(() => {
                        const matched = getAdabLessonByTopic(currentWeekPlan.ad.topic);
                        if (matched) {
                          return (
                            <button 
                              onClick={() => {
                                setSelectedLesson(matched);
                                document.getElementById('encyclopaedia-section')?.scrollIntoView({ behavior: 'smooth' });
                              }}
                              className="mt-2 text-xs font-semibold text-rose-600 hover:underline flex items-center gap-1.5"
                            >
                              <BookMarked className="w-3.5 h-3.5" />
                              {"Review Adab scriptures, objectives & actions →"}
                            </button>
                          );
                        }
                        return null;
                      })()}
                    </div>
                  </div>

                  <button
                    onClick={() => toggleTask(`term${activeTerm}-week${selectedWeek}-ad`)}
                    className={`w-full md:w-auto px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                      checkedTasks[`term${activeTerm}-week${selectedWeek}-ad`]
                        ? 'bg-emerald-500 text-white shadow-xs'
                        : 'bg-[#FAF8F5] text-slate-600 border border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {checkedTasks[`term${activeTerm}-week${selectedWeek}-ad`] ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        Practiced & Finished!
                      </>
                    ) : (
                      <>
                        <Circle className="w-4 h-4 text-slate-400 shrink-0" />
                        Mark Completed
                      </>
                    )}
                  </button>
                </div>

              </div>

              {/* Interactive Teacher Guidelines Check */}
              <div className="mx-6 mb-6 bg-[#FAF8F5] rounded-xl p-4 border border-emerald-900/5 text-xs text-slate-500 flex items-start gap-3">
                <Info className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-bold text-slate-700 uppercase font-mono tracking-tight text-[11px] mb-1">Pedagogical Framework (Bloom's Taxonomy / Bloom Samuel):</h5>
                  <p>
                    Before marking tasks, verify if you satisfied the threefold objectives specified under: <strong className="text-teal-700">Knowledge (علمًا)</strong> (remembering facts), <strong className="text-teal-700">Understanding (تفقهاً)</strong> (knowing the reason), and <strong className="text-teal-700">Application (تطبيقاً)</strong> (translating learning into clean daily behavior).
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* 3. SYLLABUS DISCIPLINE: AL-KUTUB CHAPTERS REFERENCE (THE ENCYCLOPAEDIA) */}
          <div id="encyclopaedia-section" className="bg-white rounded-2xl border border-emerald-900/5 shadow-xs p-6 flex flex-col gap-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-xs uppercase font-mono tracking-wider font-semibold text-slate-400">Section 2: Al-Kutub al-Ilmiyyah (Encyclopaedia Library)</h3>
                <span className="text-lg font-bold text-slate-800 font-serif">Objectives Reference Desk</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-slate-500 font-medium font-sans font-semibold">
                <span>{"Browse Lessons of Fiqh, Akhbar & Adab"}</span>
              </div>
            </div>

            {/* List and Explorer */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Left Side: Category filters & list of Lessons */}
              <div className="md:col-span-5 flex flex-col gap-4">
                <span className="text-xs font-semibold text-slate-500">Pick standard lesson context:</span>
                
                <div className="flex flex-col gap-2 max-h-[440px] overflow-y-auto pr-1">
                  
                  {/* Fiqh Chapters Block */}
                  <div className="border-b border-slate-100 pb-2 mb-2">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-teal-700 block mb-1">
                      الفقَه — Fiqh Chapters
                    </span>
                    <div className="flex flex-col gap-1">
                      {fiqhLessons.map((l) => (
                        <button
                          key={l.id}
                          onClick={() => setSelectedLesson(l)}
                          className={`w-full text-left text-xs px-3 py-2 rounded-lg font-medium transition-all flex items-center justify-between ${
                            selectedLesson?.id === l.id 
                              ? 'bg-emerald-50 text-[#115E59] font-bold border-l-4 border-[#115E59] pl-2' 
                              : 'hover:bg-slate-50 text-slate-600'
                          }`}
                        >
                          <span className="truncate max-w-[200px]">{l.title}</span>
                          <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Akhbar Chapters Block */}
                  <div className="border-b border-slate-100 pb-2 mb-2">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-indigo-700 block mb-1">
                      الأخبار — Akhbar Chapters
                    </span>
                    <div className="flex flex-col gap-1">
                      {akhbarLessons.map((l) => (
                        <button
                          key={l.id}
                          onClick={() => setSelectedLesson(l)}
                          className={`w-full text-left text-xs px-3 py-2 rounded-lg font-medium transition-all flex items-center justify-between ${
                            selectedLesson?.id === l.id 
                              ? 'bg-indigo-50 text-indigo-800 font-bold border-l-4 border-indigo-700 pl-2' 
                              : 'hover:bg-slate-50 text-slate-600'
                          }`}
                        >
                          <span className="truncate max-w-[200px]">{l.title}</span>
                          <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Adab & Qasaid Chapters Block */}
                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-rose-700 block mb-1">
                      الادب والقائد — Adab & Poetry
                    </span>
                    <div className="flex flex-col gap-1">
                      {adabLessons.map((l) => (
                        <button
                          key={l.id}
                          onClick={() => setSelectedLesson(l)}
                          className={`w-full text-left text-xs px-3 py-2 rounded-lg font-medium transition-all flex items-center justify-between ${
                            selectedLesson?.id === l.id 
                              ? 'bg-rose-50 text-rose-800 font-bold border-l-4 border-rose-700 pl-2' 
                              : 'hover:bg-slate-50 text-slate-600'
                          }`}
                        >
                          <span className="truncate max-w-[200px]">{l.title}</span>
                          <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                        </button>
                      ))}
                    </div>
                  </div>

                </div>
              </div>

              {/* Right Side: Displays beautiful scroll of selected lesson */}
              <div className="md:col-span-7 bg-[#FAF8F5] rounded-2xl border border-slate-200/50 p-6 flex flex-col justify-start relative [unicode-bidi:isolate]">
                
                <AnimatePresence mode="wait">
                  {selectedLesson ? (
                    <motion.div
                      key={selectedLesson.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col gap-4 text-xs text-slate-600 leading-relaxed"
                    >
                      {/* Badge and Title */}
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                          selectedLesson.type === 'fiqh' 
                            ? 'bg-emerald-100 text-teal-800' 
                            : selectedLesson.type === 'akhbar'
                              ? 'bg-indigo-100 text-indigo-800'
                              : 'bg-rose-100 text-rose-800 font-bold'
                        }`}>
                          {selectedLesson.type} Lesson Detail
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono tracking-tight">
                          ID: {selectedLesson.id.toUpperCase()}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-slate-800 font-serif leading-tight">
                        {selectedLesson.title}
                      </h3>

                      {/* Holy Scripture Accent Box */}
                      {selectedLesson.arabicVerse && (
                        <div className="bg-[#FAF8F5] p-3 rounded-lg border-l-4 border-[#D97706] mb-1 font-serif text-right text-base text-slate-800 leading-relaxed max-w-full overflow-x-auto [direction:rtl]">
                          {selectedLesson.arabicVerse}
                        </div>
                      )}
                      
                      {selectedLesson.reference && (
                        <span className="block text-[10px] text-slate-400 -mt-2 italic">
                          Reference: {selectedLesson.reference}
                        </span>
                      )}

                      {/* English Translation */}
                      {selectedLesson.translation && (
                        <div className="bg-white p-3 rounded-lg border border-slate-200/50 text-[#115E59] italic mb-1 font-serif">
                          "{selectedLesson.translation}"
                        </div>
                      )}

                      {/* Object Block - Bloom Taxonomy style */}
                      {selectedLesson.objectives && (
                        <div className="border border-slate-200 rounded-xl overflow-hidden bg-white mt-1">
                          <div className="bg-slate-100 py-1.5 px-3 font-semibold text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                            Lesson Objectives Matrix (أهداف الدروس)
                          </div>
                          
                          <div className="p-3 flex flex-col gap-2">
                            <div>
                              <strong className="text-teal-700">علمًا (Knowledge):</strong> {selectedLesson.objectives.knowledge}
                            </div>
                            <div className="border-t border-slate-100 pt-2 mt-1">
                              <strong className="text-amber-700">تفقهاً (Understanding):</strong> {selectedLesson.objectives.understanding}
                            </div>
                            <div className="border-t border-slate-100 pt-2 mt-1">
                              <strong className="text-blue-700">تطبيقاً (Application of Deeds):</strong> {selectedLesson.objectives.application}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Islamic character development items - تلقين العمل وتذيب الأخلاق */}
                      {selectedLesson.deeds && (
                        <div className="bg-emerald-50 text-[#115E59] p-4 rounded-xl border border-emerald-500/10">
                          <h5 className="font-bold uppercase font-mono tracking-tight text-[11px] mb-2 flex items-center gap-1.5 text-teal-800">
                            <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
                            تلقين العمل وتذيب الأخلاق (Character Actions Guidelines):
                          </h5>
                          <ul className="list-disc pl-4 flex flex-col gap-1 text-[11px]">
                            {selectedLesson.deeds.map((deed, i) => (
                              <li key={i} className="leading-snug">{deed}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                    </motion.div>
                  ) : (
                    <div className="py-20 text-center flex flex-col items-center justify-center gap-4 text-slate-400">
                      <BookMarked className="w-12 h-12 stroke-[1.25] text-slate-300" />
                      <div>
                        <p className="text-sm font-semibold">Browse Jamea Objectives Library</p>
                        <p className="text-xs text-slate-400 mt-1 max-w-xs">
                          Pick any Fiqh, Akhbar, or Adab prose lesson/Qasida from the side list to inspect Arabic scriptures, English translations, learning matrixes, and recommended action plans.
                        </p>
                      </div>
                    </div>
                  )}
                </AnimatePresence>

              </div>

            </div>

          </div>

        </section>

        {/* === COLUMN Right (lg:col-span-4) - MOCK DAILY ALERTS TERMINAL AND TRIVIA === */}
        <section className="lg:col-span-4 flex flex-col gap-8">
          
          {/* A. PERSONAL AUTOMATED PROGRESS REMINDERS */}
          <div className="bg-white rounded-2xl p-6 border border-emerald-900/5 shadow-xs flex flex-col gap-6">
            
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-[#D97706]" />
                <span className="font-bold text-slate-800 font-serif">Simulated Alerts Station</span>
              </div>
              <span className="bg-[#FAF8F5] text-slate-400 text-[10px] font-mono tracking-tight uppercase px-2 py-0.5 rounded-md border border-slate-200">
                ACTIVE STATUS
              </span>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed -mt-2 animate-fade">
              The syllabus mentions daily alerts. Configure your daily test reminder preferences. Test-trigger an instant browser native push/banner alert below.
            </p>

            {/* Input Details */}
            <div className="flex flex-col gap-3">
              
              <div>
                <label className="block text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-400 mb-1">
                  Recipient Identity (Email / ID)
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={reminderEmail}
                    onChange={(e) => setReminderEmail(e.target.value)}
                    placeholder="e.g. talib@gmail.com"
                    className="w-full text-xs bg-[#FAF8F5] border border-slate-200 rounded-xl px-3 py-2.5 focus:border-[#115E59] focus:outline-none"
                  />
                  <span className="absolute right-3 top-2.5 text-[10px] text-slate-400 font-bold uppercase font-mono bg-white px-1.5 rounded-sm border border-slate-200">
                    SYNCED
                  </span>
                </div>
              </div>

              {/* Remind Channel */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setReminderPlatform('email')}
                  className={`py-2 rounded-xl text-xs font-semibold border transition-all ${
                    reminderChannel === 'email' 
                      ? 'border-[#115E59] bg-teal-50 text-[#115E59]' 
                      : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  ✉️ Email Gateway (Mock)
                </button>
                <button
                  type="button"
                  onClick={() => setReminderPlatform('telegram')}
                  className={`py-2 rounded-xl text-xs font-semibold border transition-all ${
                    reminderChannel === 'telegram' 
                      ? 'border-indigo-600 bg-indigo-50/50 text-indigo-800' 
                      : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  📱 Telegram App (Mock)
                </button>
              </div>

              {/* Set hour */}
              <div className="flex items-center justify-between gap-4 mt-1 bg-[#FAF8F5] p-3 rounded-lg border border-slate-200">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-slate-400 font-mono">Reminding Daily At:</span>
                  <input 
                    type="time" 
                    value={reminderTime} 
                    onChange={(e) => setReminderTime(e.target.value)}
                    className="text-xs bg-transparent border-0 font-bold text-slate-700 outline-none mt-0.5" 
                  />
                </div>
                
                {/* Active switch slider */}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-slate-400">STATUS:</span>
                  <button
                    type="button"
                    onClick={() => setReminderActive(!reminderActive)}
                    className={`w-11 h-6 rounded-full p-1 transition-all ${
                      reminderActive ? 'bg-[#115E59]' : 'bg-slate-200'
                    }`}
                  >
                    <div className={`bg-white w-4 h-4 rounded-full shadow-xs transition-all transform ${
                      reminderActive ? 'translate-x-5' : 'translate-x-0'
                    }`}></div>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                {/* Sync Save Settings */}
                <button
                  type="button"
                  onClick={handleSaveReminderSettings}
                  className="w-full bg-slate-800 text-white font-bold text-xs py-2.5 px-4 rounded-xl hover:bg-slate-900 transition-colors flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  Save Settings
                </button>

                {/* Instant Action trigger direct browser banner alert */}
                <button
                  type="button"
                  onClick={handleTestReminder}
                  className="w-full bg-[#D97706] text-white font-bold text-xs py-2.5 px-4 rounded-xl hover:bg-[#B45309] transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Test Push Notice!
                </button>
              </div>

            </div>

            {/* Notification logs terminal */}
            <div>
              <span className="block text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-400 mb-2">
                Simulated Push logs:
              </span>
              <div className="bg-slate-950 text-emerald-400 font-mono text-xs p-3.5 rounded-xl border border-slate-800 min-h-[120px] max-h-[160px] overflow-y-auto flex flex-col gap-2 relative">
                {simulatedNotifications.length > 0 ? (
                  simulatedNotifications.map((notif) => (
                    <div key={notif.id} className="border-b border-slate-800/60 pb-1.5 last:border-b-0 leading-normal">
                      <span className="text-[10px] text-slate-400 block mb-0.5">Time: {notif.time} to {reminderChannel === 'email' ? 'Email' : 'Telegram'} Gateway</span>
                      <span>{notif.text}</span>
                    </div>
                  ))
                ) : (
                  <span className="text-slate-400/80 italic text-center block my-auto text-[11px]">
                    No alert logs. Use "Test Push" logic to broadcast real-time week {selectedWeek} targets.
                  </span>
                )}
              </div>
            </div>

          </div>

          {/* B. REVISION QUEST: TRIVIA INTERACTIVE ASSESSMENTS */}
          <div className="bg-white rounded-2xl p-6 border border-emerald-900/5 shadow-xs flex flex-col gap-5">
            
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-indigo-600" />
                <span className="font-bold text-slate-800 font-serif">Assessment Quest</span>
              </div>
              <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase">
                Oral / Written Prep
              </span>
            </div>

            <p className="text-xs text-slate-500 leading-normal -mt-2">
              The syllabus mandates monthly Oral Tests (الاختبار الشظري) and Written Exams. Challenge yourself below:
            </p>

            {/* Question Card */}
            <div className="bg-[#FAF8F5] p-4 rounded-xl border border-slate-200/60 flex flex-col gap-3 relative overflow-hidden">
              <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono">
                <span>QUESTION {currentQuestionIdx + 1} OF {quizQuestions.length}</span>
                <span className="text-indigo-600 font-bold">SCORE: {quizScore} / {quizCount}</span>
              </div>

              <span className="text-xs font-bold text-slate-800 leading-snug">
                {quizQuestions[currentQuestionIdx].question}
              </span>

              {/* Options */}
              <div className="flex flex-col gap-1.5 mt-1">
                {quizQuestions[currentQuestionIdx].options.map((option, i) => {
                  let buttonStyle = "bg-white text-slate-700 hover:bg-slate-50 border-slate-200";
                  if (quizAnswered) {
                    if (option === quizQuestions[currentQuestionIdx].correct) {
                      buttonStyle = "bg-emerald-500 text-white border-emerald-500";
                    } else if (selectedAnswer === option) {
                      buttonStyle = "bg-red-500 text-white border-red-500";
                    } else {
                      buttonStyle = "bg-white text-slate-300 border-slate-100 opacity-60";
                    }
                  }

                  return (
                    <button
                      key={i}
                      onClick={() => handleAnswerClick(option)}
                      disabled={quizAnswered}
                      className={`w-full text-left text-xs p-2.5 rounded-lg border font-medium transition-all ${buttonStyle} focus:outline-none`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {quizAnswered && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="text-[10px] text-slate-500 bg-white p-2.5 rounded-lg border border-slate-200 leading-normal"
                  >
                    <span className="font-bold text-slate-700 block uppercase font-mono text-[9px] mb-0.5">RATIONALE:</span>
                    {quizQuestions[currentQuestionIdx].rationale}
                  </motion.div>
                )}
              </AnimatePresence>

              {quizAnswered && (
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="w-full mt-2 bg-indigo-600 text-white font-bold text-xs py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-1"
                >
                  <span>Next Challenge</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}

            </div>

          </div>

          {/* C. AL-TADRIB DEVOTIONAL SUPPLEMENTS WIDGET */}
          <div className="bg-gradient-to-tr from-[#115E59]/90 to-[#0F766E] text-white rounded-2xl p-6 shadow-md relative overflow-hidden select-none">
            <div className="absolute right-0 top-0 transform translate-x-4 -translate-y-4 opacity-5 text-9xl font-bold font-mono">
              ٨
            </div>
            
            <h4 className="text-xs uppercase font-mono tracking-wider font-bold text-[#FBBF24] mb-1 flex items-center gap-1.5">
              <Heart className="w-4 h-4 fill-amber-300 stroke-none" />
              الـتدريب (Weekly Devotion)
            </h4>
            <span className="text-base font-bold font-serif block mb-2">Syllabus Devotion Rules</span>
            <p className="text-xs text-teal-100/90 leading-relaxed mb-4 font-sans">
              Commit the weekly core prayers (Tadrib) and Naseehah couplets to your heart. Complete "Wudhu recitation" before every Salat to maintain spiritual light.
            </p>

            <div className="flex flex-col gap-2">
              <a 
                href="https://alvazarat.org" 
                target="_blank" 
                rel="noreferrer" 
                className="bg-white/10 hover:bg-white/20 text-xs text-white font-semibold py-2.5 px-3 rounded-lg flex items-center justify-between transition-all"
              >
                <span>Read Full Tadrib Pronunciation Text</span>
                <ExternalLink className="w-3.5 h-3.5 text-teal-300" />
              </a>
              <div className="text-[10px] text-teal-200/80 font-mono text-center mt-1">
                Published by central education, Badri Mahal (2025)
              </div>
            </div>
          </div>

        </section>

      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-white border-t border-slate-200 py-12 px-6 mt-16 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#115E59] text-white flex items-center justify-center font-bold text-sm">
              <span>٨</span>
            </div>
            <span className="font-bold text-slate-800 font-serif">Al-Darajat al-Thaminah Syllabus Portal</span>
          </div>
          <p className="font-medium text-slate-400 leading-normal max-w-sm text-center md:text-right font-sans">
            Syllabus design constructed following the guidelines from the central Education Department of Jamea, Badri Mahal first edition curriculum.
          </p>
        </div>
      </footer>

    </div>
  );
}
