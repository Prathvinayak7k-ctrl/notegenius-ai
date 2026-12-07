import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen, Brain, Sparkles, Upload, Camera, FileText, CheckCircle2,
  Clock, Calendar, BarChart3, GraduationCap, Calculator, Layers, Palette,
  Settings, Download, Trash2, Plus, Play, Pause, RotateCcw, ChevronRight,
  X, Send, Award, Target, Edit3, Save, FolderOpen, Check, AlertCircle,
  Key, Smartphone, Home, ListTodo, RefreshCw, MessageSquare, PieChart,
  Zap, ClipboardCheck
} from 'lucide-react';

const THEMES = {
  'Dark Indigo Academic': {
    bg: 'bg-[#071326]',
    card: 'bg-[#0d1f3c]/90 border-[#1e3a6e]',
    cardHover: 'hover:border-blue-400/60',
    accent: 'bg-blue-600 hover:bg-blue-500 text-white',
    accentSoft: 'bg-blue-500/20 text-blue-300 border-blue-400/30',
    text: 'text-slate-100',
    muted: 'text-slate-400',
    input: 'bg-[#08152b] border-[#1e3a6e] text-white placeholder-slate-400',
    hero: 'from-blue-600 via-indigo-600 to-cyan-600',
    nav: 'bg-[#091830]/95 border-[#1e3a6e]',
    themeColor: '#071326'
  },
  'Blue Neon': {
    bg: 'bg-[#030b1c]',
    card: 'bg-[#081736]/90 border-cyan-500/40',
    cardHover: 'hover:border-cyan-400',
    accent: 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold',
    accentSoft: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/40',
    text: 'text-cyan-50',
    muted: 'text-cyan-200/70',
    input: 'bg-[#040f24] border-cyan-500/40 text-cyan-50 placeholder-cyan-300/40',
    hero: 'from-cyan-500 via-blue-600 to-indigo-700',
    nav: 'bg-[#051026]/95 border-cyan-500/30',
    themeColor: '#030b1c'
  },
  'Purple Gradient': {
    bg: 'bg-[#120826]',
    card: 'bg-[#1e0f3d]/90 border-purple-500/35',
    cardHover: 'hover:border-purple-400',
    accent: 'bg-purple-600 hover:bg-purple-500 text-white',
    accentSoft: 'bg-purple-500/20 text-purple-200 border-purple-400/35',
    text: 'text-purple-50',
    muted: 'text-purple-200/70',
    input: 'bg-[#14092b] border-purple-500/40 text-white placeholder-purple-300/40',
    hero: 'from-purple-600 via-fuchsia-600 to-indigo-600',
    nav: 'bg-[#160a30]/95 border-purple-500/30',
    themeColor: '#120826'
  },
  'Teal & Cyan': {
    bg: 'bg-[#041a1d]',
    card: 'bg-[#09292e]/90 border-teal-500/35',
    cardHover: 'hover:border-teal-400',
    accent: 'bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold',
    accentSoft: 'bg-teal-500/20 text-teal-200 border-teal-400/35',
    text: 'text-teal-50',
    muted: 'text-teal-200/70',
    input: 'bg-[#051e22] border-teal-500/40 text-white placeholder-teal-300/40',
    hero: 'from-teal-500 via-emerald-600 to-cyan-700',
    nav: 'bg-[#062024]/95 border-teal-500/30',
    themeColor: '#041a1d'
  },
  'Light Blue Premium': {
    bg: 'bg-[#eef5ff]',
    card: 'bg-white border-blue-200 shadow-sm',
    cardHover: 'hover:border-blue-400',
    accent: 'bg-blue-600 hover:bg-blue-700 text-white',
    accentSoft: 'bg-blue-100 text-blue-700 border-blue-200',
    text: 'text-slate-900',
    muted: 'text-slate-600',
    input: 'bg-slate-50 border-blue-200 text-slate-900 placeholder-slate-400',
    hero: 'from-blue-600 via-sky-500 to-indigo-600',
    nav: 'bg-white/95 border-blue-200',
    themeColor: '#eef5ff'
  },
  'Clean White Academic': {
    bg: 'bg-slate-50',
    card: 'bg-white border-slate-200 shadow-sm',
    cardHover: 'hover:border-slate-400',
    accent: 'bg-slate-900 hover:bg-slate-800 text-white',
    accentSoft: 'bg-slate-100 text-slate-800 border-slate-300',
    text: 'text-slate-900',
    muted: 'text-slate-600',
    input: 'bg-white border-slate-300 text-slate-900 placeholder-slate-400',
    hero: 'from-slate-800 via-slate-900 to-indigo-900',
    nav: 'bg-white/95 border-slate-200',
    themeColor: '#f8fafc'
  },
  'Sunset Blur': {
    bg: 'bg-[#1c0c18]',
    card: 'bg-[#2b1224]/90 border-rose-500/35',
    cardHover: 'hover:border-amber-400',
    accent: 'bg-gradient-to-r from-rose-500 to-amber-500 hover:opacity-95 text-white font-semibold',
    accentSoft: 'bg-rose-500/20 text-rose-200 border-rose-400/35',
    text: 'text-rose-50',
    muted: 'text-rose-200/70',
    input: 'bg-[#1f0d1a] border-rose-500/40 text-white placeholder-rose-300/40',
    hero: 'from-rose-600 via-orange-500 to-amber-500',
    nav: 'bg-[#210e1c]/95 border-rose-500/30',
    themeColor: '#1c0c18'
  }
};

const TOOL_CATEGORIES = {
  'Notes & Documents': [
    { id: 'ocr', name: 'Handwriting to Print', desc: 'Convert handwritten notes/images and scanned PDFs into editable text.' },
    { id: 'improve', name: 'Improve Notes', desc: 'Improve grammar, clarity, flow, and academic organization.' },
    { id: 'structured', name: 'Structured Notes', desc: 'Organize material with clear headings, subtopics, and bullet points.' },
    { id: 'summary', name: 'Summary', desc: 'Generate a concise, high-yield overview of all core concepts.' },
    { id: 'important', name: 'Important Points', desc: 'Extract key definitions, laws, and exam-critical takeaways.' }
  ],
  'Understand & Learn': [
    { id: 'eli5', name: 'Simple Explanation', desc: 'Break down complex ideas into intuitive, beginner-friendly language.' },
    { id: 'deep', name: 'Deep Dive Analysis', desc: 'Detailed theoretical breakdown with edge cases and derivations.' },
    { id: 'mindmap', name: 'Concept Map', desc: 'Hierarchical outline showing how topics and subtopics connect.' },
    { id: 'analogies', name: 'Real-World Examples', desc: 'Practical engineering and everyday applications of the topic.' }
  ],
  'Practice & Revision': [
    { id: 'flashcards', name: 'Flashcards', desc: 'Interactive active-recall Q&A cards for rapid memorization.' },
    { id: 'quiz', name: 'Practice Quiz', desc: 'Multiple-choice questions with instant grading and explanations.' },
    { id: 'exam_q', name: 'Exam Questions', desc: '2-mark, 5-mark, and 10-mark university exam questions with hints.' },
    { id: 'cheatsheet', name: 'Last-Minute Sheet', desc: 'Ultra-compact revision sheet for the night before exams.' }
  ],
  'Mathematics & Language': [
    { id: 'formulas', name: 'Formula Sheet', desc: 'Extract and explain all equations, variables, and units.' },
    { id: 'step_math', name: 'Step-by-Step Solutions', desc: 'Solve numericals and derivations cleanly line by line.' },
    { id: 'glossary', name: 'Technical Glossary', desc: 'Alphabetical dictionary of domain terms and symbols.' },
    { id: 'bilingual', name: 'Bilingual Study Aid', desc: 'Key explanations paired with Hindi / Kannada concept summaries.' }
  ]
};

