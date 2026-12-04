import '@testing-library/jest-dom';
import SideBar from './sideBar';
import { render, screen } from '../../../test/testUtils';


describe('<SideBar />', () => {
    
    test('it should mount', () => {

        render(<SideBar />);

        const sideBar = screen.getByTestId('sideBar');

        expect(sideBar).toBeInTheDocument();
    });

});