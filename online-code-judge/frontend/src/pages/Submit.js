import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';

const LANGUAGES = [
  { value: 'java', label: '☕ Java' },
  { value: 'python', label: '🐍 Python' },
  { value: 'cpp', label: '⚙️ C++' },
  { value: 'c', label: '🔧 C' },
  { value: 'csharp', label: '💜 C#' },
  { value: 'javascript', label: '🟨 JavaScript' },
  { value: 'typescript', label: '🔷 TypeScript' },
  { value: 'go', label: '🐹 Go' },
  { value: 'rust', label: '🦀 Rust' },
  { value: 'kotlin', label: '🟣 Kotlin' },
  { value: 'swift', label: '🍎 Swift' },
  { value: 'scala', label: '🔴 Scala' },
  { value: 'ruby', label: '💎 Ruby' },
  { value: 'php', label: '🐘 PHP' },
  { value: 'r', label: '📊 R' },
  { value: 'dart', label: '🎯 Dart' },
  { value: 'perl', label: '🐪 Perl' },
  { value: 'haskell', label: '🔮 Haskell' },
  { value: 'lua', label: '🌙 Lua' },
  { value: 'bash', label: '💻 Bash' },
];

const STARTERS = {
  java: `public class Solution {\n    public static void main(String[] args) {\n        // Write your solution here\n    }\n}`,
  python: `def solution():\n    # Write your solution here\n    pass`,
  cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    // Write your solution here\n    return 0;\n}`,
  c: `#include <stdio.h>\n\nint main() {\n    // Write your solution here\n    return 0;\n}`,
  csharp: `using System;\n\nclass Solution {\n    static void Main(string[] args) {\n        // Write your solution here\n    }\n}`,
  javascript: `function solution() {\n    // Write your solution here\n}`,
  typescript: `function solution(): void {\n    // Write your solution here\n}`,
  go: `package main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println()\n}`,
  rust: `fn main() {\n    // Write your solution here\n}`,
  kotlin: `fun main() {\n    // Write your solution here\n}`,
  swift: `import Foundation\n\n// Write your solution here`,
  scala: `object Solution {\n    def main(args: Array[String]): Unit = {\n        // Write your solution here\n    }\n}`,
  ruby: `def solution\n    # Write your solution here\nend`,
  php: `<?php\n// Write your solution here\n?>`,
  r: `# Write your solution here`,
  dart: `void main() {\n  // Write your solution here\n}`,
  perl: `#!/usr/bin/perl\nuse strict;\nuse warnings;\n# Write your solution here`,
  haskell: `main :: IO ()\nmain = do\n    -- Write your solution here`,
  lua: `-- Write your solution here`,
  bash: `#!/bin/bash\n# Write your solution here`,
};

const diffBadge = { EASY: 'badge-easy', MEDIUM: 'badge-medium', HARD: 'badge-hard' };

const statusStyle = {
  ACCEPTED: 'alert-success',
  WRONG_ANSWER: 'alert-warning',
  RUNTIME_ERROR: 'alert-error',
  COMPILE_ERROR: 'alert-error',
  PENDING: 'alert-info',
};

export default function Submit() {
  const { id } = useParams();
  const [problem, setProblem] = useState(null);
  const [language, setLanguage] = useState('java');
  const [code, setCode] = useState(STARTERS['java']);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get(`/problems/${id}`).then(r => setProblem(r.data));
  }, [id]);

  const handleLanguageChange = (e) => {
    setLanguage(e.target.value);
    setCode(STARTERS[e.target.value] || '');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const { data } = await api.post('/submissions', {
        userId: user.id,
        problemId: Number(id),
        code,
        language
      });
      setResult(data.status);
    } catch {
      setResult('ERROR');
    } finally {
      setLoading(false);
    }
  };

  if (!problem) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '80vh' }}>
      <div className="loading-pulse" style={{ color: '#6c63ff', fontSize: '1.2rem' }}>Loading problem...</div>
    </div>
  );

  return (
    <div className="submit-layout">
      {/* Problem Panel */}
      <div className="problem-panel">
        <Link to="/problems" style={{ color: '#8888aa', fontSize: '0.85rem', textDecoration: 'none', display: 'block', marginBottom: '1rem' }}>
          ← Back to Problems
        </Link>
        <h4>{problem.title}</h4>
        <span className={diffBadge[problem.difficulty]} style={{ display: 'inline-block', marginBottom: '1.2rem' }}>
          {problem.difficulty}
        </span>
        <p>{problem.description}</p>

        {result && (
          <div className={`alert-custom ${statusStyle[result] || 'alert-info'}`} style={{ marginTop: '1.5rem' }}>
            {result === 'ACCEPTED' ? '✅ ' : result === 'ERROR' ? '❌ ' : '⚠️ '}
            {result === 'ERROR' ? 'Submission failed. Try again.' : `Status: ${result}`}
          </div>
        )}
      </div>

      {/* Code Panel */}
      <div className="code-panel">
        <div className="code-toolbar">
          <select className="lang-select" value={language} onChange={handleLanguageChange}>
            {LANGUAGES.map(l => (
              <option key={l.value} value={l.value}>{l.label}</option>
            ))}
          </select>
          <button className="btn-submit-code" onClick={handleSubmit} disabled={loading}>
            {loading ? '⏳ Submitting...' : '🚀 Submit'}
          </button>
        </div>

        <textarea
          className="code-editor"
          value={code}
          onChange={e => setCode(e.target.value)}
          spellCheck={false}
        />
      </div>
    </div>
  );
}
