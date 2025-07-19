import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FaTachometerAlt,
  FaNewspaper,
  FaCar,
  FaBlog,
  FaBriefcase,
  FaGlobe,
  FaQuestionCircle,
  FaRegLightbulb,
  FaHandsHelping,
  FaInfoCircle,
  FaUserTie,
  FaBullhorn,
  FaBoxOpen,
  FaShieldAlt,
  FaLock,
  FaChevronDown,
  FaChevronUp,
  FaUsersCog,
  FaClipboardList,
  FaCog,
} from 'react-icons/fa';

const Sidebar = () => {
  const location = useLocation();
  const [openDropdowns, setOpenDropdowns] = useState({});

  const toggleDropdown = (label) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  const menuItems = [
    { label: 'Dashboard', icon: <FaTachometerAlt />, to: '/' },
    { label: 'Article', icon: <FaNewspaper />, to: '/article' },
    { label: 'Auto Dealership', icon: <FaCar />, to: '/auto-dealership' },
    {
      label: 'Blog',
      icon: <FaBlog />,
      subItems: [
        { label: 'Blog Category', to: '/blog-category' },
        { label: 'Blog Page', to: '/blog-page' },
        { label: 'Blog', to: '/blogs' },
      ],
    },
    { label: 'Career', icon: <FaBriefcase />, subItems: [
      { label: 'Career', to: '/careers' },
      { label: 'Career Opening', to: '/career-opening' },
      { label: 'Career Opening Category', to: '/career-category' },
    ], },
    { label: 'Country, State, City', icon: <FaGlobe />, to: '/locations' },
    { label: 'FAQs', icon: <FaQuestionCircle />, to: '/faqs' },
    { label: 'Free Shop News', icon: <FaRegLightbulb />, subItems: [
      { label: 'Free Shop News', to: '/shop-news' },
      { label: 'Free Shop News Category', to: '/shop-news-category' },
    ], },
    { label: 'Help Center', icon: <FaHandsHelping />, subItems: [
      { label: 'Category', to: '/help-category' },
      { label: 'Help Center Knowledge Base', to: '/help-kb' },
    ], },
    { label: 'How it Works', icon: <FaInfoCircle />, subItems: [
      { label: 'Add How it Works', to: '/add-hw' },
      { label: 'Add Button Data in HW', to: '/add-btn-hw' },
    ], },
    { label: 'Jobs', icon: <FaUserTie />, subItems: [
      { label: 'Srvice Category', to: '/service-category' },
      { label: 'Jobs', to: '/jobs' },
    ], },
    { label: 'Press', icon: <FaBullhorn />, subItems: [
      { label: 'Press News Category', to: '/press-category' },
      { label: 'Press Topic', to: '/press-topic' },
      { label: 'Press News', to: '/press-news' },
      { label: 'Press Offer Up News', to: '/press-offer' },
      { label: 'Press', to: '/press' },
    ], },
    { label: 'Product', icon: <FaBoxOpen />, subItems: [
      { label: 'Category', to: '/product-category' },
      { label: 'Sub-Category', to: '/product-subcategory' },
      { label: 'Conditions', to: '/product-conditions' },
      { label: 'Product', to: '/products' },
      { label: 'Brand', to: '/product-brand' },
      { label: 'Model', to: '/product-model' },
    ], },
    { label: 'Privacy & Terms', icon: <FaLock />, to: '/privacy-terms' },
    { label: 'Trust & Safety', icon: <FaShieldAlt />, subItems: [
      { label: 'Add', to: '/add-ts' },
      { label: 'Add Buttons Data', to: '/add-btn-ts' },
      { label: 'List', to: '/ts-list' },
    ], },
    { label: 'User Management', icon: <FaUsersCog />, to: '/users-settings' },
    { label: 'Order', icon: <FaClipboardList />, to: '/order' },
    { label: 'Settings', icon: <FaCog />, to: '/settings' },
  ];

  return (
    <div className="bg-white border-end d-flex flex-column" style={{ width: 240, height: '100vh' }}>
      <div className="p-3 border-bottom">
        <h5>Admin Panel</h5>
      </div>
      <div className="flex-grow-1 overflow-auto">
        <ul className="nav flex-column p-2">
          {menuItems.map((item, idx) => (
            <li key={idx} className="nav-item mb-2">
              {item.subItems ? (
                <div>
                  <div
                    className="d-flex align-items-center justify-content-between px-3 py-2 fw-bold text-secondary"
                    style={{ cursor: 'pointer' }}
                    onClick={() => toggleDropdown(item.label)}
                  >
                    <span>
                      {item.icon} <span className="ms-2">{item.label}</span>
                    </span>
                    {openDropdowns[item.label] ? <FaChevronUp /> : <FaChevronDown />}
                  </div>
                  {openDropdowns[item.label] && (
                    <ul className="nav flex-column ms-4">
                      {item.subItems.map((sub, subIdx) => (
                        <li key={subIdx} className="nav-item">
                          <Link
                            to={sub.to}
                            className={`nav-link py-1 ${location.pathname === sub.to ? 'text-primary fw-bold' : 'text-dark'}`}
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <Link
                  to={item.to}
                  className={`nav-link px-3 py-2 d-flex align-items-center ${location.pathname === item.to ? 'text-primary fw-bold' : 'text-dark'}`}
                >
                  {item.icon} <span className="ms-2">{item.label}</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;