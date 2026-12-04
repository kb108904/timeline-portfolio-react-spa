import './_navigationBar.css'
import stringToPseudoUUID from '../../../utils/v3UUIDEncode';
import { TimelineItem } from '../../../models/timelineItems';

interface NavigationBarProps {
    sectionLinks?: {
        id: string,
        title: string
    }[]
    projectsDropList?: {
        items: TimelineItem[],
        isLoading: boolean,
        error: Error | null
    }
}

export default function NavigationBar({ sectionLinks, projectsDropList }: NavigationBarProps): JSX.Element {
    return (
        <nav data-testid="navigationBar" id="navbar-example2" className="navbar navbar-light bg-light">
            <a className="navbar-brand" href="#">Navbar</a>
            <ul className="nav nav-pills">
                {sectionLinks?.map((sectionLink) => (
                    <li className="nav-item" key={stringToPseudoUUID(sectionLink.id)}>
                        <a className="nav-link" href={`#${sectionLink.id}`}>{sectionLink.title}</a>
                    </li>
                ))}
                <li className="nav-item dropdown">
                    <a className="nav-link dropdown-toggle" data-bs-toggle="dropdown" href="#" role="button" aria-haspopup="true" aria-expanded="false">Dropdown</a>
                    <div className="dropdown-menu">
                        {projectsDropList?.items.map((project) => (
                            <a className="dropdown-item" key={stringToPseudoUUID(project.pageName)} href={`#${stringToPseudoUUID(project.pageName)}`}>{project.pageName}</a>
                        ))}
                    </div>
                </li>
            </ul>
        </nav>
    );
}