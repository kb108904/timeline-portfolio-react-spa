
import '@testing-library/jest-dom';
import ProjectsScroll from './projectsScroll';
import { render, screen } from '../../../test/testUtils';



describe('<ProjectsScroll />', () => {
    test('it should mount', () => {

        render(<ProjectsScroll />);

        const projectsScroll = screen.getByTestId('projectsScroll');

        expect(projectsScroll).toBeInTheDocument();
    });
});