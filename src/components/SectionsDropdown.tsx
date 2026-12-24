// Sections dropdown (Секции — docs/Structure.md), grouped by science:
// ФИЗИКА heading over the physics sections, АСТРОНОМИЯ over astronomy.
// A section is listed only when it has a published module at some level
// (owner decision: Електромагнетизъм, Оптика, Астрономия … stay reachable by
// URL but leave the menus until they have one), and the list is filtered by the
// site-wide level: a section with no categories at the active level (e.g.
// Модерна физика at 7–8) is hidden.
import { Menu, Transition } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/solid';
import classNames from 'classnames';
import { Link } from 'gatsby';
import * as React from 'react';
import MODULE_ORDERING, {
  SECTIONS,
  sectionLabel,
  Level,
  SectionID,
  chaptersForLevel,
} from '../../content/ordering';
import { useLevel } from '../context/LevelContext';
import { useTranslation } from 'react-i18next';

// Before hydration the persisted grade is unknown.
export const SECTIONS_WITH_MODULES: SectionID[] = SECTIONS.filter(section =>
  MODULE_ORDERING[section].some(chapter => chapter.items.length > 0)
);

/** The sections the menus list (Раздели dropdown, phone menu). */
export function useNavSections(readingLevel?: Level): SectionID[] {
  const { level, levelReady } = useLevel();
  return SECTIONS_WITH_MODULES.filter(
    // before hydration show every section with modules to keep SSR markup stable
    section =>
      (!levelReady && !readingLevel) ||
      chaptersForLevel(section, readingLevel ?? level).some(
        ch => ch.items.length > 0
      )
  );
}

export default function SectionsDropdown({
  currentSection = null as string | null,
  sidebarNav = false,
  readingLevel = undefined as Level | undefined,
  onSelect = null as ((section: string) => void) | null,
  noDarkMode = false,
}): JSX.Element {
  const { t } = useTranslation();
  const visibleSections = useNavSections(readingLevel);
  const { level, levelReady } = useLevel();
  const activeLevel = readingLevel ?? (levelReady ? level : undefined);
  return (
    <Menu as="div">
      {({ open }) => (
        <div className="relative h-full">
          {sidebarNav ? (
            <Menu.Button
              className={`group ${
                open || sidebarNav ? 'text-gray-900' : 'text-gray-500'
              } inline-flex items-center h-full space-x-2 text-base leading-6 font-medium hover:text-gray-900 focus:outline-none focus:text-gray-900 transition ease-in-out duration-150 ${
                !noDarkMode && `dark:text-dark-high-emphasis`
              }`}
            >
              <span>
                {currentSection
                  ? sectionLabel(currentSection as SectionID, activeLevel)
                  : t('sections')}
              </span>
              <ChevronDownIcon
                className={`${
                  open ? 'text-gray-500' : 'text-gray-400'
                } h-5 w-5 group-hover:text-gray-500 group-focus:text-gray-500 transition ease-in-out duration-150 ${
                  !noDarkMode &&
                  'dark:text-dark-med-emphasis dark:group-hover:text-dark-med-emphasis dark:group-focus:text-dark-med-emphasis'
                }`}
                aria-hidden="true"
              />
            </Menu.Button>
          ) : (
            <Menu.Button
              className={`group ${
                open || sidebarNav ? 'text-gray-900' : 'text-gray-500'
              } inline-flex items-center h-full space-x-2 border-b-2 border-transparent text-base leading-6 font-medium hover:text-gray-900 hover:border-gray-300  focus:outline-none focus:text-gray-900 focus:border-gray-300 transition ease-in-out duration-150 ${
                !noDarkMode &&
                `dark:text-dark-high-emphasis dark:hover:border-gray-500 dark:focus:border-gray-500`
              }`}
            >
              <span className="mt-0.5">
                {currentSection
                  ? sectionLabel(currentSection as SectionID, activeLevel)
                  : t('sections')}
              </span>
              <ChevronDownIcon
                className={`${
                  open ? 'text-gray-500' : 'text-gray-400'
                } h-5 w-5 mt-0.5 group-hover:text-gray-500 group-focus:text-gray-500 transition ease-in-out duration-150 ${
                  !noDarkMode &&
                  'dark:text-dark-med-emphasis dark:group-hover:text-dark-med-emphasis dark:group-focus:text-dark-med-emphasis'
                }`}
                aria-hidden="true"
              />
            </Menu.Button>
          )}
          <Transition
            show={open}
            as={React.Fragment}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
          >
            <Menu.Items
              static
              className={`origin-top-left absolute z-20 left-0 w-56 -ml-4 rounded-lg bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5 shadow-lg focus:outline-none ${
                sidebarNav ? 'mt-2' : '-mt-2'
              }`}
            >
              <div className="py-1">
                {visibleSections.map(section => (
                  <React.Fragment key={section}>
                    {section === 'mechanics' && (
                      <div className="px-4 pt-2 pb-1 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-dark-med-emphasis border-t border-gray-100 dark:border-gray-700 mt-1">
                        Физика
                      </div>
                    )}
                    {section === 'astronomy' && (
                      <div className="px-4 pt-2 pb-1 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-dark-med-emphasis border-t border-gray-100 dark:border-gray-700 mt-1">
                        Астрономия
                      </div>
                    )}
                    {section === currentSection ? (
                      <Menu.Item disabled>
                        <span className="block px-4 py-2 text-base font-medium leading-6 text-gray-400 dark:text-dark-med-emphasis relative">
                          {sectionLabel(section, activeLevel)}

                          <span className="text-gray-300 dark:text-dark-med-emphasis absolute inset-y-0 right-0 flex items-center pr-4">
                            <svg
                              className="h-5 w-5"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                            >
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </span>
                        </span>
                      </Menu.Item>
                    ) : sidebarNav ? (
                      <Menu.Item>
                        {({ active }) => (
                          <button
                            onClick={() => {
                              if (onSelect) onSelect(section);
                            }}
                            className={classNames(
                              'w-full text-left block px-4 py-2 text-base font-medium leading-6 focus:outline-none',
                              active
                                ? 'bg-gray-100 text-gray-900 dark:text-gray-100 dark:bg-gray-700'
                                : 'text-gray-700 dark:text-gray-100'
                            )}
                          >
                            {sectionLabel(section, activeLevel)}
                          </button>
                        )}
                      </Menu.Item>
                    ) : (
                      <Menu.Item>
                        {({ active }) => (
                          <Link
                            to={`/${section}/`}
                            className={classNames(
                              'block px-4 py-2 text-base font-medium leading-6 focus:outline-none',
                              active
                                ? 'bg-gray-100 text-gray-900 dark:text-gray-100 dark:bg-gray-700'
                                : 'text-gray-700 dark:text-gray-100'
                            )}
                          >
                            {sectionLabel(section, activeLevel)}
                          </Link>
                        )}
                      </Menu.Item>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </Menu.Items>
          </Transition>
        </div>
      )}
    </Menu>
  );
}
