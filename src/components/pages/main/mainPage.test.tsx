import '@testing-library/jest-dom';
import MainPage from './mainPage';
import { render, screen } from '../../../test/testUtils';



describe('<MainPage />', () => {
    test('it should mount', () => {

        render(<MainPage />);

        const mainPage = screen.getByTestId('mainPage');

        expect(mainPage).toBeTruthy();
    });
});