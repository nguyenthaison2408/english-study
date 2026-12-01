import { vi } from 'vitest';
import React from 'react';
import { act, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import CourseDetailPage from './CourseDetailPage';
import { useVoc } from '../../hooks/useVoc';
vi.mock('../../hooks/useVoc');
vi.mock('./SideBar', () => ({ default: () => null }));

test('the course page finishes loading after retrieving vocabulary', async () => {
  useVoc.mockReturnValue({voc: [], getAllVoc: vi.fn().mockResolvedValue({success: true, data: [{word: 'apple', level: 'A1'}]})});
  render(<MemoryRouter><CourseDetailPage /></MemoryRouter>);
  expect(await screen.findByText('Từ vựng Cơ bản A1 - Starter')).toBeTruthy();
});

test('an empty vocabulary response does not trigger a repeated fetch on context updates', async () => {
  const getAllVoc = vi.fn().mockResolvedValue({success: true, data: []});
  useVoc.mockReturnValue({voc: [], getAllVoc});
  const {rerender} = render(<MemoryRouter><CourseDetailPage /></MemoryRouter>);
  expect(await screen.findByText('Từ vựng Cơ bản A1 - Starter')).toBeTruthy();
  useVoc.mockReturnValue({voc: [], getAllVoc});
  rerender(<MemoryRouter><CourseDetailPage /></MemoryRouter>);
  await act(async () => {await Promise.resolve();});
  expect(getAllVoc).toHaveBeenCalledTimes(1);
});
