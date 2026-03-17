import React, { useState } from 'react';
import { NotebookPen, MessageSquareQuote, ListTodo } from 'lucide-react';

function App() {
  const [tasksList, setTasksList] = useState([]);
  const [heading, setHeading] = useState('');
  const [task, setTask] = useState('');
  const [showWarning, setShowWarning] = useState(false);

  const handleAddTask = () => {
    if (!heading.trim() || !task.trim()) return;

    if (task.length > 100) {
      setShowWarning(true);
      return;
    }

    // Array of soft, designer pastel colors for the task cards
    const colors = [
      'bg-[#F0F4F8] text-[#334E68] border-[#D9E2EC]', // Soft Blue
      'bg-[#F0FDF4] text-[#14532D] border-[#DCFCE7]', // Soft Green
      'bg-[#FFF7ED] text-[#7C2D12] border-[#FFEDD5]', // Soft Orange
      'bg-[#FAF5FF] text-[#581C87] border-[#F3E8FF]', // Soft Purple
      'bg-[#FDF2F8] text-[#831843] border-[#FCE7F3]', // Soft Pink
      'bg-[#ECFEFF] text-[#083344] border-[#CFFAFE]', // Soft Cyan
      'bg-[#F9FAFB] text-[#111827] border-[#F3F4F6]', // Soft Gray
      'bg-[#FEFCE8] text-[#713F12] border-[#FEF9C3]'  // Soft Yellow
    ];

    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newTask = {
      titel: heading,
      work: task,
      id: Date.now(),
      color: randomColor,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    };

    // Log to console as requested
    console.log({
      titel: heading,
      work: task
    });

    // Add to list for visual display
    setTasksList([...tasksList, newTask]);

    // Clear inputs after adding
    setHeading('');
    setTask('');
  };

  return (
    <div className="flex h-screen w-full bg-white text-slate-800 overflow-hidden">
      {/* Left side - Add Task Pane */}
      <div className="flex-none w-100 flex flex-col p-8 lg:p-12 bg-[#F9F6F0]">
        <div className="max-w-md">
          <div className="mb-4">
            <NotebookPen size={48} className="text-black" strokeWidth={1.5} />
          </div>
          <h2 className="text-2xl font-bold mb-8 text-slate-900 tracking-tight">Add Your Task</h2>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Task Heading"
              value={heading}
              onChange={(e) => setHeading(e.target.value)}
              className="w-full bg-white border border-[#E8E1D1] rounded-2xl py-4 px-5 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D9CDB8] transition-all font-medium text-slate-700 shadow-sm"
            />
            <textarea
              placeholder="What needs to be done?"
              rows={5}
              value={task}
              onChange={(e) => setTask(e.target.value)}
              className="w-full bg-white border border-[#E8E1D1] rounded-2xl py-4 px-5 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D9CDB8] transition-all font-medium resize-none text-slate-700 shadow-sm"
            />
            <button
              onClick={handleAddTask}
              className="w-full bg-[#1A1A1A] hover:bg-black text-white rounded-2xl py-4 px-4 font-bold transition-all flex items-center justify-center gap-2 hover:shadow-2xl active:scale-[0.98] cursor-pointer mt-4"
            >
              Add Task
            </button>
          </div>
        </div>
      </div>

      {/* Single Vertical Dotted Line */}
      <div className="w-[1px] h-full border-l-2 border-dotted border-[#E8E1D1]"></div>

      {/* Right side - Display Area for Cards */}
      <div className="flex-1 bg-white p-10 overflow-y-auto">

        {/* Added Heading with Logo */}
        <div className="flex items-center gap-4 mb-10 border-b border-slate-100 pb-6">
          <div className="p-3 bg-slate-900 text-white rounded-2xl shadow-lg shadow-slate-200">
            <ListTodo size={28} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Your Tasks</h2>
            <p className="text-sm text-slate-400 font-medium">Manage and view your collection</p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {tasksList.map((item, index) => (
            <div key={item.id} className="p-1 border border-slate-100 rounded-[38px] hover:border-slate-200 transition-all hover:shadow-md">
              <div
                className={`w-full h-64 ${item.color} border p-6 rounded-[32px] shadow-sm flex flex-col gap-4 transition-all hover:scale-[1.02]`}
              >
                <div className="flex items-center gap-3 border-b border-black/5 pb-4">
                  <span className="flex-none text-[13px] font-black text-slate-900 bg-white/40 w-9 h-9 rounded-full flex items-center justify-center border border-white/50 shadow-sm">
                    {index + 1}
                  </span>
                  <h3 className="text-lg font-bold truncate">
                    {item.titel}
                  </h3>
                </div>
                <p className="text-sm opacity-80 leading-relaxed line-clamp-5 font-medium hyphens-auto">
                  {item.work}
                </p>
                <div className="mt-auto pt-4 border-t border-black/5 flex justify-end">
                  <span className="text-[10px] font-bold opacity-40 uppercase tracking-wider">
                    {item.date}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {tasksList.length === 0 && (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-300 gap-4 mt-20">
              <MessageSquareQuote size={64} className="opacity-40" />
              <p className="font-medium opacity-50">Tasks will appear here as dark cards</p>
            </div>
          )}
        </div>
      </div>

      {/* Themed Custom Alert Modal */}
      {showWarning && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-6">
          <div className="bg-[#F9F6F0] border-2 border-[#E8E1D1] p-10 rounded-[40px] shadow-2xl max-w-sm w-full text-center flex flex-col items-center gap-6 animate-in zoom-in duration-300">
            <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center border border-rose-100">
               <span className="text-3xl font-black">!</span>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 mb-2">Text Too Long!</h3>
              <p className="text-slate-500 font-medium leading-relaxed">
                Your description is over 100 characters. Please shorten it to keep your notes crisp.
              </p>
            </div>
            <button 
              onClick={() => setShowWarning(false)}
              className="w-full bg-[#1A1A1A] text-white py-4 rounded-2xl font-bold hover:bg-black transition-all shadow-lg active:scale-95"
            >
              Understand
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
