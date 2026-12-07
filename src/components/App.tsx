import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import MainPage from './pages/main/mainPage'
import ProjectPage from './pages/project/projectPage';
import CollapsibleContainer from './features/CollapsibleContainer/CollapsibleContainer';
import { FilesProvider } from '../contexts/FilesContext';
import SideBar from './features/sideBar/sideBar';
import SkillsSection from './pages/skillsSection/skillsSection';



function App() {

  return (
    <FilesProvider>
      <main className='d-flex flex-nowrap'>
          <div className='w-100 cust-scrollbar-lg d-flex flex-column'>
            <Routes>
              <Route index element={<Navigate to='/home' replace />} />
              <Route path='/home' element={<MainPage />} />
              <Route path='/resume' element={<SkillsSection />} />
              <Route path='/project/:id' element={<ProjectPage />} />
            </Routes>
          </div>
      </main>
    </FilesProvider>
  )
}

export default App
