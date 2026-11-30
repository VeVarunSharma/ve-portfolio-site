import { fireEvent, render, screen } from '@testing-library/react';
import { ResumeCard } from '../resume-card';

describe('ResumeCard', () => {
    it('renders a single-role card and toggles its description on click', () => {
        render(
            <ResumeCard
                logoUrl="/logos/adauris_logo_black.jpeg"
                altText="Adauris"
                title="Adauris"
                subtitle="Chief Technology Officer & Co-Founder"
                href="https://adauris.ai"
                badges={['Acquired']}
                period="Oct 2020 - Sept 2024"
                description="Built a multi-cloud AI SaaS platform."
            />
        );

        expect(screen.getByText('Adauris')).toBeTruthy();
        expect(screen.getByText('Chief Technology Officer & Co-Founder')).toBeTruthy();
        expect(screen.getByText('Acquired')).toBeTruthy();
        expect(screen.getByText('Oct 2020 - Sept 2024')).toBeTruthy();

        const description = screen.getByText('Built a multi-cloud AI SaaS platform.');
        expect(description.parentElement?.getAttribute('aria-hidden')).toBe('true');

        fireEvent.click(screen.getByRole('link'));
        expect(description.parentElement?.getAttribute('aria-hidden')).toBe('false');

        fireEvent.click(screen.getByRole('link'));
        expect(description.parentElement?.getAttribute('aria-hidden')).toBe('true');
    });

    it('renders a grouped multi-role timeline and toggles each role independently', () => {
        render(
            <ResumeCard
                logoUrl="/logos/microsoft_logo_small.jpg"
                altText="Microsoft"
                title="Microsoft"
                href="https://azure.microsoft.com/en-us/solutions/devops"
                badges={['Cloud & AI', 'Embedded in GitHub']}
                period="November 2025 - Present"
                roles={[
                    {
                        title: 'Senior Solution Engineer - Software',
                        badges: ['Promoted'],
                        period: 'December 2026 - Present',
                        description: 'Led AI Security and Microsoft Foundry workloads.'
                    },
                    {
                        title: 'Solution Engineer - Software',
                        period: 'November 2025 - November 2026',
                        description: 'Drove national GitHub Copilot adoption.'
                    }
                ]}
            />
        );

        expect(screen.getByRole('link', { name: 'Microsoft' }).getAttribute('href')).toBe(
            'https://azure.microsoft.com/en-us/solutions/devops'
        );
        expect(screen.getByText('Cloud & AI')).toBeTruthy();
        expect(screen.getByText('Embedded in GitHub')).toBeTruthy();
        expect(screen.getByText('November 2025 - Present')).toBeTruthy();
        expect(screen.getByText('Promoted')).toBeTruthy();

        const seniorButton = screen.getByRole('button', { name: /Senior Solution Engineer - Software/i });
        const seButton = screen.getByRole('button', { name: /^Solution Engineer - Software/i });
        const seniorDesc = screen.getByText('Led AI Security and Microsoft Foundry workloads.');
        const seDesc = screen.getByText('Drove national GitHub Copilot adoption.');

        expect(seniorButton.getAttribute('aria-expanded')).toBe('false');
        expect(seButton.getAttribute('aria-expanded')).toBe('false');
        expect(seniorDesc.parentElement?.getAttribute('aria-hidden')).toBe('true');
        expect(seDesc.parentElement?.getAttribute('aria-hidden')).toBe('true');

        fireEvent.click(seniorButton);
        expect(seniorButton.getAttribute('aria-expanded')).toBe('true');
        expect(seButton.getAttribute('aria-expanded')).toBe('false');
        expect(seniorDesc.parentElement?.getAttribute('aria-hidden')).toBe('false');
        expect(seDesc.parentElement?.getAttribute('aria-hidden')).toBe('true');

        fireEvent.click(seButton);
        expect(seniorButton.getAttribute('aria-expanded')).toBe('true');
        expect(seButton.getAttribute('aria-expanded')).toBe('true');
        expect(seDesc.parentElement?.getAttribute('aria-hidden')).toBe('false');
    });

    it('renders non-expandable timeline roles without a button when description is omitted', () => {
        render(
            <ResumeCard
                logoUrl="/logos/microsoft_logo_small.jpg"
                altText="Microsoft"
                title="Microsoft"
                period="November 2025 - Present"
                roles={[
                    {
                        title: 'Senior Solution Engineer - Software',
                        period: 'December 2026 - Present'
                    }
                ]}
            />
        );

        expect(screen.getByText('Senior Solution Engineer - Software')).toBeTruthy();
        expect(screen.queryByRole('button')).toBeNull();
    });
});
