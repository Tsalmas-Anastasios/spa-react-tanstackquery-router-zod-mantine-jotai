import './styles.css';

import { MantineProvider } from '@mantine/core';
import { ModalsProvider } from '@mantine/modals';
import { QueryClientProvider } from '@tanstack/react-query';
import { createRouter, RouterProvider } from '@tanstack/react-router';
import { setupRouterSsrQueryIntegration } from '@tanstack/react-router-ssr-query';
import { Provider as JotaiProvider } from 'jotai';
import { createRoot } from 'react-dom/client';

import { GenericErrorComponent } from '~/components/generic-error-component.component';
import { queryClient } from '~/queries/client.queries';

import { routeTree } from './routeTree.gen';

const router = createRouter({
    routeTree,
    context: {
        queryClient,
    },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: GenericErrorComponent,
});

setupRouterSsrQueryIntegration({
    router,
    queryClient,
});

declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router;
    }
}

const rootElement = document.querySelector('#app')!;

if (!rootElement.innerHTML) {
    const root = createRoot(rootElement);
    root.render(
        <MantineProvider>
            <ModalsProvider>
                <QueryClientProvider client={queryClient}>
                    <JotaiProvider>
                        <RouterProvider router={router} />
                    </JotaiProvider>
                </QueryClientProvider>
            </ModalsProvider>
        </MantineProvider>
    );
}
