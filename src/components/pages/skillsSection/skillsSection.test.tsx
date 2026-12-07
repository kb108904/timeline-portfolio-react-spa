import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react';
import skillsSection from './skillsSection/skillsSection';
import { MemoryRouter } from 'react-router-dom';



describe('<ResumePage />', () => {

    test('it should mount', () => {

        render(<skillsSection />, { wrapper: MemoryRouter });

        const resumePage = screen.getByTestId('resumePage');

        expect(resumePage).toBeTruthy();
    });
});
