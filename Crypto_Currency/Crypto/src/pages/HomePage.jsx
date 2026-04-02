import React from 'react'
import millify from 'millify'
import { Typography, Row, Col, Statistic } from 'antd'
import { Link } from 'react-router-dom'
import { useGetCryptosQuery } from '../services/cryptoApi.js'
import CryptoCurrencies from './CryptoCurrencies.jsx'
import News from './News.jsx'

const { Title } = Typography

export default function HomePage() {
  const { data, isFetching } = useGetCryptosQuery(10)

  const stats = data?.data?.stats || {}

  if (isFetching) {
    return (
      <div style={{ padding: 20 }}>
        <Title level={3}>Loading global crypto stats...</Title>
      </div>
    )
  }

  return (
    <>
      <Title level={2} className="heading">Global Crypto Stats</Title>

      <Row gutter={[16, 16]}>
        <Col span={12}>
          <Statistic title="Total Cryptocurrencies" value={stats.total ? millify(stats.total) : 'N/A'} />
        </Col>

        <Col span={12}>
          <Statistic title="Exchanges" value={stats.totalExchanges ? millify(stats.totalExchanges) : 'N/A'} />
        </Col>

        <Col span={12}>
          <Statistic title="Market Cap" value={stats.totalMarketCap ? millify(stats.totalMarketCap) : 'N/A'} />
        </Col>

        <Col span={12}>
          <Statistic title="Total 24h Volume" value={stats.total24hVolume ? millify(stats.total24hVolume) : 'N/A'} />
        </Col>

        <Col span={12}>
          <Statistic title="Total Markets" value={stats.totalMarkets ? millify(stats.totalMarkets) : 'N/A'} />
        </Col>
      </Row>

        <div className="home-heading-container">
          <Title level={2} className='home-title'>Top 10 Cryptocurrencies</Title>
          <Title level={3} className='show-more'><Link to="/cryptocurrencies">Show More</Link></Title>
        </div>
        <CryptoCurrencies simplified/>
        <div className="home-heading-container">
          <Title level={2} className='home-title'>Latest Crypto News</Title>
          <Title level={3} className='show-more'><Link to="/news">Show More</Link></Title>
        </div>
        <News simplified/>
    </>
  )
}
