"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function SocialRecoveryPage() {
  const [form, setForm] = useState({
    whatHappened: "",
    whoYouHurt: "",
    relationshipType: "",
    timePassed: "",
    yourFeelings: "",
    theirFeelings: "",
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: `**What Happened:** ${form.whatHappened || "Not specified"}
**Who You Want to Reconnect With:** ${form.whoYouHurt || "Not specified"}
**Relationship Type:** ${form.relationshipType || "Not specified"}
**Time Passed:** ${form.timePassed || "Not specified"}
**How You Feel:** ${form.yourFeelings || "Not specified"}
**How They Might Feel:** ${form.theirFeelings || "Not specified"}`,
          options: {},
        }),
      });
      if (!res.ok) throw new Error("Generation failed");
      const data = await res.json();
      setOutput(data.output || "");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen text-white" style={{ background: "linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)" }}>
      <header className="border-b px-6 py-5" style={{ borderColor: "hsl(75, 70%, 50%, 0.3)", backgroundColor: "rgba(0,0,0,0.3)" }}>
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold" style={{ color: "hsl(75, 70%, 50%)" }}>🌱 Social Recovery Plan</h1>
          <p className="text-gray-400 text-sm mt-1">Reconnect with people and rebuild relationships after social missteps</p>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <form onSubmit={handleSubmit} className="space-y-5 p-6 rounded-2xl border" style={{ backgroundColor: "rgba(15,15,15,0.8)", borderColor: "rgba(255,255,255,0.08)" }}>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(75, 70%, 50%)" }}>What Happened? *</label>
                <textarea name="whatHappened" value={form.whatHappened} onChange={handleChange} required rows={3} placeholder="Describe what happened that caused the rift..." className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-lime-500/60 resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(75, 70%, 50%)" }}>Who Do You Want to Reconnect With? *</label>
                <input type="text" name="whoYouHurt" value={form.whoYouHurt} onChange={handleChange} required placeholder="e.g., My college roommate, My sister" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-lime-500/60" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(75, 70%, 50%)" }}>Relationship Type *</label>
                <select name="relationshipType" value={form.relationshipType} onChange={handleChange} required className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-lime-500/60">
                  <option value="">Select</option>
                  <option value="close-friend">Close Friend</option>
                  <option value="friend">Friend</option>
                  <option value="family">Family Member</option>
                  <option value="partner">Romantic Partner</option>
                  <option value="colleague">Colleague / Coworker</option>
                  <option value="acquaintance">Acquaintance</option>
                  <option value="group">Entire Friend Group</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(75, 70%, 50%)" }}>Time Passed Since the Incident</label>
                <select name="timePassed" value={form.timePassed} onChange={handleChange} className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-lime-500/60">
                  <option value="">Select</option>
                  <option value="days">A few days</option>
                  <option value="weeks">A few weeks</option>
                  <option value="months">A few months</option>
                  <option value="year">About a year</option>
                  <option value="years">Several years</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(75, 70%, 50%)" }}>How Do You Feel About It?</label>
                <textarea name="yourFeelings" value={form.yourFeelings} onChange={handleChange} rows={2} placeholder="Guilty, regretful, confused, ready to move on?" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-lime-500/60 resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(75, 70%, 50%)" }}>How Do You Think They Feel?</label>
                <textarea name="theirFeelings" value={form.theirFeelings} onChange={handleChange} rows={2} placeholder="What signals have you picked up about how they feel?" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-lime-500/60 resize-none" />
              </div>
              <button type="submit" disabled={loading} className="w-full py-3 px-6 rounded-lg font-semibold text-black transition-all disabled:opacity-50 text-sm" style={{ backgroundColor: loading ? "hsl(75, 70%, 40%)" : "hsl(75, 70%, 50%)" }}>
                {loading ? "Generating Plan..." : "Generate Social Recovery Plan"}
              </button>
            </form>
          </div>
          <div>
            {error && <div className="mb-6 p-4 bg-red-900/20 border border-red-500/40 rounded-xl text-red-300 text-sm">{error}</div>}
            {output ? (
              <div className="p-6 rounded-2xl border" style={{ backgroundColor: "rgba(15,15,15,0.8)", borderColor: "rgba(255,255,255,0.08)" }}>
                <h2 className="text-lg font-semibold mb-4" style={{ color: "hsl(75, 70%, 50%)" }}>Your Social Recovery Plan</h2>
                <div className="prose prose-invert prose-sm max-w-none text-gray-200"><ReactMarkdown>{output}</ReactMarkdown></div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center rounded-2xl border border-dashed border-white/10 p-12" style={{ backgroundColor: "rgba(15,15,15,0.4)" }}>
                <div className="text-center text-gray-500"><div className="text-4xl mb-4">🌱</div><p className="text-sm">Your recovery plan will appear here</p></div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
