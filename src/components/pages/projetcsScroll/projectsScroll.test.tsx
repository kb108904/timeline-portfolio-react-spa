
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ProjectsScroll from './projectsScroll';
import { MemoryRouter } from 'react-router-dom';


describe('<ProjectsScroll />', () => {
    test('it should mount', () => {

        render(<ProjectsScroll />, { wrapper: MemoryRouter });

        const projectsScroll = screen.getByTestId('projectsScroll');

        expect(projectsScroll).toBeInTheDocument();
    });
});