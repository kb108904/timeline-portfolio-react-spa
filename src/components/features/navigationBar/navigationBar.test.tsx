
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import NavigationBar from './navigationBar';


describe('<NavigationBar />', () => {
    test('it should mount', () => {

        render(<NavigationBar />, { wrapper: MemoryRouter });

        const navigationBar = screen.getByTestId('navigationBar');

        expect(navigationBar).toBeInTheDocument();
    });
});