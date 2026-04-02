import React from 'react'
import { Button, Menu, Typography, Avatar } from 'antd'
import {Link} from 'react-router-dom'
import { HomeOutlined, MoneyCollectOutlined, BulbOutlined, FundOutlined, MenuOutlined } from '@ant-design/icons'
import icon from '../images/crptocurrency.png'

export default function Navbar() {
  return (
    <div  className='nav-container'>
        <div className="logo-container">
            <Avatar src={icon} size="large"/>
            <Typography.Title level={2} className='logo'>
                <Link to ="/">Cryptoworld</Link>
            </Typography.Title>
        </div>

                <Menu
                    theme="dark"
                    items={[
                        {
                            key: 'home',
                            icon: <HomeOutlined />,
                            label: <Link to="/">Home</Link>,
                        },
                        {
                            key: 'cryptocurrencies',
                            icon: <FundOutlined />,
                            label: <Link to="/cryptocurrencies">Cryptocurrencies</Link>,
                        },
                        {
                            key: 'exchanges',
                            icon: <MoneyCollectOutlined />,
                            label: <Link to="/exchanges">Exchanges</Link>,
                        },
                        {
                            key: 'news',
                            icon: <BulbOutlined />,
                            label: <Link to="/news">News</Link>,
                        },
                        {
                            key: 'more',
                            icon: <MenuOutlined />,
                            label: <Link to="/more">More</Link>,
                        },
                    ]}
                />
    </div>
  )
}

//Differece between antd and ant-design is that "antd" is the npm package name used for importing the Ant Design library in JavaScript/TypeScript projects, while "ant-design" is the official name of the design system and UI framework itself.
