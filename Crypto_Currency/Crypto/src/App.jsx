import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout, Typography, Space } from 'antd'
import { Navbar, HomePage, Exchanges, CryptoCurrencies, CryptoDetails, News, More } from './components/index.js'
import './App.css'

import { Link } from 'react-router-dom';

export default function App() {
    return (
        <div className='app'>
            <div className='navbar'>
                <Navbar />
            </div>

            <div className="main">
                <Layout>
                    <div className="routes">
                        <Routes>
                            <Route path='/' element={<HomePage />} />
                            <Route path='/exchanges' element={<Exchanges />} />
                            <Route path='/cryptocurrencies' element={<CryptoCurrencies />} />
                            <Route path='/crypto/:coinId' element={<CryptoDetails />} />
                            <Route path='/news' element={<News />} />
                            <Route path='/more' element={<More />} />
                        </Routes>
                    </div>
                </Layout>

                <div className="footer">
                    <Typography.Title level={5} style={{ color: 'white', textAlign: 'center' }}>
                        Cryptoworld <br />
                        All rights reserved
                    </Typography.Title>
                    <Space>
                        <Link to="/">Home</Link>
                        <Link to="/exchanges">Exchanges</Link>
                        <Link to="/news">News</Link>
                        <Link to="/cryptocurrencies">Cryptocurrencies</Link>
                    </Space>
                </div>
            </div>
        </div>
    )
}

//Puprpose of React is to build user interfaces in a declarative way, allowing developers to create reusable UI components that manage their own state. React efficiently updates and renders the right components when data changes, making it easier to build complex and interactive web applications.