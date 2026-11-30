import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import BlogPost from './pages/BlogPost'
import Resume from './pages/Resume'
import CoverLetter from './pages/CoverLetter'
import Portfolio from './pages/Portfolio'

function App() {
  return (
    <Routes>
      <Route path="/" element={
        <Layout>
          <Home />
        </Layout>
      } />
      <Route path="/post/:slug" element={
        <Layout>
          <BlogPost />
        </Layout>
      } />
      <Route path="/resume" element={
        <Layout>
          <Resume />
        </Layout>
      } />
      <Route path="/cover-letter" element={
        <Layout>
          <CoverLetter />
        </Layout>
      } />
      <Route path="/portfolio" element={
        <Layout>
          <Portfolio />
        </Layout>
      } />
    </Routes>
  )
}

export default App

