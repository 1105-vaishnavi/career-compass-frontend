import React, { useState } from "react";
import { analyzeJobResume, askCareerQuestion } from "./api";

function App() {
  const [jobDescription, setJobDescription] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!jobDescription || !resumeText) {
      alert("Please fill both Job Description and Resume text.");
      return;
    }
    setLoading(true);
    try {
      const res = await analyzeJobResume(jobDescription, resumeText);
      setResult(res.data);
    } catch (error) {
      console.error(error);
      alert("Error while analyzing. Check if backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleAsk = async () => {
    if (!question) return;
    try {
      const res = await askCareerQuestion(question);
      setAnswer(res.data.answer);
    } catch (error) {
      console.error(error);
      alert("Error while asking question.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        Career Compass - Job & Career Assistant
      </h1>

      {/* JD + Resume Inputs */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <h2 className="font-semibold mb-2">Job Description</h2>
          <textarea
            className="w-full h-48 p-2 border rounded"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here..."
          />
        </div>
        <div>
          <h2 className="font-semibold mb-2">Resume Text</h2>
          <textarea
            className="w-full h-48 p-2 border rounded"
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Paste your resume summary or experience here..."
          />
        </div>
      </div>

      <button
        onClick={handleAnalyze}
        disabled={loading}
        className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
      >
        {loading ? "Analyzing..." : "Analyze Match"}
      </button>

      {/* Result Section */}
      {result && (
        <div className="mt-6 bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">
            Match Score: {result.score} / 10
          </h2>
          <p>
            <strong>Matched Skills:</strong>{" "}
            {result.matched_skills.length ? result.matched_skills.join(", ") : "None"}
          </p>
          <p>
            <strong>Missing Skills:</strong>{" "}
            {result.missing_skills.length ? result.missing_skills.join(", ") : "None"}
          </p>
          <p className="mt-2">
            <strong>Tip:</strong> {result.tip}
          </p>
        </div>
      )}

      {/* Q&A Section */}
      <div className="mt-8 bg-white p-4 rounded shadow max-w-2xl">
        <h2 className="text-xl font-semibold mb-2">Career Q&A</h2>
        <input
          className="w-full border p-2 rounded mb-2"
          placeholder="Example: What skills should I learn for data science roles?"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
        <button
          onClick={handleAsk}
          className="px-4 py-2 bg-green-600 text-white rounded"
        >
          Ask
        </button>
        {answer && (
          <p className="mt-3">
            <strong>Answer:</strong> {answer}
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
