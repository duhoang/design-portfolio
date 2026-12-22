import { useState, type ReactNode } from 'react';
import PortfolioNav from '../components/PortfolioNav';

/** Single-colour store logos (24x24 viewBox), drawn in the link's text colour. */
const STORE_ICONS = {
  apple:
    'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701',
  play: 'M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z',
};

function Logo({ name }: { name: keyof typeof STORE_ICONS }) {
  return (
    <svg className="inline-logo" viewBox="0 0 24 24" aria-hidden="true">
      <path d={STORE_ICONS[name]} />
    </svg>
  );
}

type AiApp = {
  name: string;
  tagline: ReactNode;
  icon: string;
  /** One fills the frame; several are shown side by side. */
  screenshots: string[];
  storeLabel: string;
  store: keyof typeof STORE_ICONS;
  storeUrl: string;
  /** Round icons (e.g. Lil'Budd) are shown as a circle instead of a rounded square. */
  roundIcon?: boolean;
};

const APPS: AiApp[] = [
  {
    name: 'AISketch',
    tagline: (
      <>
        Create AI art with <Logo name="apple" />
        Pencil
      </>
    ),
    icon: '/img/AppIcon-AIS.png',
    screenshots: ['/img/aisketch-screenshot.png'],
    storeLabel: 'AppStore',
    store: 'apple',
    storeUrl: 'https://apps.apple.com/us/app/aisketch/id6748599847',
  },
  {
    name: 'Lil’Budd',
    tagline: 'Customizable AI Friend',
    icon: '/img/AppIcon-LilBudd.png',
    screenshots: ['/img/lilbudd-screen1.png', '/img/lilbudd-screen2.png'],
    storeLabel: 'AppStore',
    store: 'apple',
    storeUrl: 'https://apps.apple.com/us/app/lilbudd/id6848777885', // TODO: Play Store link
    roundIcon: false,
  },
];

/** An image that disappears (leaving its styled container) if the file is missing. */
function OptionalImage({ src, alt }: { src: string; alt: string }) {
  const [missing, setMissing] = useState(false);
  if (missing) return null;
  return <img src={src} alt={alt} onError={() => setMissing(true)} />;
}

function AppCard({ app }: { app: AiApp }) {
  return (
    <div className="ai-app">
      <div className="ai-app-header">
        <div className={`ai-app-icon${app.roundIcon ? ' round' : ''}`}>
          <OptionalImage src={app.icon} alt="" />
        </div>
        <div>
          <h2>{app.name}</h2>
          <p>{app.tagline}</p>
        </div>
      </div>
      <div className="ai-app-shot">
        {app.screenshots.map((src) => (
          <OptionalImage key={src} src={src} alt={`${app.name} screenshot`} />
        ))}
      </div>
      <a
        className="ai-app-link"
        href={app.storeUrl || undefined}
        target="_blank"
        rel="noreferrer"
      >
        <Logo name={app.store} />
        Try it on the {app.storeLabel}
      </a>
    </div>
  );
}

export default function AiApps() {
  return (
    <div className="portfolio">
      <PortfolioNav />
      <div className="ai-apps">
        <div className="text">
          <h1>My AI Apps</h1>
          <p>
            I make AI apps that explore topics that I’m interested in: creativity with AI,
            and the relationship between human and AI.
          </p>
        </div>
        <div className="ai-app-list">
          {APPS.map((app) => (
            <AppCard key={app.name} app={app} />
          ))}
        </div>
      </div>
    </div>
  );
}
