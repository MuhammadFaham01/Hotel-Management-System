// components/AdminLayout.jsx

import React from 'react';
import Header from './header.jsx'; // Jismein class nahi hogi
import Footer from './footer.jsx'; // Jismein class hogi
import '../assets/css/style.css';

// Yeh layout children ko Header aur Footer ke beech mein 'div.content' mein wrap karega.
const AdminLayout = ({ children }) => {
    return (
        <>
            {/* Header: Class nahi chahiye, so simple tag use kiya */}
            <Header /> 
            
            {/* Content Area: Aapne kaha tha ismein 'content' class honi chahiye */}
            <div className="content">
                {children} {/* Yahan aapka Dashboard ya koi aur page render hoga */}
                   {/* Footer: Class honi chahiye */}
            <Footer className="dashboard-footer" /> 
            </div>
            
         
        </>
    );
};

export default AdminLayout;