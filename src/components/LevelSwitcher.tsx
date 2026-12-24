// Site-wide level selector — same UX as the language switcher: pick your
// класова група once and every section shows the categories for that level
// (docs/Structure.md). Selecting a level never navigates.
import { Menu, Transition } from '@headlessui/react';
import {
  AcademicCapIcon,
  CheckIcon,
  ChevronDownIcon,
} from '@heroicons/react/solid';
import classNames from 'classnames';
import * as React from 'react';
import { LEVEL_LABELS, LEVELS } from '../../content/ordering';
import { useLevel } from '../context/LevelContext';

export default function LevelSwitcher(): JSX.Element {
  const { level, levelReady, setLevel } = useLevel();
  const label = levelReady ? LEVEL_LABELS[level] : 'Ниво';

  return (
    <Menu as="div" className="relative">
      {({ open }) => (
        <>
          <Menu.Button
            title="Ниво за всички раздели"
            aria-label={`Ниво за всички раздели, ${label}`}
            className={classNames(
              'inline-flex items-center gap-1 sm:gap-1.5 whitespace-nowrap rounded-lg border px-2 sm:px-2.5 py-1.5 text-sm font-medium leading-5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900',
              open
                ? 'border-indigo-300 bg-indigo-50 text-indigo-800 dark:border-indigo-500 dark:bg-indigo-950 dark:text-indigo-100'
                : 'border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700'
            )}
          >
            <AcademicCapIcon
              className="hidden sm:block h-4 w-4 text-indigo-500 dark:text-indigo-300"
              aria-hidden="true"
            />
            <span className="hidden sm:inline">{label}</span>
            <span className="sm:hidden">
              {levelReady && level === 'olymp' ? 'Спец. тема' : label}
            </span>
            <ChevronDownIcon
              className={classNames(
                'h-4 w-4 text-gray-400 transition-transform',
                open && 'rotate-180'
              )}
              aria-hidden="true"
            />
          </Menu.Button>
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
              className="origin-top-left sm:origin-top-right absolute z-30 left-0 sm:left-auto sm:right-0 mt-2 w-52 rounded-lg bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5 shadow-lg focus:outline-none"
            >
              <div className="px-4 pt-3 pb-2 text-xs font-medium text-gray-500 dark:text-gray-300 border-b border-gray-100 dark:border-gray-700">
                Ниво за всички раздели
              </div>
              <div className="py-1">
                {LEVELS.map(option => (
                  <Menu.Item key={option}>
                    {({ active }) => (
                      <button
                        type="button"
                        aria-current={option === level ? 'true' : undefined}
                        onClick={() => setLevel(option)}
                        className={classNames(
                          'w-full text-left flex items-center px-4 py-2 text-base font-medium leading-6 focus:outline-none',
                          active
                            ? 'bg-gray-100 text-gray-900 dark:text-gray-100 dark:bg-gray-700'
                            : 'text-gray-700 dark:text-gray-100'
                        )}
                      >
                        {LEVEL_LABELS[option]}
                        {option === level && (
                          <CheckIcon
                            className="ml-auto h-4 w-4 text-indigo-600 dark:text-indigo-300"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    )}
                  </Menu.Item>
                ))}
              </div>
            </Menu.Items>
          </Transition>
        </>
      )}
    </Menu>
  );
}
