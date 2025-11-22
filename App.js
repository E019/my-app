
import React from "react";
import './App.css';
import Navbar from './Navbar';
import Home from './Home';
import { Route, Routes } from "react-router-dom";
import Aboutus from "./Mycomponent/Aboutus";
import Leadership from "./Mycomponent/Leadership";
import CSR from "./Mycomponent/CSR";
import Business from "./Mycomponent/Business";
import Report from "./Mycomponent/Report";
import Connect from "./Mycomponent/Connect";
import Footer from "./Mycomponent/Footer";


function App() {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/company/about' element={<Aboutus />} />
                <Route path='/company/team' element={<Leadership />} />
                <Route path='/business/life-insurance' element={<CSR />} />
                <Route path='/business/other' element={<Business />} />
                <Route path='/investors/report' element={<Report />} />
                <Route path='/connect' element={<Connect />} />
            </Routes>
            <Footer />
        </>
    );
}

export default App;



