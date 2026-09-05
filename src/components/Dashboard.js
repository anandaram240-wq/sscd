import React from 'react';

const tagColors = ['', 'bg-red-500/20 text-red-400', 'bg-orange-500/20 text-orange-400', 'bg-yellow-500/20 text-yellow-400', 'bg-blue-500/20 text-blue-400', 'bg-purple-500/20 text-purple-400'];

export default function Dashboard({ allTopics, filteredTopics, solvedTopics, setSelectedTopic, activeModule, setActiveModule }) {
  const total = allTopics.length;
  const solved = solvedTopics.length;
  const pct = Math.round((solved / total) * 100);

  const m1Topics = allTopics.filter(t => t.module === 1);
  const m2Topics = allTopics.filter(t => t.module === 2);
  const m1Solved = m1Topics.filter(t => solvedTopics.includes(t.id)).length;
  const m2Solved = m2Topics.filter(t => solvedTopics.includes(t.id)).length;

  return (
    <div className="min-h-screen bg-[#0f1117] p-6">
      {/* Hero */}
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/20">
              S
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">SSCD — System Software & Compiler Design</h1>
              <p className="text-[#6b7280] text-sm">Module 1 & 2 · Priority-wise PYQ Answers · 9 Papers (2018–2025)</p>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <StatCard label="Total Topics" value={total} icon="📚" color="blue" />
            <StatCard label="Studied" value={solved} icon="✅" color="green" />
            <StatCard label="Remaining" value={total - solved} icon="📖" color="orange" />
            <StatCard label="Overall Progress" value={`${pct}%`} icon="🎯" color="purple" />
          </div>

          {/* Overall progress bar */}
          <div className="bg-[#13161f] border border-[#1f2337] rounded-xl p-4 mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-[#9ca3af] font-medium">Study Progress</span>
              <span className="text-white font-semibold">{solved}/{total} topics studied</span>
            </div>
            <div className="h-3 bg-[#1f2337] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-700"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="flex justify-between mt-2 text-xs text-[#4b5563]">
              <span>Module 1: {m1Solved}/{m1Topics.length}</span>
              <span>Module 2: {m2Solved}/{m2Topics.length}</span>
            </div>
          </div>
        </div>

        {/* Module filter buttons */}
        <div className="flex gap-2 mb-6">
          {[
            { key: 'all', label: 'All Topics', count: allTopics.length },
            { key: 1, label: 'Module 1 — Assembler', count: m1Topics.length },
            { key: 2, label: 'Module 2 — Loaders & Macro', count: m2Topics.length },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveModule(tab.key)}
              className={`px-4 py-2 text-sm rounded-lg font-medium transition-all ${
                activeModule === tab.key
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                  : 'bg-[#13161f] text-[#6b7280] hover:text-white border border-[#1f2337] hover:border-[#3f4460]'
              }`}
            >
              {tab.label}
              <span className={`ml-2 text-xs ${activeModule === tab.key ? 'text-blue-200' : 'text-[#4b5563]'}`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Topic Cards */}
        {[1, 2].filter(m => activeModule === 'all' || activeModule === m).map(mod => (
          <div key={mod} className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-lg font-bold text-white">
                Module {mod} — {mod === 1 ? 'Machine Architecture & Assembler' : 'Loaders, Linkers & Macro Processor'}
              </h2>
              <div className="h-px flex-1 bg-[#1f2337]"/>
              <span className="text-xs text-[#4b5563]">
                {filteredTopics.filter(t => t.module === mod && solvedTopics.includes(t.id)).length}/
                {filteredTopics.filter(t => t.module === mod).length} studied
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredTopics.filter(t => t.module === mod).map(topic => (
                <TopicCard
                  key={topic.id}
                  topic={topic}
                  isSolved={solvedTopics.includes(topic.id)}
                  onClick={() => setSelectedTopic(topic)}
                />
              ))}
            </div>
          </div>
        ))}

        {/* Legend */}
        <div className="mt-8 bg-[#13161f] border border-[#1f2337] rounded-xl p-4">
          <h3 className="text-sm font-semibold text-[#9ca3af] mb-3">Priority Legend</h3>
          <div className="flex flex-wrap gap-3">
            {[
              { p: 1, label: 'P1 — Very High (≥78%)' },
              { p: 2, label: 'P2 — High (67–78%)' },
              { p: 3, label: 'P3 — Medium (44–56%)' },
              { p: 4, label: 'P4 — Moderate (33–44%)' },
              { p: 5, label: 'P5+ — Lower (≤33%)' },
            ].map(({ p, label }) => (
              <span key={p} className={`text-xs px-3 py-1.5 rounded-lg font-medium ${tagColors[Math.min(p, 5)]}`}>
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon, color }) {
  const colors = {
    blue: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
    green: 'bg-green-500/10 border-green-500/20 text-green-400',
    orange: 'bg-orange-500/10 border-orange-500/20 text-orange-400',
    purple: 'bg-purple-500/10 border-purple-500/20 text-purple-400',
  };
  return (
    <div className={`rounded-xl border p-4 ${colors[color]}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-[#6b7280]">{label}</span>
        <span className="text-lg">{icon}</span>
      </div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}

function TopicCard({ topic, isSolved, onClick }) {
  const gradients = [
    '',
    'hover:bg-red-500/5 hover:border-red-500/40',
    'hover:bg-orange-500/5 hover:border-orange-500/40',
    'hover:bg-yellow-500/5 hover:border-yellow-500/40',
    'hover:bg-blue-500/5 hover:border-blue-500/40',
    'hover:bg-purple-500/5 hover:border-purple-500/40',
  ];
  const pColors = ['', 'text-red-400 bg-red-500/15', 'text-orange-400 bg-orange-500/15', 'text-yellow-400 bg-yellow-500/15', 'text-blue-400 bg-blue-500/15', 'text-purple-400 bg-purple-500/15'];
  const p = Math.min(topic.priority, 5);

  return (
    <button
      onClick={onClick}
      className={`text-left bg-[#13161f] border border-[#1f2337] rounded-xl p-5 transition-all duration-200 group ${gradients[p]} ${isSolved ? 'border-green-500/20' : ''}`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex gap-2 flex-wrap">
          <span className={`text-[10px] px-2 py-1 rounded-md font-bold ${pColors[p]}`}>
            P{topic.priority}
          </span>
          {isSolved && (
            <span className="text-[10px] px-2 py-1 rounded-md font-bold text-green-400 bg-green-500/15">
              ✓ Studied
            </span>
          )}
        </div>
        <span className="text-[#4b5563] text-xs">{topic.papersCount}/9 papers</span>
      </div>

      {/* Title */}
      <h3 className="text-white font-semibold text-sm mb-3 leading-snug group-hover:text-blue-300 transition-colors">
        {topic.title}
      </h3>

      {/* Probability bar */}
      <div className="mb-3">
        <div className="flex justify-between text-[10px] text-[#6b7280] mb-1">
          <span>Exam Probability</span>
          <span className="font-semibold">{topic.probability}%</span>
        </div>
        <div className="h-1.5 bg-[#1f2337] rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full ${
              topic.probability >= 75 ? 'bg-red-500' :
              topic.probability >= 50 ? 'bg-orange-500' :
              topic.probability >= 33 ? 'bg-yellow-500' : 'bg-blue-500'
            }`}
            style={{ width: `${topic.probability}%` }}
          />
        </div>
      </div>

      {/* Sample question preview */}
      <p className="text-[#6b7280] text-xs leading-relaxed line-clamp-2">
        "{topic.questions[0]?.q}"
      </p>

      {/* Footer */}
      <div className="mt-3 pt-3 border-t border-[#1f2337] flex justify-between items-center">
        <span className="text-[10px] text-[#4b5563]">{topic.questions.length} questions</span>
        <span className="text-xs text-blue-400 group-hover:text-blue-300 transition-colors">
          View Answer →
        </span>
      </div>
    </button>
  );
}
