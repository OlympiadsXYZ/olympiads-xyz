/** @jest-environment jsdom */
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { Idea } from './Example';

test('an inline idea links to the first page of the original box', () => {
  render(
    <Idea title="Огледален заряд" zhou="E2.1">
      Образът има противоположен знак.
    </Idea>
  );
  const box = screen.getByRole('complementary', { name: 'Огледален заряд' });
  expect(box).toHaveAttribute('id', 'idea-e2-1');
  expect(box).toHaveTextContent('Образът има противоположен знак.');
  expect(
    screen.getByRole('link', { name: /E2 · Идея 1 · стр. 1/ })
  ).toHaveAttribute('href', 'https://knzhou.github.io/handouts/E2.pdf#page=1');
});

test.each([undefined, 'E2.0', 'E2.99', 'Final.1', 'E2.1.1', 'fake.1'])(
  'a box without a valid reference (%s) carries no attribution',
  zhou => {
    render(
      <Idea title="Проверка" zhou={zhou}>
        Текст
      </Idea>
    );
    expect(screen.queryByRole('link')).toBeNull();
    expect(screen.getByRole('complementary')).not.toHaveAttribute('id');
  }
);
