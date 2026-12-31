interface Project {
  title: string;
  stack: string;
  summary: string;
  contribution: string;
  pictures: { file: string; alt: string; width?: number; height?: number }[];
  links: { label: string; href: string }[];
  preview: string;
  movie?: string;
  extra?: [string, string][];
  phones?: boolean;
}

const projects: Project[] = [
  {
    title: 'Breakpoint',
    preview: 'Explore the app',
    stack: 'Android · Firebase',
    summary: 'How much tech news fits between classes? Breakpoint gives engineering students a 20-second brief, then lets them dig into the full story.',
    contribution: 'I worked on discovery, reels and publishing, integrated Firebase and managed the Android release.',
    pictures: [
      { file: 'screen-1.webp', alt: 'Breakpoint app launch screen', width: 738, height: 1600 },
      { file: 'screen-2.webp', alt: 'Breakpoint reading interface', width: 738, height: 1600 },
      { file: 'screen-3.webp', alt: 'Breakpoint content feed', width: 738, height: 1600 },
    ],
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.ciedaily.app' },
      { label: 'Website source', href: 'https://github.com/manasvignesh/breakpoint-rep' },
    ],
    phones: true,
  },
  {
    title: 'VAAK',
    preview: 'Captions to notes',
    stack: 'Accessibility · Speech AI',
    summary: 'Lectures in India can switch languages mid-sentence. VAAK follows Telugu-English and Hindi-English discussions with live captions.',
    contribution: 'When the system is unsure about a word, it flags it so students know what to check in their notes.',
    pictures: [
      { file: 'vaak-classroom.webp', alt: 'VAAK classroom captions', width: 390, height: 844 },
      { file: 'vaak-notes.webp', alt: 'VAAK class notes' },
    ],
    links: [{ label: 'Explore the code', href: 'https://github.com/manasvignesh/VAAK' }],
    phones: true,
  },
  {
    title: 'BeenHere',
    preview: 'Explore the workflow',
    extra: [['after-desktop-case.webp', 'Case study'], ['after-desktop-install.webp', 'Installation']],
    stack: 'Developer tools · Python',
    summary: 'Before writing code, I want to know who has already tried the idea. BeenHere turns that question into a research step for coding agents.',
    contribution: 'It looks for existing projects and compares approaches to help developers decide what to reuse and what to build.',
    pictures: [{ file: 'after-desktop-method.webp', alt: 'BeenHere research workflow', width: 1040, height: 912 }],
    links: [{ label: 'Get the skill', href: 'https://github.com/manasvignesh/BeenHere' }],
  },
  {
    title: 'Motion Badminton',
    preview: 'See the court',
    stack: 'Three.js · MediaPipe',
    summary: 'Can you beat a fruit fly at badminton? Swing in front of your webcam to play against a simulation built from a map of fruit-fly neurons.',
    contribution: 'I turned the flight of the shuttle into signals the simulated fly can see. Your camera feed stays in the browser.',
    pictures: [{ file: 'motion-badminton.png', alt: 'Motion Badminton match', width: 1440, height: 900 }],
    links: [
      { label: 'Play in browser', href: 'https://lol-two-nu.vercel.app/' },
      { label: 'Source', href: 'https://github.com/manasvignesh/Lol' },
    ],
  },
  {
    title: 'Jugaad',
    preview: 'From build to test',
    stack: 'Godot · Physics puzzles',
    summary: 'Give two people the same pile of spare parts and see how differently they solve a problem. Jugaad turns that idea into 42 construction challenges.',
    contribution: 'Build a contraption, start the simulation and watch where it gives way. Sometimes one more bamboo stick is all it takes.',
    pictures: [{ file: 'jugaad-build.png', alt: 'Jugaad construction bench', width: 1280, height: 720 }],
    extra: [['jugaad-test.png', 'Testing the build'], ['jugaad-levels.png', 'Choose a challenge']],
    links: [{ label: 'Get the game source', href: 'https://github.com/manasvignesh/Jugaad' }],
  },
  {
    title: 'Pen Fight: Aura Wars',
    stack: 'Browser game · Matter.js',
    preview: 'Watch gameplay',
    movie: 'arena.mp4',
    summary: 'One desk, two pens. Flick your opponent off the edge before they do the same to you.',
    contribution: 'I rebuilt a classroom game in the browser. Where you hit the pen matters as much as how hard you flick it. A glancing shot can spin it right off the desk.',
    pictures: [{ file: 'classroom-match.webp', alt: 'Pen Fight classroom arena', width: 1440, height: 960 }],
    links: [
      { label: 'Play the game', href: 'https://pen-fight-aura-wars.manasvig43.workers.dev' },
      { label: 'Source', href: 'https://github.com/manasvignesh/Pen-Fight-Aura-Wars' },
    ],
  },
];

// Different cuts for each join, stable when scrolling backwards.
function PaperJoin({ number }: { number: number }) {
  const cut = Array.from({ length: 181 }, (_, i) => {
    const noise = Math.sin((i + number) * 72.13) * 43758.54;
    return (i / 1.8) + '% ' + (55 + 14 * Math.sin(i * .32 + number) + 30 * (noise - Math.floor(noise))) + '%';
  });
  return (
    <div className="paper-join" aria-hidden="true">
      <div style={{ clipPath: 'polygon(0 0,100% 0,' + cut.reverse().join(',') + ')' }} />
      <i /><i />
    </div>
  );
}

function ProjectScene({ project, number }: { project: Project; number: number }) {
  return (
    <article id={number === 1 ? 'breakpoint' : 'project' + number} className="project-scene">

      {number > 1 && <PaperJoin number={number} />}
      <div className="visual" data-movie={project.movie} data-extra={JSON.stringify(project.extra ?? [])}>
        <div className={project.phones ? 'project-photo phones' : 'project-photo'}>
          {project.pictures.map(({ file, alt, width, height }) => (
            <img key={file} src={`/${file}`} alt={alt} width={width} height={height} loading="lazy" />
          ))}
        </div>
        <button className="preview" type="button" aria-haspopup="dialog">{project.preview} ↗</button>
      </div>
      <div className="project-copy">
        <small>{`0${number} / ${project.stack}`}</small>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <p>{project.contribution}</p>
        {project.links.map(({ href, label }) => <a key={href} href={href}>{label} ↗</a>)}
      </div>
    </article>
  );
}

export function WorkProjects() {
  return (
    <>
      <div className="opening-project"><span id="project1" aria-hidden="true" />
        <ProjectScene project={projects[0]} number={1} />
      </div>
      {projects.slice(1).map((project, index) => (
        <ProjectScene key={project.title} project={project} number={index + 2} />
      ))}
    </>
  );
}
