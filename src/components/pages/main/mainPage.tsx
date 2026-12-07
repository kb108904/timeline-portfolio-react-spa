import { useFiles } from '../../../contexts/FilesContext';
import NavigationBar from '../../features/navigationBar/navigationBar';
import ResumeSection from '../../features/resumeSection/resumeSection';
import ProjectsScroll from '../projetcsScroll/projectsScroll';
import SkillsSection from '../skillsSection/skillsSection';
import './_mainPage.css'

export default function MainPage(): JSX.Element {
    const { items, isLoading, error } = useFiles();

    return (

        <div className='mainPage container mt-4' data-testid='mainPage'>

            <header className="mainHeader">
                <p className="mainHeader__eyebrow">Software Engineer — Projects &amp; Experience</p>
                <h1 className="mainHeader__title">Kevin Brown 2nd</h1>
                <p className="mainHeader__intro">
                    This site is a running log of the projects I've built and tinkered with, plus an overview
                    of my professional experience. Browse the skills below, scroll through the project log
                    at the bottom, or check my work history in between.
                </p>
                <p className="mainHeader__stack">React · Netlify · GitHub Actions</p>
            </header>

            <SkillsSection/>
            
            <ResumeSection
                logoUrl="https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Logo_of_JPMorganChase_2024.svg/330px-Logo_of_JPMorganChase_2024.svg.png"
                companyName="JPMorgan Chase & Co."
                position="Software Engineer III"
                dates="February 2018 - Present"
                description="Responsible for developing features and tests as a scalable enterprise solutions in a fast-paced financial environment. Contributed to the creation of web applications and RESTful services using Java, Spring Boot, and Angular, enhancing the user experience for Chase customers. Collaborated across teams to implement CI/CD practices and utilized tools like Jenkins and Github for seamless deployment."
                justification="right"
            />
            <ResumeSection
                logoUrl="https://g2o.com/wp-content/uploads/2023/07/g2o-open-graph.png"
                companyName="G2O, Columbus OH"
                position="Software Developer"
                dates="January 2013 – November 2023"
                description="At G2O, I worked as a Software Developer across several major projects in healthcare, finance, and other business sectors. I led the development of REST APIs using Node.js and Express for the Cincinnati Children's Hospital Medical Center, implementing the HAPI FHIR standard for healthcare data sharing with authentication through Azure Active Directory. I also supported front-end development and implementation for the Chemical Abstracts Service, in addition to streamlining the onboarding process for new developers. Additionally, I contributed to various other projects, leveraging my adaptability, project management, and interpersonal skills to succeed. Throughout my time at G2O, I gained extensive experience in full-stack development, API integration, and team collaboration, helping clients build scalable and efficient systems."
                justification="left"
            />
            <ResumeSection
                logoUrl="https://cdn.prod.website-files.com/592475953be4b41fc86d3961/59248a575a5e053f301da9be_Logo%20and%20Name_Red_Small.png"
                companyName="Knockout Concepts"
                position="Freelance Android Developer"
                dates="November 2015 – January 2017"
                description="Building on my experience as a junior contracting developer, I took the initiative to secure my own client for part-time contracted work. I managed the full lifecycle of the project, from initial planning and requirements gathering to final delivery, ensuring that all milestones were met within the set timeframe. By effectively balancing client expectations and project goals, I successfully executed the project, demonstrating my strong organizational and communication skills."
                justification="right"
            />
            <ResumeSection
                logoUrl="https://lsicorp.com/adl/wp-content/uploads/sites/6/2024/07/logo_adl.svg"
                companyName="LSI ADL Technology"
                position="Test Technician"
                dates="2010 – 2013"
                description="With LSI ADL Technology, I served as a Test Technician where I followed detailed instructions for setting up electronics test fixtures, investigated circuit board failures by inspecting surface mount electronics under a microscope and or x-ray, and conducted environmental and burn-in tests to determine product failure rates. With them I also certified in hand-soldering circuit boards and regularly used a soldering iron, hot air tools, solder pots, and reflow oven. My time at ADL allowed me to develop strong technical troubleshooting skills and gain hands-on experience with electronics in a critical testing environment."
                justification="left"
            />
            <ProjectsScroll />
        </div>
    );
}