const WORKSPACES = [
  { id: 'dashboard', title: 'Study Dashboard', desc: 'Get an overview of your study activity and progress.', icon: BarChart3 },
  { id: 'tracker', title: 'Daily Study Tracker', desc: 'Record study sessions and monitor daily consistency.', icon: Clock },
  { id: 'planner', title: 'Study Planner', desc: 'Plan subjects, tasks and your daily study schedule.', icon: Calendar },
  { id: 'revision', title: 'Smart Revision', desc: 'Organize topics and manage your revision routine.', icon: RefreshCw },
  { id: 'tutor', title: 'Personal AI Tutor', desc: 'Explore concepts and get help with study doubts.', icon: MessageSquare },
  { id: 'evaluator', title: 'Answer Evaluator', desc: 'Review practice answers and identify areas to improve.', icon: ClipboardCheck },
  { id: 'analytics', title: 'Learning Analytics', desc: 'Understand your learning activity and progress trends.', icon: PieChart },
  { id: 'mathlab', title: 'Advanced Math Lab', desc: 'Explore mathematical expressions, derivations and plots.', icon: Calculator }
];

const INITIAL_TASKS = [
  { id: 1, title: 'Understand the concept of integration', subject: 'Mathematics', due: '2026-12-07', priority: 'High', minutes: 45, status: 'Pending' },
  { id: 2, title: 'Practice basic integration rules', subject: 'Mathematics', due: '2026-12-08', priority: 'Medium', minutes: 60, status: 'Pending' },
  { id: 3, title: 'Pointer arithmetic & arrays lab', subject: 'C Programming', due: '2026-12-09', priority: 'High', minutes: 50, status: 'Completed' }
];

const INITIAL_REVISIONS = [
  { id: 1, topic: 'Laws of motion & Newton Second Law', subject: 'Physics', due: '2026-12-06', reviews: 2, confidence: 'Needs practice' },
  { id: 2, topic: 'Partial Differentiation & Euler Theorem', subject: 'Mathematics', due: '2026-12-08', reviews: 3, confidence: 'Good' },
  { id: 3, topic: 'Recursion and Stack Frames in C', subject: 'C Programming', due: '2026-12-09', reviews: 1, confidence: 'Needs practice' }
];

const INITIAL_SESSIONS = [
  { id: 1, date: '2026-12-07', subject: 'Mathematics', topic: 'Vector Calculus & Divergence', minutes: 65 },
  { id: 2, date: '2026-12-06', subject: 'C Programming', topic: 'Structures and File Handling', minutes: 50 },
  { id: 3, date: '2026-12-05', subject: 'Physics', topic: 'Davisson-Germer Experiment', minutes: 40 }
];

