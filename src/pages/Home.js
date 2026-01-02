import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Empty, Space, Tag, Progress } from 'antd';
import { ThunderboltOutlined, EyeOutlined } from '@ant-design/icons';
import Layout from '../components/Layout';
import { useApp } from '../context/AppContext';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const { products, routings } = useApp();

  const getRoutingProgress = (routing) => {
    const visitedCount = Object.keys(routing.visits || {}).length;
    const totalCount = routing.restaurants?.length || 0;
    const convertedCount = Object.values(routing.visits || {}).filter(
      (v) => v.outcome === 'converted'
    ).length;

    return {
      visitedCount,
      totalCount,
      convertedCount,
      progressPercent: totalCount > 0 ? (visitedCount / totalCount) * 100 : 0,
    };
  };

  return (
    <Layout title="StreetLead">
      <div className="home-container">
        {/* Primary CTA */}
        <section className="cta-section">
          <Space direction="vertical" style={{ width: '100%' }} size="middle">
            <Button
              type="primary"
              size="large"
              block
              icon={<ThunderboltOutlined />}
              onClick={() => navigate('/generate-list')}
              disabled={products.length === 0}
              className="primary-cta"
            >
              Generate New List
            </Button>
            <Button
              size="large"
              block
              icon={<EyeOutlined />}
              onClick={() => navigate('/watchlist')}
              className="secondary-cta"
            >
              My Watchlist
            </Button>
          </Space>
        </section>

        {/* My Routings */}
        <section className="routings-section">
          <div className="section-header">
            <h2 className="section-title">My Routings</h2>
          </div>

          {routings.length === 0 ? (
            <Card className="empty-card">
              <Empty
                description="No routings yet"
                image={Empty.PRESENTED_IMAGE_SIMPLE}
              >
                <p className="empty-hint">
                  Generate your first list to start finding leads!
                </p>
              </Empty>
            </Card>
          ) : (
            <Space direction="vertical" style={{ width: '100%' }} size="middle">
              {routings.map((routing) => {
                const progress = getRoutingProgress(routing);

                return (
                  <Card
                    key={routing.id}
                    className="routing-card"
                    hoverable
                    onClick={() => navigate(`/routing/${routing.id}`)}
                  >
                    <div className="routing-header">
                      <div className="routing-info">
                        <h3 className="routing-title">
                          {routing.location || routing.city}
                        </h3>
                        <p className="routing-meta">
                          {routing.productName} • {progress.totalCount} restaurants
                        </p>
                      </div>
                      <Tag
                        color={progress.visitedCount === progress.totalCount ? 'success' : 'orange'}
                      >
                        {progress.visitedCount === progress.totalCount ? 'Completed' : 'In Progress'}
                      </Tag>
                    </div>

                    <div className="progress-section">
                      <div className="progress-stats">
                        <span>
                          Visited: {progress.visitedCount}/{progress.totalCount}
                        </span>
                        <span className="conversion-stat">
                          {progress.convertedCount} converted
                        </span>
                      </div>
                      <Progress
                        percent={progress.progressPercent}
                        strokeColor="#2D5F4F"
                        showInfo={false}
                      />
                    </div>
                  </Card>
                );
              })}
            </Space>
          )}
        </section>

      </div>
    </Layout>
  );
};

export default Home;
