import './_skillsSection.css';

interface SocialLink {
    name: string;
    href: string;
    icon: string;
}

interface Skill {
    name: string;
    icon: string;
    meta: string;
    description?: string;
}

const socialLinks: SocialLink[] = [
    {
        name: 'LinkedIn',
        href: 'https://www.linkedin.com/in/kevindbrown0010/',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linkedin/linkedin-original-wordmark.svg',
    },
    {
        name: 'GitHub',
        href: 'https://github.com/kb108904',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original-wordmark.svg',
    },
    {
        name: 'Bitbucket',
        href: 'https://bitbucket.org/kb108904/workspace/repositories/',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bitbucket/bitbucket-original-wordmark.svg',
    },
    {
        name: 'HackerRank',
        href: 'https://www.hackerrank.com/profile/kb108904',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/6/65/HackerRank_logo.png',
    },
];

const skills: Skill[] = [
    {
        name: 'Git',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
        meta: '8 years · 3 professional projects',
        description: 'Managed version control',
    },
    {
        name: 'Java',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
        meta: '10+ years · 5+ professional projects',
        description: 'Microservices, APIs',
    },
    {
        name: 'React',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original-wordmark.svg',
        meta: '1 year · 1 professional project · 1 personal project · 2 training courses',
    },
    {
        name: 'JavaScript',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
        meta: '6+ years · 4+ professional projects',
        description: 'Front-end and general development',
    },
    {
        name: 'TypeScript',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
        meta: '5+ years · 3+ professional projects',
        description: 'Front-end and backend development',
    },
    {
        name: 'HTML',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
        meta: '6+ years · 4+ professional projects',
        description: 'Front-end markup across frameworks',
    },
    {
        name: 'CSS',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
        meta: '6+ years · 4+ professional projects',
        description: 'Front-end styling',
    },
    {
        name: 'Linux',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg',
        meta: '20 years',
        description: 'Regular professional and personal use since 2004',
    },
    {
        name: 'Windows',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/windows8/windows8-original.svg',
        meta: '30 years',
        description: 'Daily use since 1994',
    },
    {
        name: 'Cucumber',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cucumber/cucumber-plain.svg',
        meta: '5+ years · 3 professional projects',
        description: 'BDD testing for Angular/React',
    },
    {
        name: 'Jenkins',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jenkins/jenkins-original.svg',
        meta: '5+ years · 1 professional project',
        description: 'CI/CD pipelines at CAS and Chase',
    },
    {
        name: 'Jira',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jira/jira-original-wordmark.svg',
        meta: '4 years · 4 projects',
        description: 'Agile issue and task tracking',
    },
    {
        name: 'Raspberry Pi',
        icon: 'https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/raspberry-pi/default.svg',
        meta: '8 years · personal projects',
        description: 'Electronics and networking projects',
    },
    {
        name: 'Arduino',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/arduino/arduino-original-wordmark.svg',
        meta: '15 years · personal projects',
        description: 'Electronics and automation projects',
    },
    {
        name: 'Python',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
        meta: '1 year · personal projects',
        description: 'Scripting and automation',
    },
    {
        name: 'C',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg',
        meta: '3 semesters · multiple projects',
        description: 'Academic coursework and projects',
    },
    {
        name: 'C++',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg',
        meta: '3 semesters · multiple projects',
        description: 'Academic coursework and projects',
    },
    {
        name: 'Soldering',
        icon: 'https://img.icons8.com/external-flaticons-lineal-color-flat-icons/64/external-soldering-iron-engineering-flaticons-lineal-color-flat-icons.png',
        meta: '20 years personal · 3 years professional',
        description: 'Precision circuitry repair and testing',
    },
    {
        name: '3D Printing',
        icon: 'https://img.icons8.com/external-flaticons-lineal-color-flat-icons/64/external-3d-printing-geek-culture-flaticons-lineal-color-flat-icons-3.png',
        meta: '10 years',
        description: 'Custom builds, upkeep, and troubleshooting',
    },
    {
        name: 'Computer Repair & Support',
        icon: 'https://img.icons8.com/plasticine/100/computer-support.png',
        meta: '20 years',
        description: 'Hardware, software, and network troubleshooting',
    },
];

export default function SkillsSection(): JSX.Element {
    return (
        <section className="skillsSection" data-testid="skillsSection">
            <header className="skillsHeader">
                <h2 className="skillsHeader__title">Skills &amp; Tools</h2>
                <p className="skillsHeader__meta">{skills.length} entries</p>

                <nav className="skillsHeader__social" aria-label="Social profiles">
                    {socialLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="socialLink"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <img src={link.icon} alt="" className="socialLink__icon" />
                            <span>{link.name}</span>
                        </a>
                    ))}
                </nav>
            </header>

            <ul className="skillList">
                {skills.map((skill) => (
                    <li className="skillItem" key={skill.name}>
                        <div className="skillItem__icon">
                            <img src={skill.icon} alt="" />
                        </div>
                        <div className="skillItem__info">
                            <h3 className="skillItem__name">{skill.name}</h3>
                            <p className="skillItem__meta">{skill.meta}</p>
                            {skill.description && (
                                <p className="skillItem__desc">{skill.description}</p>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}