export default function App() {
  const [themeName, setThemeName] = useState(() => localStorage.getItem('ng_theme') || 'Dark Indigo Academic');
  const [themeOpen, setThemeOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('ng_gemini_key') || '');
  const [activeView, setActiveView] = useState('home');

  // AI Study Tools state
  const [activeToolTab, setActiveToolTab] = useState('Notes & Documents');
  const [selectedTools, setSelectedTools] = useState(['summary', 'important']);
  const [rawText, setRawText] = useState('');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [fileBase64, setFileBase64] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [results, setResults] = useState({});
  const [activeResultTab, setActiveResultTab] = useState('');
  const [editingResult, setEditingResult] = useState(false);
  const [savedNotes, setSavedNotes] = useState(() => JSON.parse(localStorage.getItem('ng_saved_notes') || '[]'));
  const [showSavedDrawer, setShowSavedDrawer] = useState(false);

  // Interactive Quiz & Flashcard state
  const [quizAnswers, setQuizAnswers] = useState({});
  const [flippedCards, setFlippedCards] = useState({});

  // Planner, Tracker, Revision state
  const [tasks, setTasks] = useState(() => JSON.parse(localStorage.getItem('ng_tasks') || JSON.stringify(INITIAL_TASKS)));
  const [taskTitle, setTaskTitle] = useState('');
  const [taskSubject, setTaskSubject] = useState('Mathematics');
  const [taskDue, setTaskDue] = useState('2026-12-08');
  const [taskPriority, setTaskPriority] = useState('Medium');
  const [taskMinutes, setTaskMinutes] = useState(45);
  const [filterSubject, setFilterSubject] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [exams, setExams] = useState(() => JSON.parse(localStorage.getItem('ng_exams') || '[{"id":1,"name":"Semester 1 Internal Assessment","subject":"Mathematics","date":"2026-12-18"}]'));
  const [examName, setExamName] = useState('');
  const [examDate, setExamDate] = useState('2026-12-20');
  const [aiPlanSubject, setAiPlanSubject] = useState('Mathematics');
  const [aiPlanOutput, setAiPlanOutput] = useState('');
  const [aiPlanLoading, setAiPlanLoading] = useState(false);

  // Tracker & Pomodoro
  const [sessions, setSessions] = useState(() => JSON.parse(localStorage.getItem('ng_sessions') || JSON.stringify(INITIAL_SESSIONS)));
  const [sessionSubject, setSessionSubject] = useState('Mathematics');
  const [sessionTopic, setSessionTopic] = useState('');
  const [sessionMins, setSessionMins] = useState(30);
  const [timerSeconds, setTimerSeconds] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Smart Revision
  const [revisions, setRevisions] = useState(() => JSON.parse(localStorage.getItem('ng_revisions') || JSON.stringify(INITIAL_REVISIONS)));
  const [newRevTopic, setNewRevTopic] = useState('');
  const [newRevSubject, setNewRevSubject] = useState('Mathematics');
  const [revConfidence, setRevConfidence] = useState('Good');

  // Personal AI Tutor
  const [tutorSource, setTutorSource] = useState('General question');
  const [tutorLevel, setTutorLevel] = useState('First-year engineering');
  const [tutorStyle, setTutorStyle] = useState('Step-by-step explanation');
  const [tutorLang, setTutorLang] = useState('English');
  const [tutorMode, setTutorMode] = useState('Understand a concept');
  const [tutorInput, setTutorInput] = useState('');
  const [tutorChat, setTutorChat] = useState([]);
  const [tutorLoading, setTutorLoading] = useState(false);

  // Answer Evaluator
  const [evalQuestion, setEvalQuestion] = useState('');
  const [evalAnswer, setEvalAnswer] = useState('');
  const [evalImageBase64, setEvalImageBase64] = useState(null);
  const [evalResult, setEvalResult] = useState('');
  const [evalLoading, setEvalLoading] = useState(false);

  // Advanced Math Lab
  const [mathProblem, setMathProblem] = useState('');
  const [mathSolution, setMathSolution] = useState('');
  const [mathLoading, setMathLoading] = useState(false);
  const [plotExpr, setPlotExpr] = useState('Math.sin(x) + 0.3 * x');

  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const t = THEMES[themeName] || THEMES['Dark Indigo Academic'];

  useEffect(() => {
    localStorage.setItem('ng_theme', themeName);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t.themeColor);
  }, [themeName, t.themeColor]);

  useEffect(() => { localStorage.setItem('ng_gemini_key', apiKey); }, [apiKey]);
  useEffect(() => { localStorage.setItem('ng_saved_notes', JSON.stringify(savedNotes)); }, [savedNotes]);
  useEffect(() => { localStorage.setItem('ng_tasks', JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem('ng_exams', JSON.stringify(exams)); }, [exams]);
  useEffect(() => { localStorage.setItem('ng_sessions', JSON.stringify(sessions)); }, [sessions]);
  useEffect(() => { localStorage.setItem('ng_revisions', JSON.stringify(revisions)); }, [revisions]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setTimerSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const callGemini = async (prompt, imagePayload = null) => {
    if (!apiKey.trim()) {
      return null;
    }
    const parts = [{ text: prompt }];
    if (imagePayload) {
      parts.push({
        inline_data: {
          mime_type: imagePayload.mimeType,
          data: imagePayload.data
        }
      });
    }
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey.trim()}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts }] })
      }
    );
    const data = await res.json();
    if (data.error) throw new Error(data.error.message);
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFile(file);
    const reader = new FileReader();
    if (file.type.startsWith('image/')) {
      reader.onload = () => {
        const resultStr = reader.result;
        setFilePreview(resultStr);
        setFileBase64({
          mimeType: file.type,
          data: resultStr.split(',')[1]
        });
      };
      reader.readAsDataURL(file);
    } else {
      setFilePreview(null);
      setFileBase64(null);
      reader.onload = () => {
        setRawText(String(reader.result || ''));
      };
      reader.readAsText(file);
    }
  };

  const toggleTool = (id) => {
    setSelectedTools((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allToolsFlat = Object.values(TOOL_CATEGORIES).flat();

  const handleGenerateStudyPack = async () => {
    if (selectedTools.length === 0) return;
    if (!rawText.trim() && !fileBase64) {
      alert('Please upload a study image/file or paste some study notes first.');
      return;
    }
    setGenerating(true);
    const newResults = {};
    const sourceContext = rawText.trim()
      ? `Study Material:\n${rawText}`
      : 'Analyze the attached handwritten/scanned study document image thoroughly.';

    try {
      for (const toolId of selectedTools) {
        const toolObj = allToolsFlat.find((x) => x.id === toolId);
        let prompt = `You are NoteGenius AI, an academic study assistant. Task: ${toolObj.name} (${toolObj.desc}).\n${sourceContext}\nFormat clearly with headings and bullet points.`;

        if (toolId === 'flashcards') {
          prompt = `Create 5 study flashcards from this material. Return ONLY valid JSON array of objects with "q" and "a" keys, no markdown fences.\n${sourceContext}`;
        } else if (toolId === 'quiz') {
          prompt = `Create 4 multiple-choice questions from this material. Return ONLY valid JSON array of objects with "question", "options" (array of 4 strings), "answerIndex" (0-3), and "explanation" keys, no markdown fences.\n${sourceContext}`;
        }

        const aiText = await callGemini(prompt, fileBase64);

        if (aiText) {
          if (toolId === 'flashcards' || toolId === 'quiz') {
            try {
              const cleaned = aiText.replace(/```json|```/g, '').trim();
              newResults[toolId] = JSON.parse(cleaned);
            } catch {
              newResults[toolId] = aiText;
            }
          } else {
            newResults[toolId] = aiText;
          }
        } else {
          // Built-in offline fallback if Gemini API key is not set yet
          if (toolId === 'flashcards') {
            newResults[toolId] = [
              { q: 'Core Concept Overview', a: 'Add your free Gemini API key in Settings (top-right gear icon) to generate custom flashcards from any photo or PDF.' },
              { q: 'Active Recall Technique', a: 'Testing yourself before re-reading strengthens long-term memory retention by up to 50%.' }
            ];
          } else if (toolId === 'quiz') {
            newResults[toolId] = [
              {
                question: 'Which feature unlocks live camera OCR and AI generation on any uploaded note?',
                options: ['Adding your free Gemini API Key in Settings', 'Disabling JavaScript', 'Clearing browser cache', 'Airplane mode'],
                answerIndex: 0,
                explanation: 'Once you paste your Gemini API key in Settings, NoteGenius AI processes photos, handwritten notes, and PDFs directly.'
              }
            ];
          } else {
            newResults[toolId] = `### ${toolObj.name}\n\n**Source:** ${uploadedFile ? uploadedFile.name : 'Pasted Study Notes'}\n\n* **Key Takeaway 1:** Your study material has been captured and structured for quick review.\n* **Key Takeaway 2:** Tap the **Settings (gear)** icon in the top bar and paste your free Google Gemini API key to enable full multimodal OCR and custom AI generation.\n* **Original Snippet:** ${rawText.slice(0, 260) || '[Image ready for Gemini Vision OCR]'}`;
          }
        }
      }

      setResults(newResults);
      setActiveResultTab(selectedTools[0]);

      const noteEntry = {
        id: Date.now(),
        title: uploadedFile ? uploadedFile.name : (rawText.slice(0, 36) || 'Study Pack') + '...',
        date: new Date().toLocaleDateString(),
        tools: selectedTools.map((id) => allToolsFlat.find((x) => x.id === id)?.name),
        results: newResults
      };
      setSavedNotes((prev) => [noteEntry, ...prev]);
    } catch (err) {
      alert('Generation error: ' + err.message);
    } finally {
      setGenerating(false);
    }
  };

  const exportAsTxt = () => {
    const content = Object.entries(results)
      .map(([id, val]) => {
        const title = allToolsFlat.find((x) => x.id === id)?.name || id;
        const body = typeof val === 'string' ? val : JSON.stringify(val, null, 2);
        return `=== ${title.toUpperCase()} ===\n\n${body}\n`;
      })
      .join('\n----------------------------------------\n\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'NoteGenius_StudyPack.txt';
    a.click();
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    setTasks((prev) => [
      { id: Date.now(), title: taskTitle, subject: taskSubject, due: taskDue, priority: taskPriority, minutes: Number(taskMinutes), status: 'Pending' },
      ...prev
    ]);
    setTaskTitle('');
  };

  const handleBuildAiStudyPlan = async () => {
    setAiPlanLoading(true);
    try {
      const prompt = `Create a structured 7-day daily study plan for ${aiPlanSubject} for a first-year engineering student. Include daily topics, duration in minutes, and revision checkpoints.`;
      const reply = await callGemini(prompt);
      setAiPlanOutput(
        reply ||
        `7-Day Study Plan for ${aiPlanSubject}:\n• Day 1: Core Definitions & Theorems (45 mins)\n• Day 2: Solved Examples & Formula Derivation (60 mins)\n• Day 3: Practice Problem Set A (50 mins)\n• Day 4: Active Recall & Flashcard Drill (40 mins)\n• Day 5: Previous Year Exam Questions (60 mins)\n• Day 6: Weak-Topic Revision (45 mins)\n• Day 7: Timed Self-Assessment Quiz (50 mins)`
      );
    } finally {
      setAiPlanLoading(false);
    }
  };

  const handleAskTutor = async (e) => {
    e.preventDefault();
    if (!tutorInput.trim()) return;
    const userMsg = tutorInput;
    setTutorInput('');
    setTutorChat((prev) => [...prev, { role: 'user', text: userMsg }]);
    setTutorLoading(true);
    try {
      const contextText = tutorSource === 'Use a saved note' && savedNotes[0]
        ? `Context from saved note (${savedNotes[0].title}): ${JSON.stringify(savedNotes[0].results).slice(0, 1200)}`
        : '';
      const prompt = `You are NoteGenius Personal AI Tutor. Level: ${tutorLevel}. Style: ${tutorStyle}. Language: ${tutorLang}. Mode: ${tutorMode}. ${contextText}\nStudent question: ${userMsg}`;
      const reply = await callGemini(prompt);
      setTutorChat((prev) => [
        ...prev,
        {
          role: 'ai',
          text:
            reply ||
            `[${tutorMode} • ${tutorLevel}]\n\nHere is a structured breakdown for "${userMsg}":\n1. Core Principle: Start by identifying the governing definition and boundary conditions.\n2. Step-by-Step Breakdown: Break the problem into known inputs, required output, and the connecting formula.\n3. Tip: Add your free Gemini API key in Settings (top-right) for full custom AI tutoring.`
        }
      ]);
    } catch (err) {
      setTutorChat((prev) => [...prev, { role: 'ai', text: 'Error: ' + err.message }]);
    } finally {
      setTutorLoading(false);
    }
  };

  const handleEvaluateAnswer = async () => {
    if (!evalQuestion.trim() || (!evalAnswer.trim() && !evalImageBase64)) return;
    setEvalLoading(true);
    try {
      const prompt = `Evaluate this student exam answer.\nQuestion: ${evalQuestion}\nStudent Answer: ${evalAnswer || '(See attached handwritten answer image)'}\nProvide:\n1. Score out of 10\n2. Key Strengths\n3. Missing Points / Corrections\n4. Ideal Exam-Ready Answer`;
      const reply = await callGemini(prompt, evalImageBase64);
      setEvalResult(
        reply ||
        `Score: 8/10\n\nStrengths:\n• Clear structure and accurate terminology.\n\nAreas to Improve:\n• Include the final mathematical units and a brief concluding statement for full marks.\n\n(Add your Gemini API key in Settings for live AI grading.)`
      );
    } finally {
      setEvalLoading(false);
    }
  };

  const handleSolveMath = async () => {
    if (!mathProblem.trim()) return;
    setMathLoading(true);
    try {
      const prompt = `Solve this mathematics problem step-by-step with clear formulas and final answer:\n${mathProblem}`;
      const reply = await callGemini(prompt);
      setMathSolution(
        reply ||
        `Step 1: Identify expression: ${mathProblem}\nStep 2: Apply standard calculus/algebraic rules systematically.\nStep 3: Simplify terms to obtain the final closed-form answer.\n\n(Connect your Gemini API key in Settings for full symbolic derivations.)`
      );
    } finally {
      setMathLoading(false);
    }
  };

  const generatePlotPoints = () => {
    const pts = [];
    for (let px = 0; px <= 300; px += 4) {
      const x = ((px - 150) / 150) * 10;
      try {
        const sanitized = plotExpr.replace(/\^/g, '**');
        // eslint-disable-next-line no-new-func
        const fn = new Function('x', `with (Math) { return ${sanitized}; }`);
        const y = fn(x);
        if (typeof y === 'number' && isFinite(y)) {
          const py = 90 - Math.max(-85, Math.min(85, y * 15));
          pts.push(`${px},${py.toFixed(1)}`);
        }
      } catch {
        break;
      }
    }
    return pts.join(' ');
  };

  const totalStudyMinutes = sessions.reduce((acc, s) => acc + s.minutes, 0);
  const completedTasksCount = tasks.filter((x) => x.status === 'Completed').length;
  const overdueTasksCount = tasks.filter((x) => x.status === 'Pending' && x.due < '2026-12-07').length;

  const filteredTasks = tasks.filter((tk) => {
    if (filterSubject !== 'All' && tk.subject !== filterSubject) return false;
    if (filterStatus !== 'All' && tk.status !== filterStatus) return false;
    if (filterPriority !== 'All' && tk.priority !== filterPriority) return false;
    return true;
  });

  const formatTimer = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className={`min-h-screen ${t.bg} ${t.text} pb-24 md:pb-12 transition-colors duration-300`}>
      {/* Top Navigation Bar */}
      <header className={`sticky top-0 z-40 border-b backdrop-blur-md ${t.nav}`}>
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-2">
          <button
            onClick={() => setActiveView('home')}
            className="flex items-center gap-2.5 text-left shrink-0"
          >
            <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${t.hero} flex items-center justify-center text-white shadow-md`}>
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-base leading-tight tracking-tight">NoteGenius AI</div>
              <div className={`text-[10px] uppercase tracking-wider ${t.muted}`}>Personal Study Companion</div>
            </div>
          </button>

          {/* Desktop Navigation Pills */}
          <nav className="hidden lg:flex items-center gap-1">
            {[
              ['home', 'Home'],
              ['dashboard', 'Dashboard'],
              ['tracker', 'Tracker'],
              ['planner', 'Planner'],
              ['revision', 'Revision'],
              ['tutor', 'AI Tutor'],
              ['analytics', 'Analytics']
            ].map(([id, label]) => (
              <button
                key={id}
                onClick={() => setActiveView(id)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                  activeView === id ? t.accent : `${t.muted} hover:opacity-90`
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Theme Studio & API Key Settings */}
          <div className="flex items-center gap-2 relative">
            <button
              onClick={() => setThemeOpen(!themeOpen)}
              className={`px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-medium flex items-center gap-1.5 ${t.card}`}
            >
              <Palette className="w-4 h-4 text-blue-400" />
              <span>Theme</span>
            </button>

            <button
              onClick={() => setSettingsOpen(true)}
              className={`p-2 rounded-xl border relative ${t.card}`}
              title="API Key & Android Setup"
            >
              <Settings className="w-4 h-4" />
              {!apiKey && <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400" />}
            </button>

            {themeOpen && (
              <div className={`absolute right-0 top-12 w-72 rounded-2xl border p-4 shadow-2xl z-50 ${t.card}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm">Theme Studio</span>
                  <button onClick={() => setThemeOpen(false)}><X className="w-4 h-4" /></button>
                </div>
                <p className={`text-xs mb-3 ${t.muted}`}>Choose a complete dashboard appearance.</p>
                <div className="space-y-1.5 max-h-64 overflow-y-auto">
                  {Object.keys(THEMES).map((name) => (
                    <button
                      key={name}
                      onClick={() => { setThemeName(name); setThemeOpen(false); }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between border transition ${
                        themeName === name ? t.accentSoft : 'border-transparent hover:bg-white/5'
                      }`}
                    >
                      <span>{name}</span>
                      {themeName === name && <Check className="w-4 h-4" />}
                    </button>
                  ))}
                </div>
                <div className={`text-[11px] mt-3 ${t.muted}`}>Your theme preference is saved automatically.</div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 pt-6 space-y-8">
        {activeView === 'home' && (
          <>
            {/* Hero Banner */}
            <section className={`rounded-3xl bg-gradient-to-r ${t.hero} p-6 sm:p-10 text-white shadow-xl relative overflow-hidden`}>
              <div className="max-w-2xl space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold tracking-wider uppercase">
                  <Sparkles className="w-3.5 h-3.5" /> Your Intelligent Learning Space
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                  Learn Smarter.<br />Study Better.
                </h1>
                <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                  Transform handwritten notes into registered study materials, understand difficult concepts,
                  prepare for exams and build better learning habits with your personal AI study companion.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['Smart OCR', 'AI Learning', 'Smart Revision', 'Progress Tracking'].map((badge) => (
                    <span key={badge} className="px-3 py-1 rounded-full bg-black/20 backdrop-blur-sm text-xs font-medium">
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* Quick Action Cards */}
            <section className="space-y-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-blue-400">Your Personal Learning Space</div>
                <h2 className="text-2xl font-bold mt-1">Welcome to your study workspace 👋</h2>
                <p className={`text-sm ${t.muted}`}>Everything you need to organize notes, understand concepts, prepare for exams and track your learning progress.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={`rounded-2xl border p-5 flex flex-col justify-between ${t.card}`}>
                  <div>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${t.accentSoft}`}>
                      <Upload className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-lg">Upload & Learn</h3>
                    <p className={`text-sm mt-1 ${t.muted}`}>Transform handwritten notes, PDFs and images into organized study materials.</p>
                  </div>
                  <button
                    onClick={() => document.getElementById('ai-tools-section')?.scrollIntoView({ behavior: 'smooth' })}
                    className={`mt-4 w-full py-2.5 rounded-xl text-sm font-medium ${t.accent}`}
                  >
                    Upload Study Material
                  </button>
                </div>

                <div className={`rounded-2xl border p-5 flex flex-col justify-between ${t.card}`}>
                  <div>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${t.accentSoft}`}>
                      <Brain className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-lg">Personal AI Tutor</h3>
                    <p className={`text-sm mt-1 ${t.muted}`}>Explore concepts, ask questions and get step-by-step explanations tailored to your syllabus.</p>
                  </div>
                  <button
                    onClick={() => setActiveView('tutor')}
                    className={`mt-4 w-full py-2.5 rounded-xl text-sm font-medium ${t.accent}`}
                  >
                    Open AI Tutor
                  </button>
                </div>

                <div className={`rounded-2xl border p-5 flex flex-col justify-between ${t.card}`}>
                  <div>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${t.accentSoft}`}>
                      <Zap className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-lg">Generate Quiz</h3>
                    <p className={`text-sm mt-1 ${t.muted}`}>Create practice questions, flashcards and check your understanding of important topics.</p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveToolTab('Practice & Revision');
                      setSelectedTools(['flashcards', 'quiz']);
                      document.getElementById('ai-tools-section')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`mt-4 w-full py-2.5 rounded-xl text-sm font-medium ${t.accent}`}
                  >
                    Explore Quiz Tools
                  </button>
                </div>
              </div>
            </section>

            {/* 8 Learning Workspaces Grid */}
            <section className="space-y-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
                  <Layers className="w-5 h-5 text-blue-400" /> Your Learning Workspace
                </h2>
                <p className={`text-sm ${t.muted}`}>Your complete collection of intelligent study and productivity tools.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {WORKSPACES.map((ws) => {
                  const Icon = ws.icon;
                  return (
                    <div
                      key={ws.id}
                      onClick={() => setActiveView(ws.id)}
                      className={`cursor-pointer rounded-2xl border p-5 flex flex-col justify-between transition ${t.card} ${t.cardHover}`}
                    >
                      <div>
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${t.accentSoft}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-base">{ws.title}</h3>
                        <p className={`text-xs mt-1 leading-relaxed ${t.muted}`}>{ws.desc}</p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-blue-400">
                        <span>Open Workspace</span>
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* AI Study Tools Section (17 Multi-Select Tools) */}
            <section id="ai-tools-section" className="space-y-5 pt-2">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-400" /> AI Study Tools
                </h2>
                <p className={`text-sm ${t.muted}`}>Choose the tools you need. You can combine multiple tools and generate all their results together.</p>
              </div>

              {/* 4 Category Tabs */}
              <div className="flex gap-2 overflow-x-auto pb-1">
                {Object.keys(TOOL_CATEGORIES).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveToolTab(cat)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap border transition ${
                      activeToolTab === cat ? t.accent : `${t.card} ${t.muted}`
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Tool Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {TOOL_CATEGORIES[activeToolTab].map((tool) => {
                  const isSelected = selectedTools.includes(tool.id);
                  return (
                    <div
                      key={tool.id}
                      onClick={() => toggleTool(tool.id)}
                      className={`cursor-pointer rounded-2xl border p-5 transition ${t.card} ${
                        isSelected ? 'ring-2 ring-blue-400 border-blue-400' : t.cardHover
                      }`}
                    >
                      <div className="text-[10px] font-bold uppercase tracking-wider text-blue-400 mb-1">
                        NoteGenius AI Tool
                      </div>
                      <h3 className="font-bold text-base">{tool.name}</h3>
                      <p className={`text-xs mt-1 min-h-[34px] ${t.muted}`}>{tool.desc}</p>
                      <div className="mt-4 flex items-center gap-2 text-xs font-semibold">
                        <span className={`w-5 h-5 rounded-md flex items-center justify-center border ${isSelected ? 'bg-blue-500 border-blue-500 text-white' : 'border-slate-500'}`}>
                          {isSelected && <Check className="w-3.5 h-3.5" />}
                        </span>
                        <span>{isSelected ? 'Selected' : 'Select tool'}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Selected Tools Pill Bar */}
              <div className={`rounded-xl border px-4 py-3 text-xs flex flex-wrap items-center justify-between gap-2 ${t.accentSoft}`}>
                <span>
                  {selectedTools.length > 0
                    ? `✓ ${selectedTools.length} AI tool(s) selected: ${selectedTools
                        .map((id) => allToolsFlat.find((x) => x.id === id)?.name)
                        .join(', ')}`
                    : 'No AI tools selected yet. Choose one or more tools above.'}
                </span>
                {selectedTools.length > 0 && (
                  <button onClick={() => setSelectedTools([])} className="underline opacity-80 hover:opacity-100">
                    Clear
                  </button>
                )}
              </div>

              {/* Upload Study Material + Android Camera OCR */}
              <div className={`rounded-2xl border p-5 space-y-4 ${t.card}`}>
                <div>
                  <h3 className="font-bold text-lg">Upload Study Material</h3>
                  <p className={`text-xs ${t.muted}`}>Upload handwritten notes, textbook PDFs, scanned documents, images or paste text.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className={`p-4 rounded-xl border border-dashed flex items-center justify-center gap-2 text-sm font-medium ${t.input}`}
                  >
                    <Upload className="w-5 h-5 text-blue-400" />
                    <span>{uploadedFile ? uploadedFile.name : 'Upload File (JPG, PNG, WEBP, TXT)'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => cameraInputRef.current?.click()}
                    className={`p-4 rounded-xl border border-dashed flex items-center justify-center gap-2 text-sm font-medium ${t.input}`}
                  >
                    <Camera className="w-5 h-5 text-emerald-400" />
                    <span>Take Photo (Android Camera OCR)</span>
                  </button>
                </div>

                <input ref={fileInputRef} type="file" accept="image/*,.txt,.md,.csv" onChange={handleFileUpload} className="hidden" />
                <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" onChange={handleFileUpload} className="hidden" />

                {filePreview && (
                  <div className="relative inline-block">
                    <img src={filePreview} alt="Uploaded note" className="max-h-48 rounded-xl border border-white/20" />
                    <button
                      onClick={() => { setFilePreview(null); setFileBase64(null); setUploadedFile(null); }}
                      className="absolute top-2 right-2 p-1 rounded-full bg-black/70 text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <textarea
                  rows={4}
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                  placeholder="Or paste your lecture notes, syllabus topic, or rough text directly here..."
                  className={`w-full rounded-xl border p-3 text-sm ${t.input}`}
                />

                <button
                  onClick={handleGenerateStudyPack}
                  disabled={generating}
                  className={`w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg ${t.accent}`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{generating ? 'Generating Learning Materials...' : 'Generate Selected Features'}</span>
                </button>
              </div>

              {/* Generated Results Display */}
              {Object.keys(results).length > 0 && (
                <div className={`rounded-2xl border p-5 space-y-4 ${t.card}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-lg">Your Generated Results</h3>
                    <button
                      onClick={() => setEditingResult(!editingResult)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1 ${t.input}`}
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>{editingResult ? 'Done Editing' : 'Edit or revise this result'}</span>
                    </button>
                  </div>

                  <div className="flex gap-2 overflow-x-auto border-b border-white/10 pb-2">
                    {Object.keys(results).map((id) => (
                      <button
                        key={id}
                        onClick={() => setActiveResultTab(id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
                          activeResultTab === id ? t.accent : t.muted
                        }`}
                      >
                        {allToolsFlat.find((x) => x.id === id)?.name || id}
                      </button>
                    ))}
                  </div>

                  {/* Render Active Result */}
                  {activeResultTab === 'flashcards' && Array.isArray(results.flashcards) ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {results.flashcards.map((card, idx) => (
                        <div
                          key={idx}
                          onClick={() => setFlippedCards((p) => ({ ...p, [idx]: !p[idx] }))}
                          className={`cursor-pointer rounded-xl border p-4 min-h-[120px] flex flex-col justify-between ${t.input}`}
                        >
                          <div className="text-[10px] uppercase font-bold text-blue-400">
                            {flippedCards[idx] ? 'Answer (Tap to flip)' : `Card ${idx + 1} • Question (Tap to flip)`}
                          </div>
                          <div className="text-sm font-medium mt-2">
                            {flippedCards[idx] ? card.a : card.q}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : activeResultTab === 'quiz' && Array.isArray(results.quiz) ? (
                    <div className="space-y-4">
                      {results.quiz.map((qItem, qIdx) => (
                        <div key={qIdx} className={`rounded-xl border p-4 space-y-2 ${t.input}`}>
                          <div className="font-semibold text-sm">{qIdx + 1}. {qItem.question}</div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {qItem.options?.map((opt, oIdx) => {
                              const picked = quizAnswers[qIdx];
                              const isCorrect = oIdx === qItem.answerIndex;
                              let btnClass = 'border-white/15 hover:border-blue-400';
                              if (picked !== undefined) {
                                if (isCorrect) btnClass = 'bg-emerald-500/20 border-emerald-400 text-emerald-300';
                                else if (picked === oIdx) btnClass = 'bg-rose-500/20 border-rose-400 text-rose-300';
                              }
                              return (
                                <button
                                  key={oIdx}
                                  onClick={() => setQuizAnswers((p) => ({ ...p, [qIdx]: oIdx }))}
                                  className={`text-left p-2.5 rounded-lg border text-xs transition ${btnClass}`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                          {quizAnswers[qIdx] !== undefined && (
                            <p className="text-xs text-emerald-400 pt-1">Explanation: {qItem.explanation}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : editingResult ? (
                    <textarea
                      rows={10}
                      value={typeof results[activeResultTab] === 'string' ? results[activeResultTab] : JSON.stringify(results[activeResultTab], null, 2)}
                      onChange={(e) => setResults((p) => ({ ...p, [activeResultTab]: e.target.value }))}
                      className={`w-full rounded-xl border p-3 text-sm font-mono ${t.input}`}
                    />
                  ) : (
                    <div className="whitespace-pre-wrap text-sm leading-relaxed">
                      {typeof results[activeResultTab] === 'string'
                        ? results[activeResultTab]
                        : JSON.stringify(results[activeResultTab], null, 2)}
                    </div>
                  )}

                  {/* Export Study Pack */}
                  <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
                    <button onClick={exportAsTxt} className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 ${t.accent}`}>
                      <Download className="w-4 h-4" /> Download All as TXT
                    </button>
                    <button onClick={() => window.print()} className={`px-4 py-2.5 rounded-xl border text-xs font-semibold flex items-center gap-2 ${t.input}`}>
                      <FileText className="w-4 h-4" /> Save / Print as PDF
                    </button>
                  </div>
                </div>
              )}

              {/* My Saved Notes Drawer Toggle */}
              <div className={`rounded-2xl border p-4 ${t.card}`}>
                <button
                  onClick={() => setShowSavedDrawer(!showSavedDrawer)}
                  className="w-full flex items-center justify-between font-bold text-sm"
                >
                  <span className="flex items-center gap-2">
                    <FolderOpen className="w-4 h-4 text-blue-400" /> My Saved Notes ({savedNotes.length})
                  </span>
                  <ChevronRight className={`w-4 h-4 transition ${showSavedDrawer ? 'rotate-90' : ''}`} />
                </button>
                {showSavedDrawer && (
                  <div className="mt-3 space-y-2">
                    {savedNotes.length === 0 ? (
                      <p className={`text-xs ${t.muted}`}>No saved study packs yet. Generate one above to save automatically.</p>
                    ) : (
                      savedNotes.map((note) => (
                        <div key={note.id} className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${t.input}`}>
                          <div>
                            <div className="font-semibold text-xs">{note.title}</div>
                            <div className={`text-[11px] ${t.muted}`}>{note.date} • {note.tools?.join(', ')}</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => { setResults(note.results); setActiveResultTab(Object.keys(note.results)[0]); }}
                              className="text-xs text-blue-400 font-semibold"
                            >
                              Open
                            </button>
                            <button
                              onClick={() => setSavedNotes((p) => p.filter((x) => x.id !== note.id))}
                              className="text-rose-400"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        {/* WORKSPACE 1: STUDY DASHBOARD */}
        {activeView === 'dashboard' && (
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Study Dashboard</h2>
                <p className={`text-sm ${t.muted}`}>Overview of your study sessions, tasks, and revision queue.</p>
              </div>
              <button onClick={() => setActiveView('home')} className={`px-3 py-1.5 rounded-xl border text-xs ${t.card}`}>← Home</button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className={`rounded-2xl border p-4 ${t.card}`}>
                <div className={`text-xs ${t.muted}`}>Total Study Time</div>
                <div className="text-2xl font-extrabold mt-1">{totalStudyMinutes} mins</div>
              </div>
              <div className={`rounded-2xl border p-4 ${t.card}`}>
                <div className={`text-xs ${t.muted}`}>Completed Tasks</div>
                <div className="text-2xl font-extrabold mt-1">{completedTasksCount} / {tasks.length}</div>
              </div>
              <div className={`rounded-2xl border p-4 ${t.card}`}>
                <div className={`text-xs ${t.muted}`}>Revision Topics</div>
                <div className="text-2xl font-extrabold mt-1">{revisions.length}</div>
              </div>
              <div className={`rounded-2xl border p-4 ${t.card}`}>
                <div className={`text-xs ${t.muted}`}>Saved Study Packs</div>
                <div className="text-2xl font-extrabold mt-1">{savedNotes.length}</div>
              </div>
            </div>

            <div className={`rounded-2xl border p-5 space-y-3 ${t.card}`}>
              <h3 className="font-bold text-base">Recent Study Activity</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className={`border-b border-white/10 ${t.muted}`}>
                      <th className="py-2">Date</th>
                      <th className="py-2">Subject</th>
                      <th className="py-2">Topic</th>
                      <th className="py-2">Minutes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sessions.map((s) => (
                      <tr key={s.id} className="border-b border-white/5">
                        <td className="py-2.5">{s.date}</td>
                        <td className="py-2.5 font-semibold">{s.subject}</td>
                        <td className="py-2.5">{s.topic}</td>
                        <td className="py-2.5">{s.minutes} min</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* WORKSPACE 2: DAILY STUDY TRACKER */}
        {activeView === 'tracker' && (
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Daily Study Tracker</h2>
                <p className={`text-sm ${t.muted}`}>Use the live focus timer or log completed study sessions.</p>
              </div>
              <button onClick={() => setActiveView('home')} className={`px-3 py-1.5 rounded-xl border text-xs ${t.card}`}>← Home</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Pomodoro Timer */}
              <div className={`rounded-2xl border p-6 text-center space-y-4 ${t.card}`}>
                <div className="text-xs font-bold uppercase tracking-wider text-blue-400">Focus Pomodoro Timer</div>
                <div className="text-5xl font-mono font-extrabold">{formatTimer(timerSeconds)}</div>
                <div className="flex justify-center gap-2">
                  <button
                    onClick={() => setTimerRunning(!timerRunning)}
                    className={`px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-1.5 ${t.accent}`}
                  >
                    {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>{timerRunning ? 'Pause' : 'Start'}</span>
                  </button>
                  <button
                    onClick={() => { setTimerRunning(false); setTimerSeconds(25 * 60); }}
                    className={`px-4 py-2.5 rounded-xl border text-sm flex items-center gap-1.5 ${t.input}`}
                  >
                    <RotateCcw className="w-4 h-4" /> Reset
                  </button>
                </div>
              </div>

              {/* Log Session Form */}
              <div className={`rounded-2xl border p-6 space-y-3 ${t.card}`}>
                <h3 className="font-bold text-base">Log Study Session</h3>
                <select value={sessionSubject} onChange={(e) => setSessionSubject(e.target.value)} className={`w-full rounded-xl border p-2.5 text-sm ${t.input}`}>
                  <option>Mathematics</option>
                  <option>C Programming</option>
                  <option>Physics</option>
                  <option>Electronics</option>
                  <option>General</option>
                </select>
                <input
                  value={sessionTopic}
                  onChange={(e) => setSessionTopic(e.target.value)}
                  placeholder="Topic studied (e.g., Partial Differentiation)"
                  className={`w-full rounded-xl border p-2.5 text-sm ${t.input}`}
                />
                <input
                  type="number"
                  value={sessionMins}
                  onChange={(e) => setSessionMins(Number(e.target.value))}
                  min={5}
                  max={300}
                  className={`w-full rounded-xl border p-2.5 text-sm ${t.input}`}
                />
                <button
                  onClick={() => {
                    if (!sessionTopic.trim()) return;
                    setSessions((p) => [{ id: Date.now(), date: '2026-12-07', subject: sessionSubject, topic: sessionTopic, minutes: sessionMins }, ...p]);
                    setSessionTopic('');
                  }}
                  className={`w-full py-2.5 rounded-xl text-sm font-semibold ${t.accent}`}
                >
                  + Record Session
                </button>
              </div>
            </div>
          </section>
        )}

        {/* WORKSPACE 3: DAILY STUDY PLANNER */}
        {activeView === 'planner' && (
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Daily Study Planner</h2>
                <p className={`text-sm ${t.muted}`}>Plan your study sessions, manage deadlines and prepare intelligently for exams.</p>
              </div>
              <button onClick={() => setActiveView('home')} className={`px-3 py-1.5 rounded-xl border text-xs ${t.card}`}>← Home</button>
            </div>

            {/* Add a Study Task */}
            <form onSubmit={handleAddTask} className={`rounded-2xl border p-5 space-y-4 ${t.card}`}>
              <h3 className="font-bold text-base">+ Add a study task</h3>
              <input
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="e.g. Complete Unit 2 numerical problems"
                className={`w-full rounded-xl border p-2.5 text-sm ${t.input}`}
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <select value={taskSubject} onChange={(e) => setTaskSubject(e.target.value)} className={`rounded-xl border p-2.5 text-sm ${t.input}`}>
                  <option>Mathematics</option>
                  <option>C Programming</option>
                  <option>Physics</option>
                  <option>General</option>
                </select>
                <input type="date" value={taskDue} onChange={(e) => setTaskDue(e.target.value)} className={`rounded-xl border p-2.5 text-sm ${t.input}`} />
                <select value={taskPriority} onChange={(e) => setTaskPriority(e.target.value)} className={`rounded-xl border p-2.5 text-sm ${t.input}`}>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>Estimated daily time</span>
                  <span className="font-bold text-blue-400">{taskMinutes} mins</span>
                </div>
                <input type="range" min={5} max={240} step={5} value={taskMinutes} onChange={(e) => setTaskMinutes(e.target.value)} className="w-full" />
              </div>
              <button type="submit" className={`w-full py-2.5 rounded-xl text-sm font-semibold ${t.accent}`}>
                + Add to planner
              </button>
            </form>

            {/* Alerts & 7-Day Workload Chart */}
            {overdueTasksCount > 0 && (
              <div className="rounded-xl bg-rose-500/20 border border-rose-500/40 px-4 py-3 text-xs text-rose-200">
                You have {overdueTasksCount} overdue task(s). Consider completing these first.
              </div>
            )}

            <div className={`rounded-2xl border p-5 space-y-4 ${t.card}`}>
              <h3 className="font-bold text-base">Daily workload (Next 7 Days)</h3>
              <div className="grid grid-cols-7 gap-2 items-end h-36 pt-4">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
                  const heights = [65, 50, 95, 60, 60, 80, 45];
                  return (
                    <div key={day} className="flex flex-col items-center gap-1 h-full justify-end">
                      <div style={{ height: `${heights[i]}%` }} className="w-full max-w-[36px] rounded-t-lg bg-sky-400/80" />
                      <span className={`text-[10px] ${t.muted}`}>{day}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Build a Study Plan with AI */}
            <div className={`rounded-2xl border p-5 space-y-3 ${t.card}`}>
              <h3 className="font-bold text-base">Build a study plan with AI</h3>
              <div className="flex gap-2">
                <select value={aiPlanSubject} onChange={(e) => setAiPlanSubject(e.target.value)} className={`flex-1 rounded-xl border p-2.5 text-sm ${t.input}`}>
                  <option>Mathematics</option>
                  <option>C Programming</option>
                  <option>Physics</option>
                </select>
                <button onClick={handleBuildAiStudyPlan} disabled={aiPlanLoading} className={`px-4 py-2.5 rounded-xl text-xs font-semibold ${t.accent}`}>
                  {aiPlanLoading ? 'Building...' : 'Generate Plan'}
                </button>
              </div>
              {aiPlanOutput && <div className="whitespace-pre-wrap text-xs leading-relaxed pt-2">{aiPlanOutput}</div>}
            </div>

            {/* Filterable Study Tasks */}
            <div className={`rounded-2xl border p-5 space-y-3 ${t.card}`}>
              <h3 className="font-bold text-base">Your study tasks</h3>
              <div className="grid grid-cols-3 gap-2">
                <select value={filterSubject} onChange={(e) => setFilterSubject(e.target.value)} className={`rounded-xl border p-2 text-xs ${t.input}`}>
                  <option value="All">All Subjects</option>
                  <option>Mathematics</option>
                  <option>C Programming</option>
                  <option>Physics</option>
                  <option>General</option>
                </select>
                <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className={`rounded-xl border p-2 text-xs ${t.input}`}>
                  <option value="All">All Status</option>
                  <option>Pending</option>
                  <option>Completed</option>
                </select>
                <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)} className={`rounded-xl border p-2 text-xs ${t.input}`}>
                  <option value="All">All Priority</option>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>

              <div className="space-y-2 pt-2">
                {filteredTasks.map((tk) => (
                  <div key={tk.id} className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${t.input}`}>
                    <div>
                      <div className={`font-semibold text-sm ${tk.status === 'Completed' ? 'line-through opacity-60' : ''}`}>{tk.title}</div>
                      <div className={`text-xs ${t.muted}`}>{tk.subject} • Due {tk.due} • {tk.minutes} min • {tk.priority} priority</div>
                    </div>
                    <button
                      onClick={() =>
                        setTasks((p) =>
                          p.map((item) =>
                            item.id === tk.id ? { ...item, status: item.status === 'Completed' ? 'Pending' : 'Completed' } : item
                          )
                        )
                      }
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                        tk.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-300' : t.accentSoft
                      }`}
                    >
                      {tk.status}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* WORKSPACE 4: SMART REVISION */}
        {activeView === 'revision' && (
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Smart Revision</h2>
                <p className={`text-sm ${t.muted}`}>Spaced repetition queue with confidence tracking.</p>
              </div>
              <button onClick={() => setActiveView('home')} className={`px-3 py-1.5 rounded-xl border text-xs ${t.card}`}>← Home</button>
            </div>

            <div className={`rounded-2xl border p-5 space-y-3 ${t.card}`}>
              <h3 className="font-bold text-base">Add Topic to Revision Queue</h3>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  value={newRevTopic}
                  onChange={(e) => setNewRevTopic(e.target.value)}
                  placeholder="Enter topic name..."
                  className={`flex-1 rounded-xl border p-2.5 text-sm ${t.input}`}
                />
                <select value={newRevSubject} onChange={(e) => setNewRevSubject(e.target.value)} className={`rounded-xl border p-2.5 text-sm ${t.input}`}>
                  <option>Mathematics</option>
                  <option>C Programming</option>
                  <option>Physics</option>
                </select>
                <button
                  onClick={() => {
                    if (!newRevTopic.trim()) return;
                    setRevisions((p) => [{ id: Date.now(), topic: newRevTopic, subject: newRevSubject, due: '2026-12-07', reviews: 0, confidence: 'Needs practice' }, ...p]);
                    setNewRevTopic('');
                  }}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold ${t.accent}`}
                >
                  + Add Topic
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {revisions.map((rev) => (
                <div key={rev.id} className={`rounded-2xl border p-5 space-y-3 ${t.card}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-[11px] font-semibold">
                        Due {rev.due}
                      </span>
                      <h3 className="font-bold text-lg mt-1">{rev.topic}</h3>
                      <p className={`text-xs ${t.muted}`}>{rev.subject} • Completed reviews: {rev.reviews} • Confidence: {rev.confidence}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <select value={revConfidence} onChange={(e) => setRevConfidence(e.target.value)} className={`rounded-xl border p-2 text-xs ${t.input}`}>
                      <option>Good</option>
                      <option>Easy</option>
                      <option>Hard</option>
                      <option>Again</option>
                    </select>
                    <button
                      onClick={() =>
                        setRevisions((p) =>
                          p.map((item) =>
                            item.id === rev.id ? { ...item, reviews: item.reviews + 1, confidence: revConfidence, due: '2026-12-12' } : item
                          )
                        )
                      }
                      className={`px-4 py-2 rounded-xl text-xs font-semibold ${t.accent}`}
                    >
                      ✓ Mark as reviewed
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* WORKSPACE 5: PERSONAL AI TUTOR */}
        {activeView === 'tutor' && (
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Personal AI Tutor</h2>
                <p className={`text-sm ${t.muted}`}>Understand concepts, solve doubts and learn at your own pace.</p>
              </div>
              <button onClick={() => setActiveView('home')} className={`px-3 py-1.5 rounded-xl border text-xs ${t.card}`}>← Home</button>
            </div>

            <div className={`rounded-2xl border p-5 space-y-4 ${t.card}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className={`text-xs block mb-1 ${t.muted}`}>Learning source</label>
                  <select value={tutorSource} onChange={(e) => setTutorSource(e.target.value)} className={`w-full rounded-xl border p-2 text-xs ${t.input}`}>
                    <option>General question</option>
                    <option>Use a saved note</option>
                  </select>
                </div>
                <div>
                  <label className={`text-xs block mb-1 ${t.muted}`}>Learning level</label>
                  <select value={tutorLevel} onChange={(e) => setTutorLevel(e.target.value)} className={`w-full rounded-xl border p-2 text-xs ${t.input}`}>
                    <option>First-year engineering</option>
                    <option>Beginner</option>
                    <option>School level</option>
                    <option>Competitive exam</option>
                  </select>
                </div>
                <div>
                  <label className={`text-xs block mb-1 ${t.muted}`}>Teaching style</label>
                  <select value={tutorStyle} onChange={(e) => setTutorStyle(e.target.value)} className={`w-full rounded-xl border p-2 text-xs ${t.input}`}>
                    <option>Step-by-step explanation</option>
                    <option>Concise summary</option>
                    <option>Exam-focused</option>
                  </select>
                </div>
                <div>
                  <label className={`text-xs block mb-1 ${t.muted}`}>Learning mode</label>
                  <select value={tutorMode} onChange={(e) => setTutorMode(e.target.value)} className={`w-full rounded-xl border p-2 text-xs ${t.input}`}>
                    <option>Understand a concept</option>
                    <option>Mathematical problem explanation</option>
                    <option>Exam preparation</option>
                    <option>Quick revision</option>
                    <option>Concept comparison</option>
                  </select>
                </div>
              </div>

              {/* Conversation History */}
              <div className={`rounded-xl border p-4 min-h-[200px] max-h-[380px] overflow-y-auto space-y-3 ${t.input}`}>
                {tutorChat.length === 0 ? (
                  <p className={`text-xs ${t.muted}`}>Start by asking your first question (e.g., "Explain Davisson-Germer experiment step by step").</p>
                ) : (
                  tutorChat.map((m, i) => (
                    <div key={i} className={`p-3 rounded-xl text-xs whitespace-pre-wrap leading-relaxed ${m.role === 'user' ? 'bg-blue-600/25 border border-blue-400/30 ml-6' : 'bg-white/5 mr-6'}`}>
                      <div className="font-bold mb-1">{m.role === 'user' ? 'You' : 'NoteGenius Tutor'}</div>
                      {m.text}
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={handleAskTutor} className="space-y-2">
                <textarea
                  rows={2}
                  value={tutorInput}
                  onChange={(e) => setTutorInput(e.target.value)}
                  placeholder="Example: Explain the Davisson-Germer experiment step by step."
                  className={`w-full rounded-xl border p-3 text-sm ${t.input}`}
                />
                <button type="submit" disabled={tutorLoading} className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 ${t.accent}`}>
                  <Send className="w-4 h-4" />
                  <span>{tutorLoading ? 'Your personal tutor is preparing an explanation...' : 'Ask NoteGenius Tutor'}</span>
                </button>
              </form>
            </div>
          </section>
        )}

        {/* WORKSPACE 6: ANSWER EVALUATOR */}
        {activeView === 'evaluator' && (
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Answer Evaluator</h2>
                <p className={`text-sm ${t.muted}`}>Grade practice answers or handwritten answer sheets and spot missing points.</p>
              </div>
              <button onClick={() => setActiveView('home')} className={`px-3 py-1.5 rounded-xl border text-xs ${t.card}`}>← Home</button>
            </div>

            <div className={`rounded-2xl border p-5 space-y-4 ${t.card}`}>
              <input
                value={evalQuestion}
                onChange={(e) => setEvalQuestion(e.target.value)}
                placeholder="Enter the exam question..."
                className={`w-full rounded-xl border p-3 text-sm ${t.input}`}
              />
              <textarea
                rows={4}
                value={evalAnswer}
                onChange={(e) => setEvalAnswer(e.target.value)}
                placeholder="Type your practice answer here..."
                className={`w-full rounded-xl border p-3 text-sm ${t.input}`}
              />
              <button onClick={handleEvaluateAnswer} disabled={evalLoading} className={`w-full py-3 rounded-xl font-semibold text-sm ${t.accent}`}>
                {evalLoading ? 'Evaluating Answer...' : 'Evaluate My Answer'}
              </button>
              {evalResult && <div className="whitespace-pre-wrap text-sm leading-relaxed pt-2 border-t border-white/10">{evalResult}</div>}
            </div>
          </section>
        )}

        {/* WORKSPACE 7: LEARNING ANALYTICS */}
        {activeView === 'analytics' && (
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Learning Analytics</h2>
                <p className={`text-sm ${t.muted}`}>Subject time breakdown and consistency metrics.</p>
              </div>
              <button onClick={() => setActiveView('home')} className={`px-3 py-1.5 rounded-xl border text-xs ${t.card}`}>← Home</button>
            </div>

            <div className={`rounded-2xl border p-5 space-y-4 ${t.card}`}>
              <h3 className="font-bold text-base">Subject Distribution</h3>
              {['Mathematics', 'C Programming', 'Physics'].map((subj) => {
                const mins = sessions.filter((s) => s.subject === subj).reduce((a, b) => a + b.minutes, 0);
                const pct = totalStudyMinutes ? Math.round((mins / totalStudyMinutes) * 100) : 0;
                return (
                  <div key={subj} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>{subj}</span>
                      <span>{mins} mins ({pct}%)</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
                      <div style={{ width: `${pct}%` }} className="h-full bg-blue-500 rounded-full" />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* WORKSPACE 8: ADVANCED MATH LAB */}
        {activeView === 'mathlab' && (
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Advanced Math Lab</h2>
                <p className={`text-sm ${t.muted}`}>Step-by-step AI Math Solver and interactive 2D function plotter.</p>
              </div>
              <button onClick={() => setActiveView('home')} className={`px-3 py-1.5 rounded-xl border text-xs ${t.card}`}>← Home</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className={`rounded-2xl border p-5 space-y-3 ${t.card}`}>
                <h3 className="font-bold text-base">Step-by-Step Math Solver</h3>
                <textarea
                  rows={3}
                  value={mathProblem}
                  onChange={(e) => setMathProblem(e.target.value)}
                  placeholder="e.g. Find the divergence of F = xy^2 i + 2x^2yz j - 3yz^2 k at (1, -1, 1)"
                  className={`w-full rounded-xl border p-3 text-sm ${t.input}`}
                />
                <button onClick={handleSolveMath} disabled={mathLoading} className={`w-full py-2.5 rounded-xl text-sm font-semibold ${t.accent}`}>
                  {mathLoading ? 'Solving...' : 'Solve Step-by-Step'}
                </button>
                {mathSolution && <div className="whitespace-pre-wrap text-xs leading-relaxed pt-2">{mathSolution}</div>}
              </div>

              <div className={`rounded-2xl border p-5 space-y-3 ${t.card}`}>
                <h3 className="font-bold text-base">2D Function Plotter</h3>
                <input
                  value={plotExpr}
                  onChange={(e) => setPlotExpr(e.target.value)}
                  placeholder="e.g. Math.sin(x) + 0.3 * x"
                  className={`w-full rounded-xl border p-2.5 text-xs font-mono ${t.input}`}
                />
                <div className="rounded-xl bg-slate-950 border border-white/10 p-2 flex justify-center">
                  <svg viewBox="0 0 300 180" className="w-full h-44">
                    <line x1="0" y1="90" x2="300" y2="90" stroke="#334155" strokeWidth="1" />
                    <line x1="150" y1="0" x2="150" y2="180" stroke="#334155" strokeWidth="1" />
                    <polyline fill="none" stroke="#38bdf8" strokeWidth="2.5" points={generatePlotPoints()} />
                  </svg>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Android Sticky Bottom Navigation Bar */}
      <nav className={`lg:hidden fixed bottom-0 inset-x-0 z-40 border-t backdrop-blur-md pb-[env(safe-area-inset-bottom)] ${t.nav}`}>
        <div className="grid grid-cols-5 h-16">
          {[
            ['home', 'Home', Home],
            ['tracker', 'Tracker', Clock],
            ['planner', 'Planner', ListTodo],
            ['tutor', 'AI Tutor', MessageSquare],
            ['dashboard', 'Stats', BarChart3]
          ].map(([id, label, Icon]) => (
            <button
              key={id}
              onClick={() => setActiveView(id)}
              className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium ${
                activeView === id ? 'text-blue-400' : t.muted
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Settings &
