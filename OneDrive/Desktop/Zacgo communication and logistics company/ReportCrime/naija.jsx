import React, { useState, useEffect, useRef } from "react";
import {
  Shield,
  AlertTriangle,
  MapPin,
  Bell,
  User,
  ChevronRight,
  Info,
  Navigation,
  Camera,
  EyeOff,
  Phone,
  CheckCircle,
  BarChart3,
  Clock,
  Sparkles,
  Send,
  Loader2,
  BrainCircuit,
} from "lucide-react";

// --- API Helper ---
const apiKey = ""; // Environment provides key
const callGemini = async (prompt, systemPrompt = "") => {
  let retries = 0;
  const delays = [1000, 2000, 4000, 8000, 16000];

  while (retries < 5) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            systemInstruction: systemPrompt
              ? { parts: [{ text: systemPrompt }] }
              : undefined,
          }),
        },
      );

      if (!response.ok) throw new Error("API Error");
      const data = await response.json();
      return (
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No response generated."
      );
    } catch (error) {
      if (retries === 4)
        return "Connection failed after multiple retries. Please try again later.";
      await new Promise((res) => setTimeout(res, delays[retries]));
      retries++;
    }
  }
};

const App = () => {
  const [activeTab, setActiveTab] = useState("report");
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [isAnswering, setIsAnswering] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState([
    {
      role: "ai",
      text: "Hello! I am your ✨ AI Safety Assistant. How can I help you today?",
    },
  ]);

  const [reports, setReports] = useState([
    {
      id: 1,
      type: "Robbery",
      location: "Ikeja, Lagos",
      status: "Investigating",
      timestamp: "2 hours ago",
      priority: "High",
      anonymous: false,
      description: "Armed robbery incident near the bus stop.",
    },
  ]);

  const [form, setForm] = useState({
    type: "",
    location: "",
    description: "",
    anonymous: false,
    media: [],
  });

  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef(null);

  // --- Gemini Feature: Enhance Report ---
  const handleEnhanceReport = async () => {
    if (!form.description) return;
    setIsEnhancing(true);
    const prompt = `Professionalize and structure this crime report for the Nigerian Police Force. Improve the grammar and clarity without adding fake facts. Keep it concise. Input: ${form.description}`;
    const systemPrompt =
      "You are an expert crime analyst for NaijaGuard. You take rough citizen descriptions and turn them into professional, actionable law enforcement reports.";

    const result = await callGemini(prompt, systemPrompt);
    setForm({ ...form, description: result });
    setIsEnhancing(false);
  };

  // --- Gemini Feature: AI Safety Assistant ---
  const handleAskAI = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatHistory((prev) => [...prev, { role: "user", text: userMsg }]);
    setChatInput("");
    setIsAnswering(true);

    const systemPrompt =
      "You are a Nigerian Safety Expert. Provide helpful advice on Nigerian laws (EFCC, Police, NDLEA), safety tips for different states, and how to use the NaijaGuard app. Always be respectful and professional.";
    const result = await callGemini(userMsg, systemPrompt);

    setChatHistory((prev) => [...prev, { role: "ai", text: result }]);
    setIsAnswering(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.type || !form.location) return;

    const newReport = {
      id: reports.length + 1,
      ...form,
      status: "Pending",
      timestamp: "Just now",
      priority: "Normal",
    };

    setReports([newReport, ...reports]);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({
        type: "",
        location: "",
        description: "",
        anonymous: false,
        media: [],
      });
      setActiveTab("feed");
    }, 2000);
  };

  // Handle file uploads
  const handleMediaUpload = (e) => {
    const files = Array.from(e.target.files || []);
    const newMedia = files.map((file) => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      type: file.type,
      file: file,
    }));
    setForm({ ...form, media: [...form.media, ...newMedia] });
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeMedia = (id) => {
    setForm({ ...form, media: form.media.filter((m) => m.id !== id) });
  };

  const CrimeTypeCard = ({ type, icon: Icon, color }) => (
    <button
      type="button"
      onClick={() => setForm({ ...form, type })}
      className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
        form.type === type
          ? "border-emerald-600 bg-emerald-50 shadow-sm"
          : "border-gray-100 hover:border-emerald-200 bg-white"
      }`}
    >
      <div className={`p-3 rounded-full ${color} mb-2 shadow-sm`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <span className="text-[12px] font-bold text-gray-700 uppercase tracking-tight">
        {type}
      </span>
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-emerald-950 text-white p-4 shadow-xl sticky top-0 z-50 border-b border-emerald-800">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500 p-1.5 rounded-lg">
              <Shield className="w-6 h-6 text-emerald-950" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tighter leading-none text-white">
                NAIJAGUARD
              </h1>
              <p className="text-[9px] uppercase font-bold tracking-[0.2em] text-emerald-400 opacity-80 mt-1">
                Federal Security Portal
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:bg-white/10 rounded-full transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 bg-red-500 border-2 border-emerald-950 text-[8px] font-black w-4 h-4 flex items-center justify-center rounded-full">
                3
              </span>
            </button>
            <div className="w-9 h-9 rounded-full bg-emerald-800 border-2 border-emerald-500 flex items-center justify-center shadow-inner">
              <User className="w-5 h-5 text-emerald-200" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-2xl mx-auto w-full p-4 pb-28">
        {activeTab === "report" && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="mb-6">
              <h2 className="text-2xl font-black text-slate-800">
                Incident Report
              </h2>
              <p className="text-slate-500 text-sm font-medium">
                Verified reports are prioritized by law enforcement.
              </p>
            </div>

            {submitted ? (
              <div className="bg-white p-12 rounded-3xl shadow-xl border border-emerald-100 text-center flex flex-col items-center">
                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="w-12 h-12 text-emerald-600" />
                </div>
                <h3 className="text-xl font-black text-slate-800 tracking-tight">
                  Report Logged Successfully
                </h3>
                <p className="text-slate-500 mt-2 text-sm leading-relaxed max-w-xs">
                  Your report has been encrypted and sent to the Nigerian Police
                  Command.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <section>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3">
                    Classification
                  </label>
                  <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                    <CrimeTypeCard
                      type="Robbery"
                      icon={AlertTriangle}
                      color="bg-rose-500"
                    />
                    <CrimeTypeCard
                      type="Assault"
                      icon={Shield}
                      color="bg-amber-600"
                    />
                    <CrimeTypeCard
                      type="Fraud"
                      icon={Info}
                      color="bg-indigo-500"
                    />
                    <CrimeTypeCard
                      type="Vandal"
                      icon={Navigation}
                      color="bg-violet-500"
                    />
                  </div>
                </section>

                <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">
                      Primary Location
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3.5 top-3.5 w-5 h-5 text-emerald-500" />
                      <input
                        type="text"
                        placeholder="State, LGA, or Street Name"
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50 focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-medium text-slate-800"
                        value={form.location}
                        onChange={(e) =>
                          setForm({ ...form, location: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide">
                        Incident Narrative
                      </label>
                      <button
                        type="button"
                        onClick={handleEnhanceReport}
                        disabled={!form.description || isEnhancing}
                        className="flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-[10px] font-black hover:bg-emerald-200 disabled:opacity-50 transition-all uppercase tracking-tighter"
                      >
                        {isEnhancing ? (
                          <Loader2 size={12} className="animate-spin" />
                        ) : (
                          <Sparkles size={12} />
                        )}
                        ✨ Enhance with AI
                      </button>
                    </div>
                    <textarea
                      rows="5"
                      placeholder="Explain what happened..."
                      className="w-full p-4 rounded-2xl border border-slate-200 bg-slate-50 focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-medium text-slate-800 resize-none"
                      value={form.description}
                      onChange={(e) =>
                        setForm({ ...form, description: e.target.value })
                      }
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">
                      📸 Media Evidence (Optional)
                    </label>
                    <div className="space-y-3">
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="border-2 border-dashed border-emerald-300 rounded-2xl p-6 text-center cursor-pointer hover:bg-emerald-50 transition-colors group"
                      >
                        <input
                          ref={fileInputRef}
                          type="file"
                          multiple
                          accept="image/*,video/*"
                          onChange={handleMediaUpload}
                          className="hidden"
                        />
                        <Camera className="w-8 h-8 text-emerald-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                        <p className="text-sm font-bold text-slate-600">
                          Click to upload or drag images/videos
                        </p>
                        <p className="text-[10px] text-slate-400 font-medium mt-1">
                          Support: PNG, JPG, MP4 (Max 50MB)
                        </p>
                      </div>

                      {form.media.length > 0 && (
                        <div className="space-y-2">
                          <p className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                            Uploaded Files ({form.media.length})
                          </p>
                          <div className="space-y-2">
                            {form.media.map((file) => (
                              <div
                                key={file.id}
                                className="flex items-center justify-between p-3 bg-emerald-50 rounded-xl border border-emerald-200"
                              >
                                <div className="flex items-center gap-2 flex-1">
                                  <Camera className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-slate-700 truncate">
                                      {file.name}
                                    </p>
                                    <p className="text-[9px] text-slate-500">
                                      {(file.size / 1024 / 1024).toFixed(2)} MB
                                    </p>
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeMedia(file.id)}
                                  className="text-red-500 hover:text-red-700 font-bold text-lg ml-2"
                                >
                                  ×
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-xl transition-colors ${form.anonymous ? "bg-emerald-600 shadow-md" : "bg-slate-300"}`}
                      >
                        <EyeOff className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-700">
                          Anonymous Filing
                        </p>
                        <p className="text-[10px] text-slate-500 font-medium">
                          Identity hidden from public records.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setForm({ ...form, anonymous: !form.anonymous })
                      }
                      className={`w-12 h-6 rounded-full relative transition-colors ${form.anonymous ? "bg-emerald-600 shadow-inner" : "bg-slate-300"}`}
                    >
                      <div
                        className={`absolute top-1 bg-white w-4 h-4 rounded-full transition-all shadow-md ${form.anonymous ? "right-1" : "left-1"}`}
                      ></div>
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-900 hover:bg-emerald-950 text-white font-black py-4.5 rounded-2xl shadow-xl shadow-emerald-900/20 transition-all active:scale-[0.98] flex items-center justify-center gap-3 text-lg tracking-tight"
                >
                  <Shield size={22} className="text-emerald-400" />
                  FILE OFFICIAL REPORT
                </button>
              </form>
            )}
          </div>
        )}

        {activeTab === "chat" && (
          <div className="flex flex-col h-[65vh] animate-in fade-in zoom-in-95 duration-300">
            <div className="mb-4">
              <h2 className="text-2xl font-black text-slate-800">
                ✨ AI Safety Desk
              </h2>
              <p className="text-slate-500 text-sm font-medium">
                Ask about laws, rights, or safety procedures.
              </p>
            </div>

            <div className="flex-1 bg-white rounded-3xl border border-slate-200 shadow-sm p-4 overflow-y-auto space-y-4 mb-4">
              {chatHistory.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === "ai" ? "justify-start" : "justify-end"}`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl text-sm font-medium leading-relaxed ${
                      msg.role === "ai"
                        ? "bg-emerald-50 text-emerald-900 rounded-tl-none border border-emerald-100 shadow-sm"
                        : "bg-emerald-900 text-white rounded-tr-none shadow-md"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isAnswering && (
                <div className="flex justify-start">
                  <div className="bg-slate-50 p-3 rounded-2xl animate-pulse flex items-center gap-2">
                    <BrainCircuit size={16} className="text-emerald-500" />
                    <span className="text-xs font-bold text-slate-400 tracking-wider">
                      AI ANALYZING...
                    </span>
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleAskAI} className="relative">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask ✨ AI Assistant..."
                className="w-full pl-5 pr-14 py-4 rounded-2xl border-2 border-slate-200 focus:border-emerald-500 outline-none bg-white font-medium shadow-lg transition-all"
              />
              <button
                type="submit"
                disabled={isAnswering || !chatInput.trim()}
                className="absolute right-2 top-2 bottom-2 w-12 bg-emerald-900 text-white rounded-xl flex items-center justify-center hover:bg-emerald-950 disabled:opacity-50 transition-all shadow-md"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        )}

        {activeTab === "feed" && (
          <div className="animate-in slide-in-from-right-4 duration-500">
            <h2 className="text-2xl font-black text-slate-800 mb-6 tracking-tight">
              Public Activity
            </h2>
            <div className="space-y-4">
              {reports.map((report) => (
                <div
                  key={report.id}
                  className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex gap-4 hover:border-emerald-200 transition-colors group"
                >
                  <div className="flex-shrink-0">
                    <div
                      className={`p-4 rounded-2xl ${report.type === "Robbery" ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-600"} transition-transform group-hover:scale-110 shadow-sm`}
                    >
                      {report.type === "Robbery" ? (
                        <AlertTriangle size={24} />
                      ) : (
                        <Shield size={24} />
                      )}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-black text-slate-800 uppercase text-xs tracking-wider">
                        {report.type}
                      </h3>
                      <span
                        className={`text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest ${report.status === "Investigating" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}
                      >
                        {report.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-400 text-[10px] font-black uppercase mb-3 tracking-tighter">
                      <div className="flex items-center gap-1">
                        <MapPin size={10} className="text-emerald-500" />
                        <span>{report.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={10} />
                        <span>{report.timestamp}</span>
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 font-medium leading-relaxed line-clamp-2 mb-3 bg-slate-50 p-3 rounded-xl border border-slate-100 italic">
                      "{report.description}"
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {report.anonymous && (
                          <span className="text-[9px] font-black bg-slate-900 text-white px-2 py-0.5 rounded flex items-center gap-1 tracking-widest uppercase">
                            <EyeOff size={8} /> Anonymous
                          </span>
                        )}
                        <span className="text-[9px] font-bold text-slate-400">
                          ID: #NG-{report.id}0{Math.floor(Math.random() * 9)}
                        </span>
                      </div>
                      <button className="text-[9px] font-black text-emerald-600 uppercase tracking-widest flex items-center gap-1 group">
                        Full Case File{" "}
                        <ChevronRight
                          size={10}
                          className="group-hover:translate-x-0.5 transition-transform"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "sos" && (
          <div className="flex flex-col items-center justify-center py-10 animate-pulse">
            <div className="relative group">
              <div className="absolute inset-0 bg-red-600 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
              <button className="w-52 h-52 bg-red-600 rounded-full shadow-2xl flex flex-col items-center justify-center text-white active:scale-90 transition-all border-8 border-red-500 relative z-10">
                <AlertTriangle size={64} className="mb-2" />
                <span className="text-4xl font-black italic tracking-tighter">
                  SOS
                </span>
                <span className="text-[10px] uppercase font-black tracking-[0.3em] mt-1 opacity-80">
                  Silent Alarm
                </span>
              </button>
            </div>
            <div className="text-center mt-12 max-w-xs">
              <h3 className="text-xl font-black text-slate-800 mb-2">
                CRITICAL PANIC MODE
              </h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">
                System will transmit live location, ambient audio, and battery
                status to NPF Command.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-4 w-full max-w-sm">
              <button className="flex items-center justify-center gap-2 p-5 bg-white border-2 border-slate-100 rounded-2xl text-slate-800 font-black shadow-lg hover:border-blue-500 transition-all uppercase text-xs tracking-widest">
                <Phone size={18} className="text-blue-600" />
                Police (122)
              </button>
              <button className="flex items-center justify-center gap-2 p-5 bg-white border-2 border-slate-100 rounded-2xl text-slate-800 font-black shadow-lg hover:border-red-500 transition-all uppercase text-xs tracking-widest">
                <Shield size={18} className="text-red-600" />
                Medical
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3 z-50">
        <div className="max-w-xl mx-auto flex justify-between items-center">
          <button
            onClick={() => setActiveTab("report")}
            className={`flex flex-col items-center gap-1 flex-1 transition-all ${activeTab === "report" ? "text-emerald-600" : "text-slate-400"}`}
          >
            <Shield
              size={22}
              fill={activeTab === "report" ? "currentColor" : "none"}
              className={activeTab === "report" ? "scale-110" : ""}
            />
            <span className="text-[9px] font-black uppercase tracking-tighter">
              Report
            </span>
          </button>

          <button
            onClick={() => setActiveTab("feed")}
            className={`flex flex-col items-center gap-1 flex-1 transition-all ${activeTab === "feed" ? "text-emerald-600" : "text-slate-400"}`}
          >
            <Navigation
              size={22}
              className={activeTab === "feed" ? "scale-110" : ""}
            />
            <span className="text-[9px] font-black uppercase tracking-tighter">
              Feed
            </span>
          </button>

          <button
            onClick={() => setActiveTab("sos")}
            className="flex flex-col items-center gap-1 -mt-10 mx-2"
          >
            <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-white shadow-[0_8px_30px_rgb(220,38,38,0.4)] border-4 border-white transition-transform active:scale-90">
              <AlertTriangle size={28} />
            </div>
            <span
              className={`text-[9px] font-black uppercase mt-1 ${activeTab === "sos" ? "text-red-600" : "text-slate-400"}`}
            >
              SOS
            </span>
          </button>

          <button
            onClick={() => setActiveTab("chat")}
            className={`flex flex-col items-center gap-1 flex-1 transition-all ${activeTab === "chat" ? "text-emerald-600" : "text-slate-400"}`}
          >
            <div className="relative">
              <BrainCircuit
                size={22}
                className={activeTab === "chat" ? "scale-110" : ""}
              />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
            </div>
            <span className="text-[9px] font-black uppercase tracking-tighter">
              Safety ✨
            </span>
          </button>

          <button className="flex flex-col items-center gap-1 flex-1 text-slate-400">
            <User size={22} />
            <span className="text-[9px] font-black uppercase tracking-tighter">
              Profile
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default App;
