import React, { useState, useEffect } from 'react';
import { module1Topics } from './data/module1';
import { module2Topics } from './data/module2';
import Sidebar from './components/Sidebar';
import TopicView from './components/TopicView';
import Dashboard from './components/Dashboard';

const allTopics = [
  ...module1Topics,
  ...module2Topics,
];

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [activeModule, setActiveModule] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [solvedTopics, setSolvedTopics] = useState(() => {
    try { return JSON.parse(localStorage.getItem('sscd_solved') || '[]'); }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('sscd_solved', JSON.stringify(solvedTopics));
  }, [solvedTopics]);

  const toggleSolved = (id) => {
    setSolvedTopics(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const filteredTopics = allTopics.filter(t => {
    const matchModule = activeModule === 'all' || t.module === activeModule;
    const matchSearch = !searchQuery ||
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.questions.some(q => q.q.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchModule && matchSearch;
  });

  return (
    <div className="flex h-screen overflow-hidden bg-[#0f1117]">
      {/* Sidebar */}
      <Sidebar
        topics={filteredTopics}
        selectedTopic={selectedTopic}
        setSelectedTopic={setSelectedTopic}
        activeModule={activeModule}
        setActiveModule={setActiveModule}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        solvedTopics={solvedTopics}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        allTopics={allTopics}
      />

      {/* Main content */}
      <main className={`flex-1 overflow-y-auto transition-all duration-300 ${sidebarOpen ? 'ml-0' : 'ml-0'}`}>
        {selectedTopic ? (
          <TopicView
            topic={selectedTopic}
            onBack={() => setSelectedTopic(null)}
            isSolved={solvedTopics.includes(selectedTopic.id)}
            toggleSolved={() => toggleSolved(selectedTopic.id)}
            allTopics={allTopics}
            setSelectedTopic={setSelectedTopic}
            solvedTopics={solvedTopics}
          />
        ) : (
          <Dashboard
            allTopics={allTopics}
            filteredTopics={filteredTopics}
            solvedTopics={solvedTopics}
            setSelectedTopic={setSelectedTopic}
            activeModule={activeModule}
            setActiveModule={setActiveModule}
          />
        )}
      </main>
    </div>
  );
}
