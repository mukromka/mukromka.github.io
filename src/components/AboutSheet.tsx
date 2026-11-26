import { Award, BadgeCheck, FileText } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { CV_URL } from "@/lib/site";

const TOOLS = [
  "Unity",
  "C#",
  "Figma",
  "Photoshop",
  "Illustrator",
  "Clip Studio Paint",
  "CorelDraw",
  "GitHub",
  "Claude",
  "Codex",
  "Antigravity",
];

const RECOGNITION = [
  { icon: BadgeCheck, title: "Unity Certified Game Developer", detail: "Google Play x Unity, 2024" },
  { icon: Award, title: "Best Booth", detail: "KMIPN, 2021" },
  { icon: Award, title: "3rd place, mobile game category", detail: "IMETC, 2020" },
  { icon: Award, title: "Top 5 Favorite", detail: "LINE Creativate, 2018" },
];

const TALKS = [
  { id: "fSNZN2eGCYo", title: "UI/UX dari Analisa ke Aksi", host: "GADAS x Maxy Academy" },
  { id: "ae6HzuAkDBw", title: "G-TALK #8: Menjadi Webtoon Creator", host: "Gametech PENS" },
];

const SKILLS = skillCategories.flatMap((cat) => cat.skills.map((sk) => sk.name));

// One marquee "copy" must be wider than the widest screen, so short rows repeat until they have 24+ chips.
const fill = (row: string[]) => Array.from({ length: Math.ceil(24 / row.length) }, () => row).flat();

export function AboutSheet() {
  return (
    <section id="about" className="border-y border-line/60 bg-panel/40 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-7">
          <div className="flex items-end gap-5">
            <img
              src="/hero.webp"
              alt="Portrait of Mukrom Karunia Azza"
              className="h-28 w-28 shrink-0 rounded-full bg-raised object-cover object-top ring-2 ring-line lg:hidden"
            />
            <h2 className="font-display text-[clamp(2rem,4.6vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.03em]">
              About me
            </h2>
          </div>

          <div className="mt-6 max-w-[60ch] space-y-4 text-lg leading-relaxed text-ink/90">
            <p>
              I&apos;m Azza, a designer and developer from Indonesia, a Unity Certified Game Developer with a Game
              Technology degree from PENS. I make games, websites, and other creative things, and I like owning both
              halves: the design and the code that makes it work. Since December 2023 I&apos;ve been at PT. Kreatif Maju Bersama, designing game UI and
              building web games in Unity.
            </p>
            <p>
              AI is part of how I build. I use Claude, Codex, and Antigravity every day to speed up the technical side,
              from writing and debugging code to trying ideas quickly, so more of my time goes into design and detail.
            </p>
            <p className="text-dim">
              I started in webtoons, writing scripts and base colours for Moon Flower, then drew the UI and art for Mie
              Ayam Simulator at Eternal Clover Studio. Outside work I help organize Global Game Jam Surabaya.
            </p>
          </div>

          <h3 className="mt-8 font-display text-lg font-semibold tracking-tight">Awards &amp; certification</h3>
          <ul className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {RECOGNITION.map(({ icon: Icon, title, detail }) => (
              <li key={title} className="flex gap-3">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-cursor" aria-hidden />
                <span>
                  <span className="font-medium">{title}</span>
                  <span className="block text-sm text-dim">{detail}</span>
                </span>
              </li>
            ))}
          </ul>

          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-control border border-line px-5 font-semibold transition-colors hover:border-cursor hover:text-cursor"
          >
            <FileText className="h-4 w-4" />
            Read the full CV (PDF)
          </a>
        </div>

        <div className="lg:col-span-5">
          <h3 className="font-display text-lg font-semibold tracking-tight">Talks &amp; podcasts</h3>
          <ul className="mt-4 grid gap-3">
            {TALKS.map(({ id, title, host }) => (
              <li key={id}>
                <a
                  href={`https://www.youtube.com/watch?v=${id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-control border border-line/70 p-3 transition-colors hover:border-cursor"
                >
                  <img
                    src={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`}
                    alt=""
                    loading="lazy"
                    className="aspect-video w-32 shrink-0 rounded-md bg-raised object-cover opacity-85 transition-opacity group-hover:opacity-100 sm:w-40"
                  />
                  <span className="min-w-0">
                    <span className="line-clamp-2 font-medium leading-snug">{title}</span>
                    <span className="mt-1 block truncate text-sm text-dim">{host}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-14 space-y-3">
        {([
          ["Skills", SKILLS],
          ["Tools", TOOLS],
        ] as [string, string[]][]).map(([label, row], i) => (
          <div key={label} className="flex items-center gap-4 pl-4 sm:pl-6 lg:pl-[max(2.5rem,calc((100%-80rem)/2+2.5rem))]">
            <span className="w-12 shrink-0 text-xs font-semibold uppercase tracking-wider text-dim">{label}</span>
            <div className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto">
              <ul
                aria-label={label}
                className={`motion-loop flex w-max animate-marquee hover:[animation-play-state:paused] ${i === 1 ? "[animation-direction:reverse]" : ""}`}
              >
                {/* Copies past the first are only there for the seamless -50% loop; hidden from screen readers. */}
                {[...fill(row), ...fill(row)].map((t, j) => (
                  <li
                    key={j}
                    aria-hidden={j >= row.length || undefined}
                    className="mr-2 shrink-0 rounded-control bg-raised px-3 py-1.5 text-sm font-medium"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
