import {
  createContext,
  startTransition,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
  addTransitionType,
  type ReactNode,
} from 'react';
import { CONTENT, type LocaleDictionary } from '@/data/content';
import { PROJECT_BY_SLUG, PROJECTS } from '@/data/projects';
import type { Lang, Project, ProjectCategoryKey, ViewMode } from '@/types';

interface PortfolioState {
  lang: Lang;
  view: ViewMode;
  category: ProjectCategoryKey;
  selectedProjectSlug: string | null;
}

interface PortfolioActions {
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  navigateToView: (view: ViewMode, sectionId?: string) => void;
  setCategory: (category: ProjectCategoryKey) => void;
  openProject: (slug: string) => void;
  closeProject: () => void;
}

interface PortfolioMeta {
  t: LocaleDictionary;
  featuredProjects: Project[];
  filteredProjects: Project[];
  selectedProject: Project | null;
  categoryCounts: Record<ProjectCategoryKey, number>;
}

interface PortfolioContextValue {
  state: PortfolioState;
  actions: PortfolioActions;
  meta: PortfolioMeta;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

const VALID_CATEGORIES = new Set<ProjectCategoryKey>(['all', 'pro', 'personal', 'school']);
const FEATURED_SLUGS = [
  'cloud-zero-downtime',
  'unbuild-cloud-automation',
  'github-iac-gitops',
  'proxmox-homelab',
  'password-vault-devsecops',
] as const;

function readInitialStateFromUrl(): PortfolioState {
  if (typeof window === 'undefined') {
    return { lang: 'fr', view: 'home', category: 'all', selectedProjectSlug: null };
  }
  const params = new URLSearchParams(window.location.search);
  const langParam = params.get('lang');
  const viewParam = params.get('view');
  const catParam = params.get('cat') as ProjectCategoryKey | null;
  const projectParam = params.get('project');

  const lang: Lang = langParam === 'en' ? 'en' : 'fr';
  const view: ViewMode = viewParam === 'cv' ? 'cv' : viewParam === 'work' ? 'work' : 'home';
  const category: ProjectCategoryKey =
    catParam && VALID_CATEGORIES.has(catParam) ? catParam : 'all';
  const selectedProjectSlug =
    projectParam && PROJECT_BY_SLUG.has(projectParam) ? projectParam : null;

  return { lang, view, category, selectedProjectSlug };
}

function syncStateToUrl(state: PortfolioState) {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  if (state.lang === 'en') url.searchParams.set('lang', 'en');
  else url.searchParams.delete('lang');

  if (state.view !== 'home') url.searchParams.set('view', state.view);
  else url.searchParams.delete('view');

  if (state.category !== 'all') url.searchParams.set('cat', state.category);
  else url.searchParams.delete('cat');

  if (state.selectedProjectSlug) url.searchParams.set('project', state.selectedProjectSlug);
  else url.searchParams.delete('project');

  const nextUrl = `${url.pathname}${url.search}${url.hash}`;
  window.history.replaceState(null, '', nextUrl);
}

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PortfolioState>(readInitialStateFromUrl);

  useEffect(() => {
    document.documentElement.lang = state.lang;
    syncStateToUrl(state);
  }, [state]);

  useEffect(() => {
    const onPopState = () => {
      startTransition(() => {
        setState(readInitialStateFromUrl());
      });
    };
    window.addEventListener('popstate', onPopState, { passive: true });
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const setLang = useCallback((lang: Lang) => {
    startTransition(() => {
      setState((prev) => ({ ...prev, lang }));
    });
  }, []);

  const toggleLang = useCallback(() => {
    startTransition(() => {
      setState((prev) => ({ ...prev, lang: prev.lang === 'fr' ? 'en' : 'fr' }));
    });
  }, []);

  const navigateToView = useCallback((view: ViewMode, sectionId?: string) => {
    startTransition(() => {
      if (typeof addTransitionType === 'function') {
        addTransitionType(view === 'home' ? 'nav-back' : 'nav-forward');
      }
      setState((prev) => ({
        ...prev,
        view,
        selectedProjectSlug: null,
      }));
    });

    if (view !== 'home') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else if (sectionId) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const setCategory = useCallback((category: ProjectCategoryKey) => {
    startTransition(() => {
      setState((prev) => ({ ...prev, category }));
    });
  }, []);

  const openProject = useCallback((slug: string) => {
    if (!PROJECT_BY_SLUG.has(slug)) return;
    setState((prev) => ({ ...prev, selectedProjectSlug: slug }));
  }, []);

  const closeProject = useCallback(() => {
    setState((prev) => ({ ...prev, selectedProjectSlug: null }));
  }, []);

  const featuredProjects = useMemo(
    () =>
      FEATURED_SLUGS.map((slug) => PROJECT_BY_SLUG.get(slug)).filter(
        (p): p is Project => Boolean(p),
      ),
    [],
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategoryKey, number> = {
      all: PROJECTS.length,
      pro: 0,
      personal: 0,
      school: 0,
    };
    for (const p of PROJECTS) {
      counts[p.categoryKey] += 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (state.category === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.categoryKey === state.category);
  }, [state.category]);

  const selectedProject = useMemo(
    () => (state.selectedProjectSlug ? PROJECT_BY_SLUG.get(state.selectedProjectSlug) ?? null : null),
    [state.selectedProjectSlug],
  );

  const value = useMemo<PortfolioContextValue>(
    () => ({
      state,
      actions: {
        setLang,
        toggleLang,
        navigateToView,
        setCategory,
        openProject,
        closeProject,
      },
      meta: {
        t: CONTENT[state.lang],
        featuredProjects,
        filteredProjects,
        selectedProject,
        categoryCounts,
      },
    }),
    [
      state,
      setLang,
      toggleLang,
      navigateToView,
      setCategory,
      openProject,
      closeProject,
      featuredProjects,
      filteredProjects,
      selectedProject,
      categoryCounts,
    ],
  );

  return <PortfolioContext value={value}>{children}</PortfolioContext>;
}

export function usePortfolio(): PortfolioContextValue {
  const ctx = use(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider');
  }
  return ctx;
}
