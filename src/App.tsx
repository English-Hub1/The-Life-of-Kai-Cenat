import { useState } from 'react';
import { BookOpen, Headphones, Film, FileText, Layers, CheckCircle2 } from 'lucide-react';

interface PartSummary {
  id: number;
  title: string;
  subtitle: string;
  chaptersRange: string;
  youtubeWords: number;
  ttsWords: number;
  coverSrc: string;
  highlights: string[];
}

const AUDIOBOOK_PARTS: PartSummary[] = [
  {
    id: 1,
    title: 'The Life of Kai Cenat Audiobook-part 1',
    subtitle: 'Prologue & Part I: Roots of Concrete and Resilience',
    chaptersRange: 'Chapters 1–8',
    youtubeWords: 12220,
    ttsWords: 12427,
    coverSrc: '/src/assets/images/audiobook_part_1_v2_1797034424534.jpg',
    highlights: [
      'Brooklyn birth, Trinidadian & Haitian roots, and shelter resilience',
      'Frederick Douglass Academy lunchrooms and early family skits',
      'SUNY Morrisville midnight edits and the 2020 college dropout leap',
      'Crossing 100K subscribers and joining Fanum inside the Atlanta AMP House',
    ],
  },
  {
    id: 2,
    title: 'The Life of Kai Cenat Audiobook-part 2',
    subtitle: 'Part II & Early Part III: Streaming Crown & Global Studio',
    chaptersRange: 'Chapters 9–20',
    youtubeWords: 13244,
    ttsWords: 13485,
    coverSrc: '/src/assets/images/audiobook_part_2_1797034383299.jpg',
    highlights: [
      'February 2021 Twitch pivot, Rizz, Fanum Tax, and E-Dating theater',
      'Hip-hop crossovers with Lil Uzi Vert, 21 Savage, Drake, and Ice Spice',
      'February 2023 Mafiathon 1 breaking the record at 306,621 subscribers',
      'International IRL dispatches across Lagos, Accra, Tokyo, and London',
    ],
  },
  {
    id: 3,
    title: 'The Life of Kai Cenat Audiobook-part 3',
    subtitle: 'Late Part III & Part IV: Cinema, Crucible, and Endurance',
    chaptersRange: 'Chapters 21–34',
    youtubeWords: 12916,
    ttsWords: 13193,
    coverSrc: '/src/assets/images/audiobook_part_3_1797034383211.jpg',
    highlights: [
      'Cinema-grade shorts Building AMP & Dodgeball with Kevin Hart and Will Smith',
      'August 4, 2023 Union Square crowd surge, accountability, and May 2024 exoneration',
      'Historic Nike partnership, McDonald’s, and State Farm campaigns',
      '166-hour Elden Ring siege, Batman, Sekiro, and launching Mafiathon 2',
    ],
  },
  {
    id: 4,
    title: 'The Life of Kai Cenat Audiobook-part 4',
    subtitle: 'Late Part IV & Parts V–VII: 728,535 Summit & Legacy',
    chaptersRange: 'Chapters 35–55',
    youtubeWords: 13075,
    ttsWords: 13352,
    coverSrc: '/src/assets/images/audiobook_part_4_1797034383733.jpg',
    highlights: [
      'Crossing 728,535 subscribers and pledging 20% to build a school in Makoko',
      'Improvisational craft, clipping engines, and the technical broadcast cockpit',
      'Streamer University, Trisha Cenat’s anchor, and the AMP constellation',
      'Dismantling legacy media gatekeepers and closing chronology',
    ],
  },
];

const BOOK_PARTS = [
  'Part I: Roots of Concrete and Resilience (Chapters 1–8)',
  'Part II: The Digital Revolution and Cultural Crown (Chapters 9–17)',
  'Part III: Global Horizons, Cinema, and the Crucible (Chapters 18–26)',
  'Part IV: Empire, Endurance, and the Pinnacle (Chapters 27–35)',
  'Part V: The Language, Philosophy, and Craft of Live Broadcasting (Chapters 36–43)',
  'Part VI: The Architect of Next-Generation Culture (Chapters 44–50)',
  'Part VII: The Complete Biographical Chronicle and Reflections on an Era (Chapters 51–55)',
];

