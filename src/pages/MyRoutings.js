import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Empty, Button, Tag, Progress } from 'antd';
import { EnvironmentOutlined, PlusOutlined } from '@ant-design/icons';
import Layout from '../components/Layout';
import { useApp } from '../context/AppContext';
import './MyRoutings.css';

const MyRoutings = () => {
  const navigate = useNavigate();
  const { routings } = useApp();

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
    <Layout title="My Routings" showBack backTo="/">
      <div className="my-routings-container">
        {routings.length === 0 ? (
          <Card className="empty-card">
            <Empty
              description="No routings yet"
              image={Empty.PRESENTED_IMAGE_SIMPLE}
            >
              <p className="empty-hint">Generate your first list to start finding leads!</p>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => navigate('/generate-list')}
              >
                Generate New List
              </Button>
            </Empty>
          </Card>
        ) : (
          <div className="routings-list">
            {routings.map((routing) => {
              const progress = getRoutingProgress(routing);

              return (
                <Card
                  key={routing.id}
                  className="routing-item-card"
                  hoverable
                  onClick={() => navigate(`/routing/${routing.id}`)}
                >
                  <div className="routing-item-header">
                    <div className="routing-item-info">
                      <h3 className="routing-item-title">
                        <EnvironmentOutlined /> {routing.location || routing.city}
                      </h3>
                      <p className="routing-item-meta">
                        {routing.productName} • {progress.totalCount} restaurants
                      </p>
                      <p className="routing-item-date">
                        Created {new Date(routing.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    <Tag
                      color={progress.visitedCount === progress.totalCount ? 'success' : 'orange'}
                      className="status-tag"
                    >
                      {progress.visitedCount === progress.totalCount ? 'Completed' : 'In Progress'}
                    </Tag>
                  </div>

                  {routing.startingPoint && (
                    <p className="starting-point">
                      From: {routing.startingPoint}
                    </p>
                  )}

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
                      strokeColor="#ff9a56"
                      showInfo={false}
                    />
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {routings.length > 0 && (
          <Button
            type="primary"
            size="large"
            block
            icon={<PlusOutlined />}
            onClick={() => navigate('/generate-list')}
            className="add-routing-button"
          >
            Generate New List
          </Button>
        )}
      </div>
    </Layout>
  );
};

export default MyRoutings;
