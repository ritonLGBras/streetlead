import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Tag, Empty, Button, Progress, Badge, Tooltip } from 'antd';
import {
  EnvironmentOutlined,
  StarOutlined,
  TrophyOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ShopOutlined,
  InstagramOutlined,
  FireOutlined,
} from '@ant-design/icons';
import Layout from '../components/Layout';
import StarButton from '../components/StarButton';
import { useApp } from '../context/AppContext';
import './RoutingView.css';

const RoutingView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { routings } = useApp();

  const routing = routings.find((r) => r.id === parseInt(id));

  if (!routing) {
    return (
      <Layout title="Routing Not Found" showBack backTo="/">
        <Card>
          <Empty description="This routing could not be found" />
          <Button type="primary" onClick={() => navigate('/')}>
            Go Home
          </Button>
        </Card>
      </Layout>
    );
  }

  const { restaurants = [], visits = {} } = routing;

  const visitedCount = Object.keys(visits).length;
  const convertedCount = Object.values(visits).filter(v => v.outcome === 'converted').length;
  const progressPercent = restaurants.length > 0 ? (visitedCount / restaurants.length) * 100 : 0;

  const getScoreColor = (score) => {
    if (score >= 80) return '#52c41a';
    if (score >= 60) return '#ff9a56';
    return '#8c8c8c';
  };

  const getVisitStatus = (restaurantId) => {
    const visit = visits[restaurantId];
    if (!visit) return null;
    return visit.outcome;
  };

  const formatFollowers = (count) => {
    if (!count) return null;
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count;
  };

  const formatTraffic = (dailyCustomers) => {
    if (!dailyCustomers) return null;
    return `${dailyCustomers}/day`;
  };

  return (
    <Layout title={routing.location} showBack backTo="/">
      <div className="routing-view-container">
        {/* Header Info */}
        <Card className="routing-header-card">
          <div className="routing-header-content">
            <h2 className="routing-product-name">{routing.productName}</h2>
            <p className="routing-details">
              <EnvironmentOutlined /> {routing.location} • {restaurants.length} restaurants
            </p>
            <p className="routing-starting-point">
              Starting from: {routing.startingPoint}
            </p>

            {routing.additionalCriteria && (
              <div className="additional-criteria">
                <strong>Focus:</strong> {routing.additionalCriteria}
              </div>
            )}

            {/* Progress */}
            <div className="progress-section">
              <div className="progress-stats">
                <span>Progress: {visitedCount}/{restaurants.length}</span>
                <span className="conversion-stat">
                  {convertedCount} converted
                </span>
              </div>
              <Progress
                percent={progressPercent}
                strokeColor="#ff9a56"
                showInfo={false}
              />
            </div>
          </div>
        </Card>

        {/* Restaurant List */}
        <div className="restaurants-list">
          {restaurants.length === 0 ? (
            <Card>
              <Empty description="No restaurants found" />
            </Card>
          ) : (
            restaurants.map((restaurant, index) => {
              const visitStatus = getVisitStatus(restaurant.id);

              return (
                <Card
                  key={restaurant.id}
                  className={`restaurant-card ${visitStatus ? 'visited' : ''}`}
                  hoverable
                  onClick={() => navigate(`/routing/${id}/restaurant/${restaurant.id}`)}
                >
                  <div className="restaurant-content">
                    <div className="restaurant-number">
                      {index + 1}
                    </div>

                    <div className="restaurant-info">
                      <div className="restaurant-header">
                        <div className="restaurant-title-row">
                          <h3 className="restaurant-name">{restaurant.name}</h3>
                          {/* Watchlist Star Button */}
                          <StarButton
                            restaurant={restaurant}
                            size="small"
                            type="text"
                          />
                          {restaurant.is_chain && (
                            <Tooltip title={`${restaurant.total_locations} locations - Chain expansion opportunity!`}>
                              <Badge
                                count={restaurant.total_locations}
                                style={{ backgroundColor: '#ff9a56' }}
                                overflowCount={99}
                              >
                                <Tag color="orange" icon={<ShopOutlined />}>
                                  Chain
                                </Tag>
                              </Badge>
                            </Tooltip>
                          )}
                        </div>
                        <Tag
                          color={getScoreColor(restaurant.score)}
                          className="score-tag"
                        >
                          <TrophyOutlined /> {restaurant.score}
                        </Tag>
                      </div>

                      <p className="restaurant-address">
                        <EnvironmentOutlined /> {restaurant.address}
                      </p>

                      <div className="restaurant-meta">
                        <Tag>{restaurant.restaurant_type}</Tag>
                        <Tag>{restaurant.price_range}</Tag>
                        {restaurant.google_rating && (
                          <Tag>
                            <StarOutlined /> {restaurant.google_rating}
                          </Tag>
                        )}

                        {/* Social Media Following */}
                        {restaurant.instagram_followers && restaurant.instagram_followers > 10000 && (
                          <Tooltip title="Strong social media presence - great for creating buzz">
                            <Tag color="magenta" icon={<InstagramOutlined />}>
                              {formatFollowers(restaurant.instagram_followers)}
                            </Tag>
                          </Tooltip>
                        )}

                        {/* High Traffic Indicator */}
                        {restaurant.estimated_daily_customers && restaurant.estimated_daily_customers > 250 && (
                          <Tooltip title={`High traffic: ${formatTraffic(restaurant.estimated_daily_customers)}`}>
                            <Tag color="volcano" icon={<FireOutlined />}>
                              High Traffic
                            </Tag>
                          </Tooltip>
                        )}

                        {/* Menu Keywords - show first 2 relevant ones */}
                        {restaurant.menu_keywords && restaurant.menu_keywords.slice(0, 2).map((keyword, idx) => (
                          <Tag key={idx} color="blue" style={{ fontSize: '11px' }}>
                            {keyword}
                          </Tag>
                        ))}
                      </div>

                      {restaurant.reasoning && (
                        <p className="restaurant-reasoning">
                          {restaurant.reasoning}
                        </p>
                      )}

                      {/* Visit Status */}
                      {visitStatus && (
                        <div className="visit-status">
                          {visitStatus === 'converted' ? (
                            <Tag color="success" icon={<CheckCircleOutlined />}>
                              Converted
                            </Tag>
                          ) : visitStatus === 'not_converted' ? (
                            <Tag color="error" icon={<CloseCircleOutlined />}>
                              Not Converted
                            </Tag>
                          ) : (
                            <Tag color="warning">Follow-up Needed</Tag>
                          )}
                          {visits[restaurant.id]?.unitsSold > 0 && (
                            <span className="units-sold">
                              {visits[restaurant.id].unitsSold} units
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </Layout>
  );
};

export default RoutingView;
