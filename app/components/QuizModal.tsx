'use client';

import { FileText, GraduationCap, X } from 'lucide-react';
import { useState } from 'react';
import { toggleQuizDocument } from '@/lib/quiz';
import type { Document } from '../types';

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  documents: Document[];
  /** Ticked when the window opens: the documents ticked in the sidebar. */
  initialSelected: string[];
  /** The topic box starts with what the student typed in the chat box. */
  initialTopic: string;
  onStart: (documentIds: string[], topic: string) => void;
}

/** Pick the documents (one or more) and, optionally, a topic for a quiz. */
export default function QuizModal({
  isOpen,
  onClose,
  documents,
  initialSelected,
  initialTopic,
  onStart,
}: QuizModalProps) {
  const [selected, setSelected] = useState<string[]>(() =>
    initialSelected.filter((id) => documents.some((d) => d.id === id)),
  );
  const [topic, setTopic] = useState(initialTopic);

  if (!isOpen) return null;

  const sorted = [...documents].sort((a, b) => a.filename.localeCompare(b.filename));
  const allSelected = selected.length === documents.length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quiz-title"
        className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-columbia-600" />
            <h2 id="quiz-title" className="text-lg font-semibold text-slate-800">
              Quiz me
            </h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-lg transition-colors" title="Close">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-slate-700">
                Documents to quiz on ({selected.length} of {documents.length})
              </label>
              <button
                onClick={() => setSelected(allSelected ? [] : documents.map((d) => d.id))}
                className="text-xs font-medium text-columbia-600 hover:underline"
              >
                {allSelected ? 'Clear all' : 'Select all'}
              </button>
            </div>
            <ul className="border border-slate-200 rounded-lg divide-y divide-slate-100 max-h-64 overflow-y-auto">
              {sorted.map((doc) => (
                <li key={doc.id}>
                  <label className="flex items-center gap-3 px-3 py-2 cursor-pointer hover:bg-slate-50">
                    <input
                      type="checkbox"
                      checked={selected.includes(doc.id)}
                      onChange={() => setSelected((prev) => toggleQuizDocument(prev, doc.id))}
                      className="w-4 h-4 accent-columbia-600"
                    />
                    <FileText className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    <span className="text-sm text-slate-700 break-all">{doc.filename}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <label htmlFor="quiz-topic" className="block text-sm font-medium text-slate-700 mb-2">
              Topic <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <input
              id="quiz-topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="For example: pricing strategy. Leave empty for the key ideas."
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-columbia-500"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
          <button onClick={onClose} className="px-4 py-2 text-slate-600 hover:bg-slate-200 rounded-lg transition-colors">
            Cancel
          </button>
          <button
            onClick={() => onStart(selected, topic)}
            disabled={selected.length === 0}
            className="px-4 py-2 bg-columbia-600 text-white rounded-lg hover:bg-columbia-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            title={selected.length === 0 ? 'Tick at least one document' : 'Start the quiz'}
          >
            Start quiz
          </button>
        </div>
      </div>
    </div>
  );
}
