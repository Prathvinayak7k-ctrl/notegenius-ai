import React, { useState, useEffect, useRef } from 'react';
import {
  Camera,
  Upload,
  BookOpen,
  Calculator,
  MessageSquare,
  Settings,
  Sparkles,
  Trash2,
  Copy,
  Check,
  Send,
  Plus,
  X,
  FileText,
  Loader2,
  Key,
  Search
} from 'lucide-react';

async function callGemini(apiKey, parts, systemText = '') {
  const models = [
    'gemini-3.1-flash-lite',
    'gemini-3.5-flash-lite',
    'gemini-3.6-flash',
    'gemini-4-hydrogen',
    'gemini-3.8-flash'
  ];
  let lastError = 'Request failed';

  for (const model of models) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
        apiKey.trim()
      )}`;
      const body = {
        contents: [{ role: 'user', parts }],
        ...(systemText ? { systemInstruction: { parts: [{ text: systemText }] } } : {})
      };

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      const data = await res.json();
      if (res.ok) {
        const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join('') || '';
        if (text) return text;
      }
      lastError = `[${model}] ${data?.error?.message || `HTTP ${res.status}`}`;
      if (res.status === 400 || res.status === 401 || res.status === 403) break;
    } catch (err) {
      lastError = `[${model}] ${err.message}`;
    }
  }
  throw new Error(lastError);
}


function readImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const preview = reader.result;
      const base64 = preview.split(',')[1];
      resolve({ preview, base64, mimeType: file.type || 'image/jpeg' });
    };
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.readAsDataURL(file);
  });
}

export default function App() {
  const [activeTab, setActiveTab] = useState('scan');
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('notegenius_api_key') || '');
  const [keyDraft, setKeyDraft] = useState(apiKey);
  const [showSettings, setShowSettings] = useState(false);

  // Notes state (persisted offline)
  const [notes, setNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('notegenius_notes') || '[]');
    } catch {
      return [];
    }
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [manualTitle, setManualTitle] = useState('');
  const [manualBody, setManualBody] = useState('');
  const [showNewNote, setShowNewNote] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  // Scanner / OCR state
  const [scanImage, setScanImage] = useState(null);
  const [scanMode, setScanMode] = useState('notes');
  const [scanResult, setScanResult] = useState('');
  const [scanLoading, setScanLoading] = useState(false);
  const [scanError, setScanError] = useState('');
  const cameraInputRef = useRef(null);
  const galleryInputRef = useRef(null);

  // Tutor Chat state
  const [messages, setMessages] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('notegenius_chat') || '[]');
      return saved.length
        ? saved
        : [
            {
              role: 'ai',
              text: 'Hi! I am your NoteGenius AI Tutor. Ask me to explain any concept, summarize topics, or quiz you for exams.'
            }
          ];
    } catch {
      return [];
    }
  });
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  // Math state
  const [calcExpr, setCalcExpr] = useState('');
  const [calcOut, setCalcOut] = useState('');
  const [mathPrompt, setMathPrompt] = useState('');
  const [mathImage, setMathImage] = useState(null);
  const [mathSolution, setMathSolution] = useState('');
  const [mathLoading, setMathLoading] = useState(false);
  const [mathError, setMathError] = useState('');
  const mathFileRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('notegenius_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('notegenius_chat', JSON.stringify(messages));
  }, [messages]);

  const saveApiKey = () => {
    const cleaned = keyDraft.trim();
    setApiKey(cleaned);
    localStorage.setItem('notegenius_api_key', cleaned);
    setShowSettings(false);
  };

  const handleCopy = (id, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const saveToNotes = (title, content, tag = 'Scanned') => {
    const item = {
      id: Date.now(),
      title: title || `Study Note (${new Date().toLocaleDateString()})`,
      content,
      tag,
      date: new Date().toLocaleString()
    };
    setNotes((prev) => [item, ...prev]);
  };

  const handleScanPick = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setScanError('');
    setScanResult('');
    try {
      const img = await readImageFile(file);
      setScanImage(img);
    } catch (err) {
      setScanError(err.message);
    }
  };

  const runOCR = async () => {
    if (!scanImage) return;
    if (!apiKey) {
      setShowSettings(true);
      return;
    }
    setScanLoading(true);
    setScanError('');
    const prompts = {
      notes:
        'Transcribe all text from this image accurately, then organize it into clean structured study notes with a clear title, bullet points, and key takeaways.',
      summary:
        'Read the content in this image and create a concise exam revision summary with key definitions and formulas.',
      quiz:
        'Read the study material in this image and generate 5 practice exam questions with clear answers.'
    };
    try {
      const output = await callGemini(apiKey, [
        { text: prompts[scanMode] },
        { inline_data: { mime_type: scanImage.mimeType, data: scanImage.base64 } }
      ]);
      setScanResult(output);
    } catch (err) {
      setScanError(err.message);
    } finally {
      setScanLoading(false);
    }
  };

  const sendChat = async () => {
    const text = chatInput.trim();
    if (!text || chatLoading) return;
    if (!apiKey) {
      setShowSettings(true);
      return;
    }
    const nextMessages = [...messages, { role: 'user', text }];
    setMessages(nextMessages);
    setChatInput('');
    setChatLoading(true);
    try {
      const recentContext = nextMessages
        .slice(-6)
        .map((m) => `${m.role === 'user' ? 'Student' : 'Tutor'}: ${m.text}`)
        .join('\n');
      const reply = await callGemini(
        apiKey,
        [{ text: recentContext }],
        'You are NoteGenius AI, a clear, supportive study tutor. Give step-by-step explanations and concise examples.'
      );
      setMessages((prev) => [...prev, { role: 'ai', text: reply }]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: 'ai', text: `Error: ${err.message}` }]);
    } finally {
      setChatLoading(false);
    }
  };

  const evaluateQuickCalc = () => {
    const clean = calcExpr.trim();
    if (!clean) return;
    if (!/^[0-9+\-*/().\s^%]+$/.test(clean)) {
      setCalcOut('Use numbers and + - * / ^ ( ) only');
      return;
    }
    try {
      const safeExpr = clean.replace(/\^/g, '**');
      const result = Function(`"use strict"; return (${safeExpr})`)();
      setCalcOut(String(result));
    } catch {
      setCalcOut('Invalid expression');
    }
  };

  const handleMathImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const img = await readImageFile(file);
      setMathImage(img);
    } catch (err) {
      setMathError(err.message);
    }
  };

  const solveMathWithAI = async () => {
    if (!mathPrompt.trim() && !mathImage) return;
    if (!apiKey) {
      setShowSettings(true);
      return;
    }
    setMathLoading(true);
    setMathError('');
    try {
      const parts = [
        {
          text:
            mathPrompt.trim() ||
            'Solve the math problem in this image step-by-step. Show every formula used and state the final answer clearly.'
        }
      ];
      if (mathImage) {
        parts.push({ inline_data: { mime_type: mathImage.mimeType, data: mathImage.base64 } });
      }
      const reply = await callGemini(
        apiKey,
        parts,
        'You are an expert mathematics tutor. Provide accurate, step-by-step derivations and verify the final answer.'
      );
      setMathSolution(reply);
    } catch (err) {
      setMathError(err.message);
    } finally {
      setMathLoading(false);
    }
  };

  const filteredNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col max-w-2xl mx-auto">
      {/* Top Header */}
      <header className="sticky top-0 z-20 bg-slate-900/95 backdrop-blur border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-white shadow">
            NG
          </div>
          <div>
            <h1 className="font-bold text-base leading-tight">NoteGenius AI</h1>
            <p className="text-xs text-slate-400">Study Companion • Offline Ready</p>
          </div>
        </div>
        <button
          onClick={() => {
            setKeyDraft(apiKey);
            setShowSettings(true);
          }}
          className="relative p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200"
          aria-label="Settings"
        >
          <Settings className="w-5 h-5" />
          {!apiKey && (
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-amber-400 ring-2 ring-slate-900" />
          )}
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 pb-24 space-y-4">
        {/* TAB 1: CAMERA OCR SCANNER */}
        {activeTab === 'scan' && (
          <div className="space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-400" />
                <h2 className="font-semibold">Smart Note Scanner (OCR)</h2>
              </div>
              <p className="text-xs text-slate-400">
                Snap or upload handwritten notes, whiteboard photos, or textbook pages.
              </p>

              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleScanPick}
                className="hidden"
              />
              <input
                ref={galleryInputRef}
                type="file"
                accept="image/*"
                onChange={handleScanPick}
                className="hidden"
              />

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => cameraInputRef.current?.click()}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-medium text-sm"
                >
                  <Camera className="w-4 h-4" /> Take Photo
                </button>
                <button
                  onClick={() => galleryInputRef.current?.click()}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 font-medium text-sm"
                >
                  <Upload className="w-4 h-4" /> Upload Image
                </button>
              </div>

              {scanImage && (
                <div className="space-y-3 pt-2">
                  <img
                    src={scanImage.preview}
                    alt="Selected note"
                    className="w-full max-h-60 object-contain rounded-xl bg-black border border-slate-800"
                  />
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'notes', label: 'Clean Notes' },
                      { id: 'summary', label: 'Summary' },
                      { id: 'quiz', label: 'Exam Quiz' }
                    ].map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setScanMode(m.id)}
                        className={`py-2 rounded-lg text-xs font-medium border ${
                          scanMode === m.id
                            ? 'bg-blue-600/20 border-blue-500 text-blue-300'
                            : 'bg-slate-800 border-slate-700 text-slate-300'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={runOCR}
                    disabled={scanLoading}
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 font-semibold text-sm flex items-center justify-center gap-2"
                  >
                    {scanLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Analyzing with Gemini...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" /> Extract & Generate
                      </>
                    )}
                  </button>
                </div>
              )}

              {scanError && (
                <p className="text-xs text-red-400 bg-red-950/40 border border-red-900 rounded-xl p-3">
                  {scanError}
                </p>
              )}
            </div>

            {scanResult && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-sm text-blue-300">Extracted Output</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleCopy('scan', scanResult)}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-xs flex items-center gap-1"
                    >
                      {copiedId === 'scan' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      Copy
                    </button>
                    <button
                      onClick={() => {
                        saveToNotes(`Scanned ${scanMode.toUpperCase()}`, scanResult, scanMode);
                        setActiveTab('notes');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-blue-600 text-xs font-medium"
                    >
                      Save Offline
                    </button>
                  </div>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-sm text-slate-200 leading-relaxed">
                  {scanResult}
                </pre>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: OFFLINE NOTES LIBRARY */}
        {activeTab === 'notes' && (
          <div className="space-y-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search saved notes..."
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm outline-none focus:border-blue-500"
                />
              </div>
              <button
                onClick={() => setShowNewNote((v) => !v)}
                className="px-3.5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-sm font-medium flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> New
              </button>
            </div>

            {showNewNote && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
                <input
                  value={manualTitle}
                  onChange={(e) => setManualTitle(e.target.value)}
                  placeholder="Note title..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm outline-none focus:border-blue-500"
                />
                <textarea
                  rows={4}
                  value={manualBody}
                  onChange={(e) => setManualBody(e.target.value)}
                  placeholder="Write your offline study note..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm outline-none focus:border-blue-500"
                />
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setShowNewNote(false)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      if (!manualBody.trim()) return;
                      saveToNotes(manualTitle.trim() || 'Quick Note', manualBody.trim(), 'Manual');
                      setManualTitle('');
                      setManualBody('');
                      setShowNewNote(false);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 text-xs font-medium"
                  >
                    Save Note
                  </button>
                </div>
              </div>
            )}

            {filteredNotes.length === 0 ? (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-slate-400 space-y-2">
                <FileText className="w-8 h-8 mx-auto text-slate-600" />
                <p className="text-sm">No notes saved yet. Scan a page or tap New to add one offline.</p>
              </div>
            ) : (
              filteredNotes.map((note) => (
                <div key={note.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-sm">{note.title}</h3>
                      <p className="text-[11px] text-slate-400">
                        {note.tag} • {note.date}
                      </p>
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => handleCopy(note.id, note.content)}
                        className="p-1.5 rounded-lg bg-slate-800 text-slate-300"
                      >
                        {copiedId === note.id ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      </button>
                      <button
                        onClick={() => setNotes((prev) => prev.filter((n) => n.id !== note.id))}
                        className="p-1.5 rounded-lg bg-slate-800 text-red-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-sm text-slate-300 leading-relaxed">
                    {note.content}
                  </pre>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 3: PERSONAL AI TUTOR */}
        {activeTab === 'tutor' && (
          <div className="flex flex-col h-[72vh] bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
            <div className="px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
              <span className="text-sm font-semibold">Personal AI Tutor</span>
              <button
                onClick={() =>
                  setMessages([{ role: 'ai', text: 'Chat cleared. What topic are we studying next?' }])
                }
                className="text-xs text-slate-400 hover:text-slate-200"
              >
                Clear
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm whitespace-pre-wrap ${
                    m.role === 'user'
                      ? 'ml-auto bg-blue-600 text-white'
                      : 'mr-auto bg-slate-800 text-slate-100'
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {chatLoading && (
                <div className="mr-auto bg-slate-800 rounded-2xl px-3.5 py-2.5 text-sm text-slate-400 flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Thinking...
                </div>
              )}
            </div>
            <div className="p-3 border-t border-slate-800 flex gap-2">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendChat()}
                placeholder="Ask a study question..."
                className="flex-1 px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm outline-none focus:border-blue-500"
              />
              <button
                onClick={sendChat}
                disabled={chatLoading}
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 4: MATH TOOLS */}
        {activeTab === 'math' && (
          <div className="space-y-4">
            {/* Offline Calculator */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
              <h2 className="font-semibold text-sm flex items-center gap-2">
                <Calculator className="w-4 h-4 text-emerald-400" /> Quick Offline Calculator
              </h2>
              <div className="flex gap-2">
                <input
                  value={calcExpr}
                  onChange={(e) => setCalcExpr(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && evaluateQuickCalc()}
                  placeholder="e.g. (25 * 4) + 3^2"
                  className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm outline-none focus:border-emerald-500"
                />
                <button
                  onClick={evaluateQuickCalc}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-sm font-semibold"
                >
                  =
                </button>
              </div>
              {calcOut && (
                <div className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm font-mono text-emerald-300">
                  Result: {calcOut}
                </div>
              )}
            </div>

            {/* AI Step-by-Step Solver */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
              <h2 className="font-semibold text-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-400" /> AI Step-by-Step Math Solver
              </h2>
              <textarea
                rows={3}
                value={mathPrompt}
                onChange={(e) => setMathPrompt(e.target.value)}
                placeholder="Type an equation, integral, or proof—or attach a photo below..."
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm outline-none focus:border-blue-500"
              />
              <input
                ref={mathFileRef}
                type="file"
                accept="image/*"
                onChange={handleMathImage}
                className="hidden"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => mathFileRef.current?.click()}
                  className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs flex items-center gap-1.5"
                >
                  <Camera className="w-4 h-4" /> {mathImage ? 'Change Photo' : 'Attach Photo'}
                </button>
                <button
                  onClick={solveMathWithAI}
                  disabled={mathLoading}
                  className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-sm font-semibold flex items-center justify-center gap-2"
                >
                  {mathLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Solve Step-by-Step'}
                </button>
              </div>
              {mathImage && (
                <img
                  src={mathImage.preview}
                  alt="Math problem"
                  className="w-full max-h-44 object-contain rounded-xl bg-black border border-slate-800"
                />
              )}
              {mathError && <p className="text-xs text-red-400">{mathError}</p>}
              {mathSolution && (
                <div className="pt-2 border-t border-slate-800 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold text-blue-300">Solution</span>
                    <button
                      onClick={() => saveToNotes('Math Solution', mathSolution, 'Math')}
                      className="text-xs px-2.5 py-1 rounded-lg bg-slate-800 text-blue-300"
                    >
                      Save to Notes
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-sm text-slate-200 leading-relaxed">
                    {mathSolution}
                  </pre>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-2xl mx-auto bg-slate-900/95 backdrop-blur border-t border-slate-800 grid grid-cols-4 px-2 py-2">
        {[
          { id: 'scan', label: 'Scan', icon: Camera },
          { id: 'notes', label: 'Notes', icon: BookOpen },
          { id: 'tutor', label: 'Tutor', icon: MessageSquare },
          { id: 'math', label: 'Math', icon: Calculator }
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center py-1.5 rounded-xl text-xs font-medium ${
                active ? 'text-blue-400 bg-blue-600/10' : 'text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold flex items-center gap-2">
                <Key className="w-4 h-4 text-blue-400" /> Gemini API Settings
              </h2>
              <button onClick={() => setShowSettings(false)} className="p-1 text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Your API key is stored only on this device. Get a free key from{' '}
              <span className="text-blue-400">aistudio.google.com</span>.
            </p>
            <input
              type="password"
              value={keyDraft}
              onChange={(e) => setKeyDraft(e.target.value)}
              placeholder="Paste AIza... Gemini API key"
              className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm outline-none focus:border-blue-500"
            />
            <button
              onClick={saveApiKey}
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold text-sm"
            >
              Save &amp; Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
