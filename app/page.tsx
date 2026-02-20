"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Linkedin, Github } from "lucide-react";

export default function Home() {
  const [requirement, setRequirement] = useState("");
  const [templateType, setTemplateType] = useState("functional");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [framework, setFramework] = useState("selenium-java");
  const [scriptResult, setScriptResult] = useState("");
  const [scriptLoading, setScriptLoading] = useState(false);


  const generate = async () => {
    if (!requirement) return;

    setLoading(true);
    setResult("");

    try {
      //const res = await fetch("http://localhost:5000/generate", {
      //const res = await fetch("https://ai-qa-backend-030q.onrender.com/generate", {  
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/generate`, {  
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requirement, templateType }),
      });

      const data = await res.json();
      setResult(data.result);
    } catch {
      setResult("Error connecting to backend.");
    }

    setLoading(false);
  };

  const generateScript = async () => {
  if (!result) return;

  setScriptLoading(true);
  setScriptResult("");

  try {
    //const res = await fetch("http://localhost:5000/generate-script", {
    //const res = await fetch("https://ai-qa-backend-030q.onrender.com/generate-script", { 
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/generate-script`, {       
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        testCases: result,
        framework,
      }),
    });

    const data = await res.json();
    setScriptResult(data.script);
  } catch {
    setScriptResult("Error generating automation script.");
  }

  setScriptLoading(false);
};

  return (
   <div className="relative flex flex-col min-h-screen text-white overflow-hidden">

  {/* AI Background Image */}
  <div className="absolute inset-0 -z-20">
    <img
      src="/ai-bg.jpg"
      alt="AI Background"
      className="w-full h-full object-cover"
    />
  </div>

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/75 -z-10"></div>

  {/* Optional Subtle Glow Animation */}
  <motion.div
    animate={{ opacity: [0.3, 0.6, 0.3] }}
    transition={{ duration: 6, repeat: Infinity }}
    className="absolute top-20 left-20 w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-40 -z-10"
  />

  {/* Animated Gradient Layer */}
  <motion.div
    animate={{
      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
    }}
    transition={{
      duration: 15,
      repeat: Infinity,
      ease: "linear",
    }}
    className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 bg-[length:200%_200%] opacity-40"
  />

  {/* Floating Glow 1 */}
  <motion.div
    animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
    transition={{ duration: 12, repeat: Infinity }}
    className="absolute top-20 left-10 w-80 h-80 bg-purple-500 rounded-full blur-3xl opacity-50"
  />

  {/* Floating Glow 2 */}
  <motion.div
    animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
    transition={{ duration: 15, repeat: Infinity }}
    className="absolute bottom-20 right-10 w-80 h-80 bg-blue-500 rounded-full blur-3xl opacity-50"
  />

      {/* 🔥 Animated Gradient Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 opacity-30 blur-3xl animate-pulse"></div>

      {/* Floating Glow 1 */}
      <motion.div
        animate={{ y: [0, 40, 0] }}
        transition={{ repeat: Infinity, duration: 8 }}
        className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-overlay blur-3xl opacity-40"
      />

      {/* Floating Glow 2 */}
      <motion.div
        animate={{ y: [0, -40, 0] }}
        transition={{ repeat: Infinity, duration: 10 }}
        className="absolute bottom-20 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-overlay blur-3xl opacity-40"
      />

      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center py-24 px-6">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold mb-6 drop-shadow-[0_0_15px_rgba(99,102,241,0.8)]"
        >
          AI QA Studio
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-lg max-w-2xl text-zinc-300"
        >
          Generate intelligent test cases and automation scripts instantly.
          Functional, Security, API, Performance and more — powered by AI.
        </motion.p>
      </section>

      {/* GENERATOR SECTION */}
      <section className="flex justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-4xl backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-8"
        >
          <textarea
            className="w-full p-4 border border-white/20 rounded-lg mb-4 bg-white/5 text-white placeholder-zinc-400"
            rows={4}
            placeholder="Enter your requirement here..."
            value={requirement}
            onChange={(e) => setRequirement(e.target.value)}
          />

          <div className="flex gap-4 mb-4">
            <select
              className="p-3 rounded-lg bg-white text-black"
              value={templateType}
              onChange={(e) => setTemplateType(e.target.value)}
            >
              <option value="functional">Functional</option>
              <option value="security">Security</option>
              <option value="api">API Testing</option>
              <option value="performance">Performance</option>
              <option value="regression">Regression</option>
              <option value="smoke">Smoke</option>
              <option value="database">Database</option>
            </select>

            <button
              onClick={generate}
              className="bg-indigo-600 hover:bg-indigo-700 transition-all text-white px-6 py-3 rounded-lg shadow-lg"
            >
              {loading ? "Generating..." : "Generate"}
            </button>
          </div>

          {result && (
  <div className="mt-6 bg-white/5 p-6 rounded-lg border border-white/10">
    <h2 className="text-xl font-semibold mb-4">
      Generated Output
    </h2>

    <pre className="whitespace-pre-wrap text-sm text-zinc-300">
      {result}
    </pre>

    {/* Automation Script Generator */}
    <div className="mt-6">
      <h3 className="text-lg font-semibold mb-3">
        Generate Automation Script
      </h3>

      <div className="flex gap-4 mb-4">
        <select
          className="p-3 rounded-lg bg-white text-black"
          value={framework}
          onChange={(e) => setFramework(e.target.value)}
        >
          <option value="selenium-java">Selenium + Java</option>
          <option value="selenium-python">Selenium + Python</option>
          <option value="cypress">Cypress</option>
          <option value="playwright-ts">Playwright + TypeScript</option>
          <option value="playwright-js">Playwright + JavaScript</option>
          <option value="playwright-python">Playwright + Python</option>
          <option value="protractor">Protractor</option>
        </select>

        <button
          onClick={generateScript}
          className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg"
        >
          {scriptLoading ? "Generating..." : "Generate Script"}
        </button>
      </div>

      {/* Script Output Section (MOVED INSIDE RESULT BLOCK SAFELY) */}
      {scriptResult && (
        <div className="mt-6 bg-white/5 p-6 rounded-lg border border-white/10">
          <h2 className="text-xl font-semibold mb-4">
            Automation Script Output
          </h2>
          <pre className="whitespace-pre-wrap text-sm text-zinc-300 overflow-auto">
            {scriptResult}
          </pre>
        </div>
      )}
    </div>
  </div>
)}

</motion.div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-12">
          Why AI QA Studio?
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            "Multi Template Test Generation",
            "Automation Script Support",
            "Risk-Based Test Strategy",
            "API & Microservices Testing",
            "Performance & Security Testing",
            "Professional SaaS UI",
          ].map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="p-6 backdrop-blur-lg bg-white/10 border border-white/20 rounded-xl shadow-lg"
            >
              {feature}
            </motion.div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-auto border-t border-white/10 py-6 px-10 backdrop-blur-lg bg-white/5">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-300">

          <p>
            Developed by <span className="font-semibold">Vikas Ahuja</span> – Lead QA AI Manual & Automation Engineer
          </p>

          <div className="flex gap-6">
            <a
              href="https://www.linkedin.com/in/YOUR_LINKEDIN"
              target="_blank"
              className="hover:text-blue-400 transition"
            >
              <Linkedin size={22} />
            </a>

            <a
              href="https://github.com/YOUR_GITHUB"
              target="_blank"
              className="hover:text-white transition"
            >
              <Github size={22} />
            </a>
          </div>

          <p>©2026. All rights reserved.</p>

        </div>
      </footer>
    </div>
  );
}
