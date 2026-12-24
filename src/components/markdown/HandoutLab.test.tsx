/** @jest-environment jsdom */
import * as React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import HandoutLab from './HandoutLab';

test('an equal slope produces a plateau in the mean speed', () => {
  render(<HandoutLab kind="distance" />);
  const slider = screen.getByRole('slider', { name: 'Време' });
  for (const [value, result] of [
    ['5', '1,60'],
    ['6', '2,00'],
    ['7.5', '2,00'],
    ['8', '2,00'],
    ['10', '1,60'],
  ]) {
    fireEvent.change(slider, { target: { value } });
    expect(screen.getByRole('status')).toHaveTextContent(result + ' m/s');
  }
});

test('the force times the lever arm determines the sense of rotation', () => {
  render(<HandoutLab kind="lever" />);
  const slider = screen.getByRole('slider');
  expect(screen.getByRole('status')).toHaveTextContent('Левият край');
  fireEvent.change(slider, { target: { value: '45' } });
  expect(screen.getByRole('status')).toHaveTextContent('Равновесие.');
  fireEvent.change(slider, { target: { value: '60' } });
  expect(screen.getByRole('status')).toHaveTextContent('Десният край');
});

test('a ray leaving water disappears above the critical angle', () => {
  const { container } = render(<HandoutLab kind="refraction" />);
  const slider = screen.getByRole('slider');
  fireEvent.change(slider, { target: { value: '48.5' } });
  expect(screen.getByRole('status')).toHaveTextContent('Ъгъл на пречупване');
  fireEvent.change(slider, { target: { value: '48.6' } });
  expect(screen.getByRole('status')).toHaveTextContent(
    'Пълно вътрешно отражение'
  );
  expect(container.innerHTML).not.toContain('NaN');
});
