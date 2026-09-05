import React from 'react';

const priorityColors = {
  1: 'bg-red-500/20 text-red-400 border border-red-500/30',
  2: 'bg-orange-500/20 text-orange-400 border border-orange-500/30',
  3: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
  4: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
  5: 'bg-purple-500/20 text-purple-400 border border-purple-500/30',
};



export default function Sidebar({
  topics, selectedTopic, setSelectedTopic, activeModule, setActiveModule,
  searchQuery, setSearchQuery, solvedTopics, sidebarOpen, setSidebarOpen, allTopics
}) {
  const m1Count = allTopics.filter(t => t.module === 1).length;
  const m2Count = allTopics.filter(t => t.module === 2).length;
  const solvedM1 = allTopics.filter(t => t.module === 1 && solvedTopics.includes(t.id)).length;
  const solvedM2 = allTopics.filter(t => t.module === 2 && solvedTopics.includes(t.id)).length;

  return (
    <aside className={`${sidebarOpen ? 'w-80' : 'w-14'} bg-[#13161f] border-r border-[#1f2337] flex flex-col transition-all duration-300 flex-shrink-0 h-screen`}>
      {/* Logo */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-[#1f2337]">
        {sidebarOpen && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">S</div>
            <div>
              <div className="text-white font-bold text-sm tracking-wide">SSCD</div>
              <div className="text-[#6b7280] text-[10px]">System Software & Compiler Design</div>
            </div>
          </div>
        )}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-1.5 rounded-md hover:bg-[#1f2337] text-[#6b7280] hover:text-white transition-colors"
        >
          {sidebarOpen ? '←' : '→'}
        </button>
      </div>

      {sidebarOpen && (
        <>
          {/* Search */}
          <div className="px-3 py-3 border-b border-[#1f2337]">
            <div className="relative">
              <input
                type="text"
                placeholder="Search topics..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-[#0f1117] text-white text-sm rounded-lg px-3 py-2 pl-8 border border-[#1f2337] focus:outline-none focus:border-blue-500/50 placeholder-[#4b5563]"
              />
              <span className="absolute left-2.5 top-2.5 text-[#4b5563] text-xs">🔍</span>
            </div>
          </div>

          {/* Module Tabs */}
          <div className="flex gap-1 px-3 py-2 border-b border-[#1f2337]">
            {[
              { key: 'all', label: 'All', count: allTopics.length },
              { key: 1, label: 'Mod 1', count: m1Count },
              { key: 2, label: 'Mod 2', count: m2Count },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveModule(tab.key)}
                className={`flex-1 py-1.5 text-xs rounded-md font-medium transition-colors ${
                  activeModule === tab.key
                    ? 'bg-blue-600 text-white'
                    : 'text-[#6b7280] hover:bg-[#1f2337] hover:text-white'
                }`}
              >
                {tab.label}
                <span className={`ml-1 text-[10px] ${activeModule === tab.key ? 'text-blue-200' : 'text-[#4b5563]'}`}>
                  ({tab.count})
                </span>
              </button>
            ))}
          </div>

          {/* Progress bars */}
          <div className="px-3 py-2 border-b border-[#1f2337]">
            <div className="flex justify-between text-[10px] text-[#6b7280] mb-1">
              <span>Module 1 Progress</span>
              <span>{solvedM1}/{m1Count}</span>
            </div>
            <div className="h-1.5 bg-[#1f2337] rounded-full mb-2">
              <div className="h-full bg-orange-500 rounded-full transition-all duration-500" style={{width: `${(solvedM1/m1Count)*100}%`}}/>
            </div>
            <div className="flex justify-between text-[10px] text-[#6b7280] mb-1">
              <span>Module 2 Progress</span>
              <span>{solvedM2}/{m2Count}</span>
            </div>
            <div className="h-1.5 bg-[#1f2337] rounded-full">
              <div className="h-full bg-purple-500 rounded-full transition-all duration-500" style={{width: `${(solvedM2/m2Count)*100}%`}}/>
            </div>
          </div>

          {/* Topic List */}
          <div className="flex-1 overflow-y-auto py-2">
            {[1, 2].filter(m => activeModule === 'all' || activeModule === m).map(mod => (
              <div key={mod}>
                <div className="px-3 py-2 text-[10px] font-semibold text-[#4b5563] uppercase tracking-wider">
                  MODULE {mod} — {mod === 1 ? 'Machine Architecture & Assembler' : 'Loaders, Linkers & Macro'}
                </div>
                {topics.filter(t => t.module === mod).map(topic => (
                  <button
                    key={topic.id}
                    onClick={() => setSelectedTopic(topic)}
                    className={`sidebar-item w-full text-left px-3 py-2.5 mx-1 rounded-lg mb-0.5 flex items-start gap-2.5 group ${
                      selectedTopic?.id === topic.id
                        ? 'bg-blue-600/20 border border-blue-500/30'
                        : 'hover:bg-[#1f2337]'
                    }`}
                    style={{width: 'calc(100% - 8px)'}}
                  >
                    {/* Solved indicator */}
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0 text-[10px] ${
                      solvedTopics.includes(topic.id)
                        ? 'bg-green-500 text-white'
                        : 'border border-[#3f4460] text-transparent'
                    }`}>
                      ✓
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className={`text-[9px] px-1.5 py-0.5 rounded font-semibold ${priorityColors[Math.min(topic.priority, 5)]}`}>
                          P{topic.priority}
                        </span>
                        <span className="text-[9px] text-[#6b7280]">{topic.probability}%</span>
                      </div>
                      <div className={`text-xs font-medium leading-snug ${
                        selectedTopic?.id === topic.id ? 'text-blue-300' : 'text-[#d1d5db] group-hover:text-white'
                      }`}>
                        {topic.shortTitle}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </>
      )}
    </aside>
  );
}
