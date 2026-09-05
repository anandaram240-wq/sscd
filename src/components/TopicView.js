import React, { useState } from 'react';

const priorityLabel = (p) => {
  if (p === 1) return { text: 'Very High', color: 'text-red-400 bg-red-500/15 border-red-500/30' };
  if (p === 2) return { text: 'High', color: 'text-orange-400 bg-orange-500/15 border-orange-500/30' };
  if (p === 3) return { text: 'Medium', color: 'text-yellow-400 bg-yellow-500/15 border-yellow-500/30' };
  if (p === 4) return { text: 'Moderate', color: 'text-blue-400 bg-blue-500/15 border-blue-500/30' };
  return { text: 'Lower', color: 'text-purple-400 bg-purple-500/15 border-purple-500/30' };
};

const probBarColor = (p) => {
  if (p >= 75) return 'bg-red-500';
  if (p >= 50) return 'bg-orange-500';
  if (p >= 33) return 'bg-yellow-500';
  return 'bg-blue-500';
};

function SectionBlock({ section }) {
  if (section.table) {
    return (
      <div className="mb-5">
        {section.heading && (
          <h3 className="text-[#93c5fd] font-semibold text-sm mb-3">{section.heading}</h3>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[#1a1d2e]">
                {section.table.headers.map((h, i) => (
                  <th key={i} className="text-left px-3 py-2 text-[#93c5fd] font-semibold text-xs border border-[#1f2337] whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row, ri) => (
                <tr key={ri} className={ri % 2 === 0 ? 'bg-[#0f1117]' : 'bg-[#13161f]'}>
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-3 py-2 text-[#d1d5db] text-xs border border-[#1f2337]">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (section.code) {
    return (
      <div className="mb-5">
        {section.heading && (
          <h3 className="text-[#93c5fd] font-semibold text-sm mb-3">{section.heading}</h3>
        )}
        <div className="bg-[#0a0c14] border border-[#1f2337] rounded-lg overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 bg-[#13161f] border-b border-[#1f2337]">
            <span className="text-[10px] text-[#6b7280] font-mono">Algorithm / Code</span>
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]"/>
              <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]"/>
              <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]"/>
            </div>
          </div>
          <pre className="text-[#a3e635] px-4 py-4 text-[0.78rem] leading-relaxed overflow-x-auto">
            {section.code}
          </pre>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-5">
      {section.heading && (
        <h3 className="text-[#93c5fd] font-semibold text-sm mb-3">{section.heading}</h3>
      )}
      {section.content && (
        <div className="text-[#d1d5db] text-sm leading-relaxed whitespace-pre-line">
          {section.content}
        </div>
      )}
    </div>
  );
}

export default function TopicView({ topic, onBack, isSolved, toggleSolved, allTopics, setSelectedTopic, solvedTopics }) {
  const [activeTab, setActiveTab] = useState('answer');
  const [copiedSection, setCopiedSection] = useState(null);

  const pl = priorityLabel(topic.priority);
  const moduleTopics = allTopics.filter(t => t.module === topic.module);
  const currentIdx = moduleTopics.findIndex(t => t.id === topic.id);
  const prevTopic = currentIdx > 0 ? moduleTopics[currentIdx - 1] : null;
  const nextTopic = currentIdx < moduleTopics.length - 1 ? moduleTopics[currentIdx + 1] : null;

  const copyFullAnswer = () => {
    const text = topic.sections.map(s => {
      let t = '';
      if (s.heading) t += s.heading + '\n';
      if (s.content) t += s.content + '\n';
      if (s.code) t += s.code + '\n';
      if (s.table) {
        t += s.table.headers.join(' | ') + '\n';
        s.table.rows.forEach(r => { t += r.join(' | ') + '\n'; });
      }
      return t;
    }).join('\n---\n');
    navigator.clipboard.writeText(text);
    setCopiedSection('all');
    setTimeout(() => setCopiedSection(null), 1500);
  };

  return (
    <div className="min-h-screen bg-[#0f1117]">
      {/* Top bar */}
      <div className="sticky top-0 z-10 bg-[#0f1117]/95 backdrop-blur border-b border-[#1f2337] px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="text-[#6b7280] hover:text-white text-sm flex items-center gap-1.5 transition-colors"
          >
            ← Back
          </button>
          <span className="text-[#1f2337]">/</span>
          <span className="text-[#6b7280] text-sm">Module {topic.module}</span>
          <span className="text-[#1f2337]">/</span>
          <span className="text-white text-sm font-medium truncate max-w-xs">{topic.shortTitle}</span>
        </div>
        <div className="flex items-center gap-2">
          {prevTopic && (
            <button onClick={() => setSelectedTopic(prevTopic)}
              className="px-2.5 py-1.5 text-xs text-[#6b7280] hover:text-white bg-[#13161f] hover:bg-[#1f2337] rounded border border-[#1f2337] transition-colors">
              ← Prev
            </button>
          )}
          {nextTopic && (
            <button onClick={() => setSelectedTopic(nextTopic)}
              className="px-2.5 py-1.5 text-xs text-[#6b7280] hover:text-white bg-[#13161f] hover:bg-[#1f2337] rounded border border-[#1f2337] transition-colors">
              Next →
            </button>
          )}
          <button
            onClick={toggleSolved}
            className={`px-3 py-1.5 text-xs rounded font-medium transition-colors ${
              isSolved
                ? 'bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-red-500/20 hover:text-red-400 hover:border-red-500/30'
                : 'bg-[#1f2337] text-[#6b7280] hover:bg-green-500/20 hover:text-green-400 hover:border-green-500/30 border border-[#1f2337]'
            }`}
          >
            {isSolved ? '✓ Studied' : '○ Mark Studied'}
          </button>
          <button
            onClick={copyFullAnswer}
            className="px-3 py-1.5 text-xs bg-[#1f2337] text-[#6b7280] hover:text-white rounded border border-[#1f2337] transition-colors"
          >
            {copiedSection === 'all' ? '✓ Copied!' : '⎘ Copy'}
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className={`text-xs px-2.5 py-1 rounded-full font-semibold border ${pl.color}`}>
              Priority {topic.priority} — {pl.text}
            </span>
            <span className={`text-xs px-2.5 py-1 rounded-full font-semibold bg-[#1f2337] border border-[#2d3148] text-[#9ca3af]`}>
              Module {topic.module}
            </span>
            <span className={`text-xs px-2.5 py-1 rounded-full font-semibold bg-[#1f2337] border border-[#2d3148] text-[#9ca3af]`}>
              {topic.papersCount}/9 Papers
            </span>
          </div>
          <h1 className="text-2xl font-bold text-white mb-4">{topic.title}</h1>

          {/* Probability */}
          <div className="flex items-center gap-3 mb-5">
            <span className="text-sm text-[#6b7280]">Exam Probability:</span>
            <div className="flex-1 max-w-xs h-2 bg-[#1f2337] rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${probBarColor(topic.probability)}`}
                style={{ width: `${topic.probability}%`, transition: 'width 0.8s ease' }}
              />
            </div>
            <span className={`text-sm font-bold ${topic.probability >= 75 ? 'text-red-400' : topic.probability >= 50 ? 'text-orange-400' : topic.probability >= 33 ? 'text-yellow-400' : 'text-blue-400'}`}>
              {topic.probability}%
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-0 mb-6 border-b border-[#1f2337]">
          {['answer', 'questions'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px ${
                activeTab === tab
                  ? 'text-blue-400 border-blue-500'
                  : 'text-[#6b7280] border-transparent hover:text-white'
              }`}
            >
              {tab === 'answer' ? '📖 Full Answer' : `❓ PYQs (${topic.questions.length})`}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'questions' && (
          <div className="space-y-3">
            <p className="text-sm text-[#6b7280] mb-4">
              These are the exact questions from previous university papers (verbatim):
            </p>
            {topic.questions.map((q, i) => (
              <div key={i} className="bg-[#13161f] border border-[#1f2337] rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <span className="bg-blue-600/20 text-blue-400 border border-blue-500/30 text-[10px] px-2 py-1 rounded font-semibold whitespace-nowrap mt-0.5">
                    {q.year}
                  </span>
                  <p className="text-[#d1d5db] text-sm leading-relaxed">{q.q}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'answer' && (
          <div className="space-y-1">
            {/* Answer hint */}
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl px-4 py-3 mb-6 flex items-start gap-2.5">
              <span className="text-blue-400 text-sm mt-0.5">💡</span>
              <p className="text-sm text-blue-300/80">
                This answer covers all question variants for this topic across all 9 exam papers.
                Study all sections below.
              </p>
            </div>

            {/* Answer sections */}
            <div className="bg-[#13161f] border border-[#1f2337] rounded-xl p-6">
              {topic.sections.map((section, i) => (
                <SectionBlock key={i} section={section} />
              ))}
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center pt-6">
              {prevTopic ? (
                <button
                  onClick={() => setSelectedTopic(prevTopic)}
                  className="flex items-center gap-2 px-4 py-2.5 bg-[#13161f] border border-[#1f2337] rounded-xl text-sm text-[#9ca3af] hover:text-white hover:border-[#3f4460] transition-colors"
                >
                  <span>←</span>
                  <div className="text-left">
                    <div className="text-[10px] text-[#6b7280]">Previous</div>
                    <div className="text-xs font-medium">{prevTopic.shortTitle}</div>
                  </div>
                </button>
              ) : <div />}
              {nextTopic ? (
                <button
                  onClick={() => setSelectedTopic(nextTopic)}
                  className="flex items-center gap-2 px-4 py-2.5 bg-[#13161f] border border-[#1f2337] rounded-xl text-sm text-[#9ca3af] hover:text-white hover:border-[#3f4460] transition-colors"
                >
                  <div className="text-right">
                    <div className="text-[10px] text-[#6b7280]">Next</div>
                    <div className="text-xs font-medium">{nextTopic.shortTitle}</div>
                  </div>
                  <span>→</span>
                </button>
              ) : <div />}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
