import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import NotFound from './components/NotFound';
import ServerError from './components/ServerError';
import ArticlesIndex from './components/ArticlesIndex';
import ArticleView from './components/ArticleView';
import ArchitectureView from './components/ArchitectureView';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/articles" element={<ArticlesIndex />} />
        <Route path="/articles/:slug" element={<ArticleView />} />
        <Route path="/architecture/:slug" element={<ArchitectureView />} />
        <Route path="/500" element={<ServerError />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;