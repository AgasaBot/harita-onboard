import { HashRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import type { ReactNode } from 'react'
import { StoreProvider, useStore } from './lib/store'
import { Shell } from './components/Shell'
import { Login } from './pages/Login'
import { Setup } from './pages/Setup'
import { FirstPassword } from './pages/FirstPassword'
import { Home } from './pages/Home'
import { ModulePage } from './pages/ModulePage'
import { QuizPage } from './pages/QuizPage'
import { ResultsPage } from './pages/ResultsPage'
import { Development } from './pages/Development'
import { HRDashboard } from './pages/HRDashboard'
import { HRPrograms } from './pages/HRPrograms'

/** The router reuses one element across /module/:id navigations; keying by id
 *  remounts the page so section state always starts at the first section. */
function ModuleRoute() {
  const { id } = useParams()
  return <ModulePage key={id} />
}

function Guard({ children, hr }: { children: ReactNode; hr?: boolean }) {
  const { user } = useStore()
  const loc = useLocation()
  if (!user) return <Navigate to="/login" replace state={{ from: loc }} />
  if (user.temp) return <FirstPassword />
  if (hr && !user.isHR) return <Navigate to="/" replace />
  if (!hr && user.isHR) return <Navigate to="/hr" replace />
  return <>{children}</>
}

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <Shell>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/setup" element={<Setup />} />
            <Route
              path="/"
              element={
                <Guard>
                  <Home />
                </Guard>
              }
            />
            <Route
              path="/module/:id"
              element={
                <Guard>
                  <ModuleRoute />
                </Guard>
              }
            />
            <Route
              path="/quiz/:setId"
              element={
                <Guard>
                  <QuizPage />
                </Guard>
              }
            />
            <Route
              path="/results/:setId"
              element={
                <Guard>
                  <ResultsPage />
                </Guard>
              }
            />
            <Route
              path="/development"
              element={
                <Guard>
                  <Development />
                </Guard>
              }
            />
            <Route
              path="/hr"
              element={
                <Guard hr>
                  <HRDashboard />
                </Guard>
              }
            />
            <Route
              path="/hr/programs"
              element={
                <Guard hr>
                  <HRPrograms />
                </Guard>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Shell>
      </HashRouter>
    </StoreProvider>
  )
}
