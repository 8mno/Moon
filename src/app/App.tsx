import { moonConfig } from '../config/moon.config.ts';

/** Temporary shell that proves the typed config reaches the UI. Replaced in Phase 3. */
export function App() {
  const { profile, links } = moonConfig;
  return (
    <main className="shell">
      <h1>{profile.name}</h1>
      <ul>
        {links.map((link) => (
          <li key={link.id}>
            <a href={link.url} rel="noopener noreferrer">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
