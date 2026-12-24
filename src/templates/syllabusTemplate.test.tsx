/** @jest-environment jsdom */
import * as React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Template from './syllabusTemplate';
import ordering, {
  Level,
  SectionID,
  chaptersForLevel,
  moduleLevel,
  LEVEL_LABELS,
  LEVELS,
  SECTIONS,
} from '../../content/ordering';

// Section pages without a full Gatsby build: the page shell, progress data
// and translations are stubbed; the ordering (content/ordering.ts) is real.
const mockLevel = { level: '9-10', levelReady: true, setLevel: jest.fn() };
jest.mock('../context/LevelContext', () => ({
  useLevel: () => mockLevel,
}));
jest.mock('gatsby', () => ({
  graphql: () => null,
  Link: ({ to, children, ...props }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
}));
jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));
jest.mock('../i18n', () => ({}));
jest.mock(
  '../components/layout',
  () =>
    function Layout({ children }) {
      return <>{children}</>;
    }
);
jest.mock('../components/seo', () => () => null);
jest.mock('../components/TopNavigationBar/TopNavigationBar', () => () => null);
jest.mock(
  '../components/Dashboard/ModuleLink',
  () =>
    function ModuleLink({ link }) {
      return <div data-testid="module-link">{link.title}</div>;
    }
);
jest.mock('../components/Dashboard/DashboardProgress', () => ({
  __esModule: true,
  default: ({ total }) => <div data-testid="progress">{total} общо</div>,
  DashboardProgressSmall: () => null,
}));
jest.mock('../utils/getProgressInfo', () => ({
  useModulesProgressInfo: () => ({}),
  useProblemsProgressInfo: () => ({}),
}));

function renderSection(division: SectionID, level: Level = '9-10') {
  mockLevel.level = level;
  const modules = ordering[division]
    .flatMap(c => c.items)
    .map(id => ({
      id,
      frontmatter: { id, title: id, description: '', frequency: null },
      isIncomplete: false,
      fields: { gitAuthorTime: null },
    }));
  const problems = modules.flatMap(({ id }) =>
    [id, 'shared'].map(uniqueId => ({
      uniqueId,
      name: uniqueId,
      module: { frontmatter: { id } },
    }))
  );
  return render(
    <Template
      data={{ modules: { nodes: modules }, problems: { nodes: problems } }}
      pageContext={{
        division,
        problemCountBySubject: { physics: 3402, astronomy: 3664 },
      }}
    />
  );
}

test('direct link to an unavailable section leaves the grade unchanged', () => {
  renderSection('modern-physics', '7-8');
  expect(screen.queryAllByTestId('module-link')).toHaveLength(0);
  expect(
    screen.queryByRole('button', { name: LEVEL_LABELS['7-8'] })
  ).toBeNull();
  expect(screen.getByRole('link', { name: 'светлина и звук' })).toHaveAttribute(
    'href',
    '/optics/'
  );
});

describe.each(SECTIONS)('%s', division => {
  test.each(
    LEVELS.filter(level => division !== 'modern-physics' || level !== '7-8')
  )(
    'has a complete syllabus for %s and counts only visible problems',
    level => {
      const { container } = renderSection(division, level);
      const ids = chaptersForLevel(division, level).flatMap(c => c.items);
      expect(container.querySelectorAll('h1')).toHaveLength(1);
      expect(screen.queryByText(/показваме/)).toBeNull();
      expect(
        screen.getAllByTestId('module-link').map(n => n.textContent)
      ).toEqual(ids);
      expect(screen.getAllByTestId('progress').map(n => n.textContent)).toEqual(
        [ids.length + ' общо', ids.length + 1 + ' общо']
      );
      expect(
        screen.getByRole('button', { name: LEVEL_LABELS[level] })
      ).toHaveAttribute('aria-pressed', 'true');
      for (const id of ids) expect(moduleLevel(id) ?? level).toEqual(level);
      expect(new Set(ids).size).toEqual(ids.length);
    }
  );
});

test('direct links to introductory pages and advanced kinematics retain their scope', () => {
  expect(moduleLevel('general-intro')).toBeUndefined();
  expect(moduleLevel('st-kin-odes')).toBe('olymp');
  expect(chaptersForLevel('mechanics', 'olymp')[0].items).toEqual([
    'st-kin-odes',
    'st-kin-tricks',
    'st-kin-2d',
    'st-kin-optimal',
  ]);
});
