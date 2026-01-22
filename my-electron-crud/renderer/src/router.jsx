import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import ListPage from './pages/ListPage';
import FormPage from './pages/FormPage';
import DepartmentPage from './pages/DepartmentPage';
import DeptFormPage from './pages/DeptFormPage';

const AppRouter = () => {
    return (
        <Router>
            <div className="main-layout font-sans">
                <Sidebar />
                <div className="content-area">
                    <Routes>
                        <Route path="/" element={<ListPage />} />
                        <Route path="/add" element={<FormPage />} />
                        <Route path="/edit/:id" element={<FormPage />} />
                        <Route path="/departments" element={<DepartmentPage />} />
                        <Route path="/departments/add" element={<DeptFormPage />} />
                        <Route path="/departments/edit/:id" element={<DeptFormPage />} />
                    </Routes>
                </div>
            </div>
        </Router>
    );
};

export default AppRouter;
