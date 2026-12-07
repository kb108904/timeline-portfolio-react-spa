import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import SkillsSection from './skillsSection';



describe('<ResumePage />', () => {

    test('it should mount', () => {

        render(<SkillsSection />, { wrapper: MemoryRouter });

        const resumePage = screen.getByTestId('skillsSection');

        expect(resumePage).toBeTruthy();
    });
});
