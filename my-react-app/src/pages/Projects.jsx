import { useCallback, useMemo, useState, useTransition } from 'react';
import ProjectCard from '../components/ProjectCard.jsx';
import Modal from '../components/Modal.jsx';

// Replace with your own projects
const PROJECTS = [
  {
    id: 1,
    title: 'Weather Dashboard',
    description: 'A responsive dashboard with 7-day forecasts and saved cities.',
    details: 'Fetches data from a public weather API, caches results, and supports light/dark mode.',
    tags: ['React', 'API', 'Charts'],
  },
  {
    id: 2,
    title: 'Task Tracker',
    description: 'Drag-and-drop task board with filters and local persistence.',
    details: 'Built with useReducer for state and localStorage for saving boards between visits.',
    tags: ['React', 'useReducer', 'CSS'],
  },
  {
    id: 3,
    title: 'Recipe Finder',
    description: 'Search thousands of recipes by ingredient.',
    details: 'Debounced search, skeleton loaders and a favourites list stored on the device.',
    tags: ['React', 'Search', 'UX'],
  },
  {
    id: 4,
    title: 'Expense Splitter',
    description: 'Split group bills fairly and see who owes whom.',
    details: 'Pure-function settlement algorithm with unit tests and a clean mobile-first layout.',
    tags: ['JavaScript', 'Algorithms'],
  },
  {
    id: 5,
    title: 'Landing Page Kit',
    description: 'A set of reusable, accessible marketing sections.',
    details: 'Sass-powered theming with CSS variables and a small component API.',
    tags: ['Sass', 'Design System'],
  },
  {
    id: 6,
    title: 'Markdown Notes',
    description: 'Write notes in Markdown with live preview.',
    details: 'Split-pane editor with autosave and export to .md files.',
    tags: ['React', 'Markdown'],
  },
];

export default function Projects() {
  const [query, setQuery] = useState(''); // updates instantly (input stays snappy)
  const [filter, setFilter] = useState(''); // updates as a low-priority transition
  const [isPending, startTransition] = useTransition();
  const [selected, setSelected] = useState(null);

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    startTransition(() => setFilter(value));
  };

  const visible = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return PROJECTS;
    return PROJECTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [filter]);

  const openProject = useCallback((project) => setSelected(project), []);
  const closeProject = useCallback(() => setSelected(null), []);

  return (
    <div className="container">
      <h1>Projects</h1>
      <p>A few things I've built. Search by title or tag.</p>

      <input
        className="search"
        type="search"
        placeholder="Search projects…"
        value={query}
        onChange={handleSearch}
        aria-label="Search projects"
      />

      <div className={`grid ${isPending ? 'pending' : ''}`} style={{ marginTop: '1.5rem' }}>
        {visible.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={openProject} />
        ))}
      </div>

      {visible.length === 0 && <p>No projects match “{filter}”.</p>}

      <Modal isOpen={Boolean(selected)} onClose={closeProject} title={selected?.title ?? ''}>
        {selected && (
          <>
            <p>{selected.details}</p>
            <div>
              {selected.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}

