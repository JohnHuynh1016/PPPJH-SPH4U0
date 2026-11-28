import type { ReactNode } from 'react';
import FloatingNav from '@/components/FloatingNav';

type JournalEntry = {
  number: string;
  category: string;
  title: string;
  date: string;
  prompt: string;
  reflectionPrompt: string;
  takeawayPrompt: string;
  visualLabel: string;
};

// Replace the prompts below with your actual conference notes.
// Keeping the entries in this array makes the page easy to expand later.
const journalEntries: JournalEntry[] = [
  {
    number: '01',
    category: 'SESSION NOTES',
    title: 'The idea that started the conversation',
    date: 'ADD DATE · ADD SESSION',
    prompt:
      'Capture the central idea of this session. What was discussed, demonstrated, or debated? Focus on the details that made this session worth remembering.',
    reflectionPrompt:
      'What caught your attention? Was there an argument, example, or perspective that challenged what you expected?',
    takeawayPrompt:
      'What is one idea from this session that you want to remember or explore further?',
    visualLabel: 'Add a photograph, slide, sketch, or detail from this session.',
  },
  {
    number: '02',
    category: 'A THOUGHT TO KEEP',
    title: 'A question I kept coming back to',
    date: 'ADD DATE · ADD SESSION',
    prompt:
      'Write down the question, discussion, or moment that stayed with you after the session ended. Give the reader enough context to understand why it mattered.',
    reflectionPrompt:
      'What made this question difficult, interesting, or unexpected? Has your thinking changed since then?',
    takeawayPrompt:
      'What would you like to investigate, ask, or do differently because of this conversation?',
    visualLabel: 'Add a related photo, quote, notebook page, or conference material.',
  },
  {
    number: '03',
    category: 'LOOKING AHEAD',
    title: 'Taking the experience beyond the room',
    date: 'ADD DATE · ADD SESSION',
    prompt:
      'Connect the conference experience to something outside the event: a project, a personal goal, a course, or an idea you would like to put into practice.',
    reflectionPrompt:
      'What did the experience reveal about your interests, assumptions, or next steps?',
    takeawayPrompt:
      'Name one practical action you can take after the conference.',
    visualLabel: 'Add a photo or visual that represents the idea you are taking forward.',
  },
];

function NoteField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="border-t border-[#dfe8df] pt-4">
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#477652]">
        {label}
      </p>
      <p className="mt-2 text-sm leading-7 text-[#536057]">{children}</p>
    </div>
  );
}

export default function ConferenceJournalPage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#fafbf8] text-[#17231b] selection:bg-green-200 selection:text-green-950">
      <FloatingNav />
      <h1>Hello World</h1>
    </main>
  );
}
