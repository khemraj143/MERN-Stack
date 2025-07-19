import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AdminLayout from './components/Layout/AdminLayout';
import CreateBlogPage from './components/BlogCategory/CreateBlogPage';
import BlogPage from './components/BlogCategory/BlogPage';
import BlogCategoryPage from './components/BlogCategory/BlogCategoryPage';
import Blogs from './components/BlogCategory/Blogs';
import ArticlePage from './components/Articles';
import AutoDealershipPage from './components/AutoDealershipPage';
import CareerPage from './components/Careers/Careers';
import CareerOpeningPage from './components/Careers/CareerOpening';
import CareerOpeningCategoryPage from './components/Careers/CareerCategory';
import LocationPage from './components/LocationPage';
import ComingSoonPage from './components/ComingSoonPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route path="/" element={<h2 className="p-3">Dashboard Overview</h2>} />
          <Route path="/article" element={<ArticlePage />} />
          <Route path="/auto-dealership" element={<AutoDealershipPage />} />
          <Route path="/blog-category" element={<BlogCategoryPage />} />
          <Route path="/blog-page" element={<BlogPage />} />
          <Route path="/create-blog-page" element={<CreateBlogPage />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/careers" element={<CareerPage />} />
          <Route path="/career-opening" element={<CareerOpeningPage />} />
          <Route path="/career-category" element={<CareerOpeningCategoryPage />} />
          <Route path="/locations" element={<LocationPage />} />
          <Route path="/faqs"  element={<ComingSoonPage />} />
          <Route path="/shop-news"  element={<ComingSoonPage />} />
          <Route path="/shop-news-category"  element={<ComingSoonPage />} />
          <Route path="/help-category"  element={<ComingSoonPage />} />
          <Route path="/help-kb"  element={<ComingSoonPage />} />
          <Route path="/add-hw"  element={<ComingSoonPage />} />
          <Route path="/add-btn-hw"  element={<ComingSoonPage />} />
          <Route path="/service-category"  element={<ComingSoonPage />} />
          <Route path="/jobs"  element={<ComingSoonPage />} />
          <Route path="/press-category"  element={<ComingSoonPage />} />
          <Route path="/press-topic"  element={<ComingSoonPage />} />
          <Route path="/press-news"  element={<ComingSoonPage />} />
          <Route path="/press-offer"  element={<ComingSoonPage />} />
          <Route path="/press"  element={<ComingSoonPage />} />
          <Route path="/product-category"  element={<ComingSoonPage />} />
          <Route path="/product-subcategory"  element={<ComingSoonPage />} />
          <Route path="/product-conditions"  element={<ComingSoonPage />} />
          <Route path="/product"  element={<ComingSoonPage />} />
          <Route path="/product-brand"  element={<ComingSoonPage />} />
          <Route path="/product-model"  element={<ComingSoonPage />} />
          <Route path="/add-ts"  element={<ComingSoonPage />} />
          <Route path="/add-btn-ts"  element={<ComingSoonPage />} />
          <Route path="/ts-list"  element={<ComingSoonPage />} />
          <Route path="/users-settings"  element={<ComingSoonPage />} />
          <Route path="/order"  element={<ComingSoonPage />} />
          <Route path="/settings"  element={<ComingSoonPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;