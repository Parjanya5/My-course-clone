

export const CodeExamples = {
    "App.jsx": `
import { useState } from "react";
import { CodeFlow } from "@codeflow/ai";

function App() {
  const [code, setCode] = useState("");

  const handleAICompletion = async () => {
    const suggestion = await CodeFlow.complete(code);
    setCode(suggestion);
  };

  return (
    <div className="app">
      <CodeEditor
        onChange={setCode}
        onAI={handleAICompletion}
      />
    </div>
  );
}
`,
  "Hero.jsx": `
import { useState } from "react";

function CodeEditor({ onChange, onAI }) {
  const [value, setValue] = useState("");

  const handleChange = (e) => {
    setValue(e.target.value);
    onChange(e.target.value);
  };

  return (
    <div className="editor">
      <textarea
        value={value}
        onChange={handleChange}
        placeholder="Write your code here..."
        className="w-full h-40 p-3 border rounded-md"
      />

      <button
        onClick={onAI}
        className="mt-3 px-4 py-2 bg-blue-500 text-white rounded"
      >
        AI Suggest
      </button>
    </div>
  );
}

export default CodeEditor;
`,
  "Navbar.jsx": `
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="p-4 text-center">
      <h2 className="text-xl mb-2">Counter: {count}</h2>
      <button
        className="px-4 py-2 bg-blue-500 text-white rounded"
        onClick={() => setCount(count + 1)}
      >
        Increment
      </button>
    </div>
  );
}

export default Counter;
`,

  "UserCard.jsx": `
import React from "react";

function UserCard({ name, role }) {
  return (
    <div className="p-4 border rounded-lg shadow bg-white">
      <h3 className="font-semibold">{name}</h3>
      <p className="text-gray-500">{role}</p>
    </div>
  );
}
`,

}

export const floatingCards = {
  "Hero.jsx" : {
    bgColor:"bg-purple-500/20",
    iconColor: "text-purple-400",
    textColor:"text-purple-200",
    contentColor:"text-purple-300",
    icon:"@",
    title:"Auto Animation",
    content:"Dynamic typing effects generated automatically",
  },
  "App.jsx" : {
    bgColor:"bg-blue-500/20",
    iconColor: "text-blue-400",
    textColor:"text-blue-200",
    contentColor:"text-blue-300",
    icon:"AI",
    title:"Smart Completion",
    content: "AI power code suggestion in real time"
  },
  "Navbar.jsx" : {
    bgColor:"bg-emerald-500/20",
    iconColor: "text-emerald-400",
    textColor:"text-emerald-200",
    contentColor:"text-emerald-300",
    icon:"?",
    title:"Smart Search",
    content:"Intelligent code search across your project",
  }
}