export default function App() {
  const [activePart, setActivePart] = useState<PartSummary>(AUDIOBOOK_PARTS[0]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <BookOpen className="h-5 w-5 text-amber-400" />
            <span className="font-semibold tracking-wide text-zinc-100">
              THE LIFE OF KAI CENAT
            </span>
          </div>
          <span className="text-sm text-zinc-400">Expanded Edition · Walusimbi Leon</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12 space-y-16">
        <section className="grid gap-10 lg:grid-cols-[320px_1fr] items-center">
          <div className="overflow-hidden rounded-xl border border-amber-500/30 shadow-2xl shadow-amber-950/30">
            <img
              src="/src/assets/images/marketing_cover_1797034382255.jpg"
              alt="The Life of Kai Cenat Marketing Cover by Walusimbi Leon"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
                Expanded Edition Biography &amp; Audiobook Suite
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                The Life of Kai Cenat
              </h1>
              <p className="text-lg text-zinc-300">
                Kailen Carlo Cenat III: From the Concrete to Global Culture — by{' '}
                <span className="font-semibold text-amber-300">Walusimbi Leon</span>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-4">
                <p className="text-2xl font-bold text-amber-400">51,451</p>
                <p className="text-xs text-zinc-400">Manuscript Words</p>
              </div>
              <div className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-4">
                <p className="text-2xl font-bold text-white">7 Parts</p>
                <p className="text-xs text-zinc-400">55 Chapters + Prologue</p>
              </div>
              <div className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-4">
                <p className="text-2xl font-bold text-white">4 Parts</p>
                <p className="text-xs text-zinc-400">Balanced YouTube Splits</p>
              </div>
              <div className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-4">
                <p className="text-2xl font-bold text-amber-400">af_heart</p>
                <p className="text-xs text-zinc-400">Kokoro 0.85x · 128k</p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 text-sm text-zinc-300">
              <div className="flex items-start gap-2.5 rounded-lg border border-zinc-800/80 bg-zinc-900/40 p-3">
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <div>
                  <p className="font-medium text-white">Full Manuscript &amp; YouTube Copy</p>
                  <p className="text-xs text-zinc-400">manuscript.txt &amp; YouTube/manuscript.txt</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-lg border border-zinc-800/80 bg-zinc-900/40 p-3">
                <Headphones className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <div>
                  <p className="font-medium text-white">TTS-Sanitized Part Scripts</p>
                  <p className="text-xs text-zinc-400">YouTube/Audiobooks/parts/ (0 artifacts)</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-lg border border-zinc-800/80 bg-zinc-900/40 p-3">
                <Layers className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <div>
                  <p className="font-medium text-white">Part Cover Art &amp; Metadata</p>
                  <p className="text-xs text-zinc-400">YouTube/Audiobooks/Photoes &amp; metadata.txt</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-lg border border-zinc-800/80 bg-zinc-900/40 p-3">
                <Film className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <div>
                  <p className="font-medium text-white">Video Overlay Pipeline</p>
                  <p className="text-xs text-zinc-400">.github/workflows/audiobook-video-text-overlay.yml</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">Audiobook Parts &amp; Static Covers</h2>
              <p className="text-sm text-zinc-400">
                Four balanced splits prepared for Kokoro TTS (af_heart, speed 0.85, 128k) and synchronized word-level video captions.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIOBOOK_PARTS.map((part) => {
              const selected = activePart.id === part.id;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setActivePart(part)}
                  className={`group text-left overflow-hidden rounded-xl border transition ${
                    selected
                      ? 'border-amber-400 bg-zinc-900 shadow-lg shadow-amber-950/30'
                      : 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700'
                  }`}
                >
                  <div className="aspect-video overflow-hidden bg-zinc-950">
                    <img
                      src={part.coverSrc}
                      alt={part.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-4 space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                      Part {part.id} · {part.chaptersRange}
                    </p>
                    <p className="text-sm font-semibold text-white line-clamp-1">{part.title}</p>
                    <p className="text-xs text-zinc-400">
                      {part.youtubeWords.toLocaleString()} words ({part.ttsWords.toLocaleString()} TTS)
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid gap-6 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 lg:grid-cols-[1.2fr_1fr] items-center">
            <div className="overflow-hidden rounded-lg border border-zinc-800">
              <img
                src={activePart.coverSrc}
                alt={activePart.title}
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="space-y-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  {activePart.chaptersRange}
                </span>
                <h3 className="mt-1 text-xl font-bold text-white">{activePart.title}</h3>
                <p className="text-sm text-zinc-400">{activePart.subtitle}</p>
              </div>
              <ul className="space-y-2.5 text-sm text-zinc-300">
                {activePart.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 space-y-4">
          <h2 className="text-xl font-bold text-white">Expanded Seven-Part Architecture</h2>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {BOOK_PARTS.map((line) => (
              <div
                key={line}
                className="rounded-lg border border-zinc-800/80 bg-zinc-950/60 px-4 py-3 text-sm text-zinc-300"
              >
                {line}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
