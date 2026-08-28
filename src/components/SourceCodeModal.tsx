import React, { useState } from 'react';
import { X, Copy, Check, FileCode, Terminal, Sparkles } from 'lucide-react';
import { Project } from '../types';

interface SourceCodeModalProps {
  project: Project | null;
  onClose: () => void;
}

export const SourceCodeModal: React.FC<SourceCodeModalProps> = ({ project, onClose }) => {
  const [selectedSnippetIdx, setSelectedSnippetIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  if (!project || !project.codeSnippets.length) return null;

  const currentSnippet = project.codeSnippets[selectedSnippetIdx] || project.codeSnippets[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(currentSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      id="source-code-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        id="source-code-modal-content"
        className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl bg-neutral-950 border border-neutral-800 text-neutral-200 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 bg-neutral-900 border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-neutral-100 flex items-center gap-2">
                <span>{project.title}</span>
                <span className="text-xs font-mono text-neutral-400 font-normal">
                  — Architectural Source Code
                </span>
              </h3>
              <p className="text-xs text-neutral-400 font-mono">
                Inspect key algorithms, controllers, and state reducers
              </p>
            </div>
          </div>

          <button
            id="close-source-modal-btn"
            onClick={onClose}
            className="p-2 rounded-lg bg-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-700 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher if multiple snippets */}
        {project.codeSnippets.length > 1 && (
          <div className="flex items-center gap-2 px-4 py-2 bg-neutral-900/60 border-b border-neutral-800 overflow-x-auto">
            {project.codeSnippets.map((snippet, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedSnippetIdx(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all ${
                  selectedSnippetIdx === idx
                    ? 'bg-neutral-800 text-emerald-400 font-semibold border border-neutral-700'
                    : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/40'
                }`}
              >
                <FileCode className="w-3.5 h-3.5" />
                <span>{snippet.fileName}</span>
              </button>
            ))}
          </div>
        )}

        {/* Snippet Context Bar */}
        <div className="px-4 py-2.5 bg-neutral-900/30 border-b border-neutral-800/60 flex items-center justify-between text-xs font-mono">
          <div className="text-neutral-400 text-xs">
            <span className="text-emerald-400 font-bold">{currentSnippet.fileName}</span>
            <span className="mx-2 text-neutral-600">•</span>
            <span className="text-neutral-400">{currentSnippet.description}</span>
          </div>

          <button
            id="copy-snippet-btn"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Code</span>
              </>
            )}
          </button>
        </div>

        {/* Code Viewer */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-neutral-950 font-mono text-xs text-neutral-300 leading-relaxed">
          <pre className="overflow-x-auto selection:bg-emerald-500/30">
            <code>{currentSnippet.code}</code>
          </pre>
        </div>

        {/* Footer info */}
        <div className="p-3 bg-neutral-900 border-t border-neutral-800 flex items-center justify-between text-[11px] font-mono text-neutral-400">
          <span>Language: {currentSnippet.language}</span>
          <span className="text-emerald-400">Type-Safe Clean Architecture</span>
        </div>

      </div>
    </div>
  );
};
