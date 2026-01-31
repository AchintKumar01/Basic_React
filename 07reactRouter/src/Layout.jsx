import React from 'react'
import Header from './components/header/Header'
import Footer from './components/Footer/Footer'
import { Outlet } from 'react-router-dom'

function Layout() {
    return (
        <>
            <Header />
            <Outlet /> 
            <Footer />
        </>
    )
}

export default Layout
// This outlet will keep the header and footer intact for all the pages like home about contact us and add the home element for all b/w the header and the footer