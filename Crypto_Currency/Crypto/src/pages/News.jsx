
import React, { useState } from 'react';
import { Select, Typography, Row, Col, Card } from 'antd';
import moment from 'moment';
import { useGetCryptoNewsQuery } from '../services/cryptoNewsApi';
import { useGetCryptosQuery } from '../services/cryptoApi';

const { Title } = Typography;
const { Option } = Select;

const demoImage = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeWNAmvcdqIgiydmBCKK9hdv1atFxuws6GoA&s';

export default function News({ simplified }) {
  const [newsCategory, setNewsCategory] = useState('Cryptocurrency');
  // Always call hooks unconditionally
  const { data: cryptoNews, isFetching: isNewsFetching } = useGetCryptoNewsQuery({ newsCategory, count: simplified ? 10 : 100 });
  const { data: cryptosData, isFetching: isCryptosFetching } = useGetCryptosQuery(100);

  // Loading state for both queries
  if (isNewsFetching || ( !simplified && isCryptosFetching )) {
    return <div>Loading...</div>;
  }

  // Defensive: handle missing data
  const newsList = cryptoNews?.data || [];
  const coins = cryptosData?.data?.coins || [];

  return (
    <Row gutter={[24, 24]}>
      {!simplified && (
        <Col span={24}>
          <Select
            showSearch
            className="select-news"
            placeholder="Select a Crypto"
            onChange={(value) => setNewsCategory(value)}
            filterOption={(input, option) => option?.children?.toLowerCase().indexOf(input.toLowerCase()) >= 0}
            value={newsCategory}
          >
            <Option value="Cryptocurrency">Cryptocurrency</Option>
            {coins.map((coin) => (
              <Option value={coin.name} key={coin.uuid}>{coin.name}</Option>
            ))}
          </Select>
        </Col>
      )}
      {newsList.map((news, i) => (
        <Col xs={24} sm={12} lg={8} key={i}>
          <Card hoverable className="news-card">
            <a href={news.link} target="_blank" rel="noreferrer">
              <div className="news-image-container">
                <Title className="news-title" level={4}>{news.title}</Title>
              </div>
            </a>
            <img style={{ maxWidth: '200px', maxHeight: '100px' }} src={news.image_url || demoImage} alt="news" />
          </Card>
        </Col>
      ))}
    </Row>
  );
}
