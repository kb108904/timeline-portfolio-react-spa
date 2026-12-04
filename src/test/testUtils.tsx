
import React, { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { FilesProvider } from '../contexts/FilesContext';

interface WrapperProps {
    children: ReactNode;
}

function AllProviders({ children }: WrapperProps) {
    return (
        <MemoryRouter>
            <FilesProvider>
                {children}
            </FilesProvider>
        </MemoryRouter>
    );
}

function customRender(
    ui: React.ReactElement,
    options = {}
) {
    return render(ui, {
        wrapper: AllProviders,
        ...options
    });
}

export * from '@testing-library/react';
export { customRender as render };
