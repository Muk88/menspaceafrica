import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import { ContentProvider } from './lib/content'
import { Layout } from './components/Layout'
import Home from './pages/Home'
import StoryPage from './pages/Story'

// the admin area is only downloaded when someone visits /admin
const Admin = lazy(() => import('./admin/Admin'))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ContentProvider>
        <Routes>
          <Route path="/admin" element={<Suspense fallback={null}><Admin /></Suspense>} />
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="stories/:id" element={<StoryPage />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </ContentProvider>
    </BrowserRouter>
  </StrictMode>,
)
