import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import App from './App';

test('adjusts numeric counters independently and clears the entry field', () => {
  const { getByPlaceholderText, getByText, getAllByText } = render(<App />);
  expect(getByText('Click on button')).toBeInTheDocument();
  const input = getByPlaceholderText('write numbers here');
  for (const value of ['10', '-2']) {
    fireEvent.change(input, { target: { value } });
    fireEvent.click(getByText('add'));
    expect(input.value).toBe('');
  }
  expect(getByText('10', { selector: 'div' })).toBeInTheDocument();
  expect(getByText('-2', { selector: 'div' })).toBeInTheDocument();
  fireEvent.click(getAllByText('+3')[0]);
  expect(getByText('13')).toBeInTheDocument();
  fireEvent.click(getAllByText('-1')[1]);
  expect(getByText('13')).toBeInTheDocument();
  expect(getByText('-3', { selector: 'div' })).toBeInTheDocument();
});
