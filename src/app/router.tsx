import { createBrowserRouter, redirect } from 'react-router-dom';
import { RootLayout } from '@/components/layout/RootLayout';
import { MainLayout } from '@/components/layout/MainLayout';
import { ErrorBoundary } from '@/components/layout/ErrorBoundary';
import { ROUTES } from '@/constants/routes';

export const router = createBrowserRouter([
  {
    path: ROUTES.ROOT,
    element: <RootLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      {
        index: true,
        loader: () => redirect(ROUTES.HOME),
      },
      {
        element: <MainLayout />,
        children: [
          {
            path: 'home',
            lazy: () => import('@/pages/Home').then((m) => ({ Component: m.HomePage })),
          },
          {
            path: 'calendar',
            lazy: () => import('@/pages/Calendar').then((m) => ({ Component: m.CalendarPage })),
          },
        ],
      },
    ],
  },
]);
