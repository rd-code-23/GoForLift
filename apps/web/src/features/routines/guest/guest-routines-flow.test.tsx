/** Verifies guest routine actions through the app routes and browser storage. */
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  createMemoryHistory,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, vi } from 'vitest';

import {
  clearGuestSession,
  startGuestSession,
} from '@/features/auth/guest-session';
import { routeTree } from '@/routeTree.gen';
import { useGuestExercisesStore } from '@/features/exercises/guest-exercises.store';
import { createGuestRoutinesStore } from './guest-routines.store';

afterEach(() => {
  cleanup();
  clearGuestSession();
  createGuestRoutinesStore().persist.clearStorage();
  useGuestExercisesStore.setState({ exercises: [] });
  useGuestExercisesStore.persist.clearStorage();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

async function renderGuestApp() {
  const queryClient = new QueryClient();
  const router = createRouter({
    history: createMemoryHistory({ initialEntries: ['/routines'] }),
    routeTree,
  });

  await router.load();

  return render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
}

it('manages guest routines and custom exercises with only catalog reads', async () => {
  startGuestSession();
  const fetchMock = vi.fn((url: string) => {
    if (url !== '/api/exercises')
      throw new Error(`Unexpected request to ${url}`);
    return Promise.resolve(
      Response.json({
        exercises: [
          {
            id: '16d34dc0-8e4c-4bd0-9e3b-7b839b44e486',
            name: 'Bench Press',
            description: null,
            isCustom: false,
          },
        ],
      }),
    );
  });
  vi.stubGlobal('fetch', fetchMock);

  const user = userEvent.setup();
  const firstVisit = await renderGuestApp();
  await user.click(await screen.findByRole('link', { name: 'Add Routine' }));
  await user.type(await screen.findByLabelText('Routine Name'), 'Push Day');
  await user.click(screen.getByRole('button', { name: 'Add Exercise' }));
  expect(
    await screen.findByRole('link', { name: /Bench Press/ }),
  ).toBeVisible();
  await user.click(
    screen.getByRole('button', { name: 'Create Custom Exercise' }),
  );
  await user.type(screen.getByLabelText('Exercise Name'), 'Custom Press');
  await user.type(screen.getByLabelText(/Description/), 'Use a narrow grip.');
  await user.click(screen.getByRole('button', { name: 'Create' }));
  await user.click(await screen.findByRole('link', { name: /Custom Press/ }));
  await user.click(await screen.findByRole('button', { name: 'Edit name' }));
  const exerciseName = screen.getByLabelText('Exercise Name');
  await user.clear(exerciseName);
  await user.type(exerciseName, 'Narrow Press');
  await user.click(screen.getByRole('button', { name: 'Save' }));
  expect(
    await screen.findByRole('heading', { name: 'Narrow Press' }),
  ).toBeVisible();
  await user.click(await screen.findByRole('button', { name: 'Done' }));
  await user.click(await screen.findByRole('button', { name: 'Save' }));
  expect(await screen.findByRole('link', { name: /Push Day/ })).toBeVisible();
  expect(createGuestRoutinesStore().getState().routines[0]?.input.name).toBe(
    'Push Day',
  );
  await user.click(screen.getByRole('link', { name: 'Start Workout' }));
  expect(
    await screen.findByRole('heading', { name: 'Push Day', level: 1 }),
  ).toBeVisible();
  expect(
    screen.queryByRole('link', { name: /Push Day/ }),
  ).not.toBeInTheDocument();
  expect(
    await screen.findByRole('heading', { name: 'Narrow Press' }),
  ).toBeVisible();
  expect(screen.getByText('Set 1 of 3')).toBeVisible();
  expect(screen.getByRole('timer')).toHaveTextContent('00:00');
  expect(screen.getByRole('button', { name: 'Pause Workout' })).toBeDisabled();
  await user.click(screen.getByRole('button', { name: 'Start' }));
  expect(screen.getByRole('button', { name: 'Pause Workout' })).toBeEnabled();
  expect(
    await screen.findByText(
      '00:01',
      { selector: '[role="timer"]' },
      { timeout: 3000 },
    ),
  ).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Pause Workout' }));
  expect(screen.getByRole('button', { name: 'Complete Set' })).toBeDisabled();
  await user.click(screen.getByRole('button', { name: 'Resume Workout' }));
  await user.click(screen.getByRole('button', { name: 'Complete Set' }));
  const restTimer = screen.getByRole('timer', { name: 'Rest countdown' });
  await user.click(screen.getByRole('button', { name: 'Undo Last Set' }));
  expect(restTimer).not.toBeInTheDocument();
  expect(screen.getByText('Set 1 of 3')).toBeVisible();
  expect(screen.getByText('0 / 3')).toBeVisible();
  expect(screen.getByRole('button', { name: 'Undo Last Set' })).toBeDisabled();
  await user.click(screen.getByRole('button', { name: 'Complete Set' }));
  expect(
    screen.getByRole('timer', { name: 'Rest countdown' }),
  ).toHaveTextContent('01:00');
  expect(screen.getByText('Set 2 of 3')).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Cancel Workout' }));
  expect(screen.getByText(/nothing will be saved to History/i)).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Keep Working Out' }));
  expect(screen.getByRole('timer', { name: 'Rest countdown' })).toBeVisible();
  expect(screen.getByRole('button', { name: 'Skip Rest' })).toBeEnabled();
  await user.click(screen.getByRole('button', { name: 'Pause Workout' }));
  expect(screen.getByRole('button', { name: 'Skip Rest' })).toBeDisabled();
  await user.click(screen.getByRole('button', { name: 'Resume Workout' }));
  expect(
    screen.queryByRole('heading', { name: 'Upcoming', hidden: true }),
  ).not.toBeInTheDocument();
  const restStartedAt = Date.now();
  const clock = vi.spyOn(Date, 'now');
  clock.mockReturnValue(restStartedAt + 61_000);
  expect(await screen.findByText('1 / 3')).toBeVisible();
  clock.mockRestore();
  expect(
    screen.queryByRole('timer', { name: 'Rest countdown' }),
  ).not.toBeInTheDocument();
  expect(screen.getByText('Set 2 of 3')).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Complete Set' }));
  await user.click(screen.getByRole('button', { name: 'Skip Rest' }));
  expect(screen.getByText('Set 3 of 3')).toBeVisible();
  expect(screen.getByText('2 / 3')).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Complete Set' }));
  expect(
    screen.getByRole('heading', { name: 'Workout Complete' }),
  ).toBeVisible();
  expect(screen.getByText('3 / 3')).toBeVisible();
  firstVisit.unmount();

  expect(localStorage.getItem('goforlift-guest-exercises')).toContain(
    'Narrow Press',
  );
  const cancelVisit = await renderGuestApp();
  await user.click(await screen.findByRole('link', { name: 'Start Workout' }));
  await user.click(await screen.findByRole('button', { name: 'Start' }));
  await user.click(screen.getByRole('button', { name: 'Cancel Workout' }));
  await user.click(screen.getByRole('button', { name: 'Discard Workout' }));
  expect(
    await screen.findByRole('heading', { name: 'Welcome, Guest' }),
  ).toBeVisible();
  cancelVisit.unmount();

  const secondVisit = await renderGuestApp();
  await user.click(await screen.findByRole('link', { name: /Push Day/ }));
  const name = await screen.findByLabelText('Routine Name');
  expect(name).toHaveValue('Push Day');
  expect(screen.getByText('Narrow Press')).toBeVisible();
  await user.clear(name);
  await user.type(name, 'Upper Body');
  await user.click(screen.getByRole('button', { name: 'Save' }));
  await user.click(await screen.findByRole('link', { name: /Upper Body/ }));
  await user.click(await screen.findByRole('button', { name: 'Add Exercise' }));
  await user.click(await screen.findByRole('link', { name: /Narrow Press/ }));
  await user.click(
    await screen.findByRole('button', { name: 'Delete exercise' }),
  );
  await user.click(screen.getByRole('button', { name: 'Delete' }));
  expect(
    await screen.findByText(/Remove this exercise from your saved routines/),
  ).toBeVisible();
  secondVisit.unmount();
  await renderGuestApp();
  await user.click(await screen.findByRole('link', { name: /Upper Body/ }));
  await user.click(
    await screen.findByRole('button', { name: 'Delete Routine' }),
  );
  await user.click(screen.getByRole('button', { name: 'Delete' }));
  expect(
    await screen.findByRole('link', { name: 'Add Routine' }),
  ).toBeVisible();
  expect(createGuestRoutinesStore().getState().routines).toEqual([]);
  await user.click(screen.getByRole('link', { name: 'Add Routine' }));
  await user.click(await screen.findByRole('button', { name: 'Add Exercise' }));
  await user.click(await screen.findByRole('link', { name: /Narrow Press/ }));
  await user.click(
    await screen.findByRole('button', { name: 'Delete exercise' }),
  );
  await user.click(screen.getByRole('button', { name: 'Delete' }));
  await screen.findByLabelText('Routine Name');
  expect(useGuestExercisesStore.getState().exercises).toEqual([]);
  expect(localStorage.getItem('goforlift-guest-exercises')).not.toContain(
    'Narrow Press',
  );
  expect(fetchMock).toHaveBeenCalledWith(
    '/api/exercises',
    expect.objectContaining({
      credentials: 'omit',
    }),
  );
  expect(fetchMock.mock.calls.every(([url]) => url === '/api/exercises')).toBe(
    true,
  );
}, 15000);
