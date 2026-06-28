import React, { useState } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import { motion } from 'framer-motion';

const AiDashboard = () => {
  const [syllabusText, setSyllabusText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('shortNotes');
  
  // State to hold the generated data
  const [generatedData, setGeneratedData] = useState({
    shortNotes: '',
    flashcards: [],
    chitNotes: []
  });

  // Handle Flashcard Flip State
  const [flippedCards, setFlippedCards] = useState({});

  const toggleCard = (index) => {
    setFlippedCards(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const handleGenerate = async () => {
    if (!syllabusText) return;
    setIsLoading(true);
    
    try {
      // Token nikalna localStorage se (jo Auth.jsx se save hua tha)
      const userInfo = JSON.parse(localStorage.getItem('user'));
      const config = {
        headers: { Authorization: `Bearer ${userInfo?.token}` }
      };

      // Call your actual backend route
      const { data } = await axios.post(
        'http://localhost:5000/api/notes/generate', 
        { text: syllabusText },
        config
      );

      setGeneratedData(data);
    } catch (error) {
      console.error("Generation failed:", error);
      alert("Failed to generate notes. Please check if backend is running.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      {/* Input Section */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-4">Paste Your Study Material</h1>
        <textarea
          className="w-full p-4 h-40 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none"
          placeholder="Paste your text here (e.g., How caffeine blocks adenosine receptors in neural pathways, or standard DSA concepts...)"
          value={syllabusText}
          onChange={(e) => setSyllabusText(e.target.value)}
        ></textarea>
        <button 
          onClick={handleGenerate}
          disabled={isLoading}
          className="mt-4 w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition disabled:bg-indigo-400"
        >
          {isLoading ? 'Generating Study Package...' : 'Generate Magic'}
        </button>
      </div>

      {/* Loading State with Pulse Animation */}
      {isLoading && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="flex justify-center items-center py-12"
        >
          <div className="animate-pulse flex flex-col items-center">
             <div className="h-12 w-12 bg-indigo-400 rounded-full mb-4"></div>
             <p className="text-gray-500 font-medium">AI is structuring your knowledge...</p>
          </div>
        </motion.div>
      )}

      {/* Display Panels */}
      {!isLoading && generatedData.shortNotes && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b">
            {['shortNotes', 'flashcards', 'chitNotes'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-3 font-medium transition-colors ${
                  activeTab === tab ? 'bg-indigo-50 border-b-2 border-indigo-600 text-indigo-700' : 'text-gray-500 hover:bg-gray-50'
                }`}
              >
                {tab === 'shortNotes' && 'Short Notes'}
                {tab === 'flashcards' && 'Flashcards'}
                {tab === 'chitNotes' && 'Chit Notes'}
              </button>
            ))}
          </div>
          
          <div className="p-6 min-h-[300px] bg-gray-50">
             
             {/* Tab 1: Markdown Notes */}
             {activeTab === 'shortNotes' && (
               <div className="prose max-w-none text-gray-800">
                 <ReactMarkdown>{generatedData.shortNotes}</ReactMarkdown>
               </div>
             )}

             {/* Tab 2: Interactive Flashcards */}
             {activeTab === 'flashcards' && (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {generatedData.flashcards?.map((card, index) => (
                   <div 
                     key={index} 
                     className="relative h-48 w-full perspective-1000 cursor-pointer group"
                     onClick={() => toggleCard(index)}
                   >
                     <motion.div 
                       className="w-full h-full relative preserve-3d transition-all duration-500"
                       animate={{ rotateY: flippedCards[index] ? 180 : 0 }}
                     >
                       {/* Front of Card (Question) */}
                       <div className="absolute w-full h-full backface-hidden bg-white border-2 border-indigo-100 rounded-xl p-6 flex items-center justify-center text-center shadow-sm">
                         <h3 className="font-semibold text-lg text-indigo-900">{card.question}</h3>
                       </div>
                       
                       {/* Back of Card (Answer) */}
                       <div className="absolute w-full h-full backface-hidden bg-indigo-600 rounded-xl p-6 flex items-center justify-center text-center shadow-md [transform:rotateY(180deg)]">
                         <p className="text-white font-medium">{card.answer}</p>
                       </div>
                     </motion.div>
                   </div>
                 ))}
               </div>
             )}

             {/* Tab 3: Chit Notes (Bullet Points) */}
             {activeTab === 'chitNotes' && (
               <ul className="space-y-3">
                 {generatedData.chitNotes?.map((note, index) => (
                   <li key={index} className="flex items-start bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                     <span className="text-indigo-500 mr-3 mt-1 font-bold">•</span>
                     <span className="text-gray-700">{note}</span>
                   </li>
                 ))}
               </ul>
             )}

          </div>
        </div>
      )}
    </div>
  );
};

export default AiDashboard;