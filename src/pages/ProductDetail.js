import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Tag, Button, Empty, Descriptions } from 'antd';
import {
  ArrowLeftOutlined,
  ShoppingOutlined,
  TagsOutlined,
  StarOutlined,
  TeamOutlined,
  DollarOutlined,
  FileTextOutlined,
  BarChartOutlined,
  TrophyOutlined,
} from '@ant-design/icons';
import { useApp } from '../context/AppContext';
import Layout from '../components/Layout';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, routings } = useApp();

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <Layout title="Product Not Found" showBack backTo="/products">
        <div className="product-detail-container">
          <Card>
            <Empty
              description="Product not found"
              image={Empty.PRESENTED_IMAGE_SIMPLE}
            >
              <Button type="primary" onClick={() => navigate('/products')}>
                Back to Products
              </Button>
            </Empty>
          </Card>
        </div>
      </Layout>
    );
  }

  // Calculate statistics from routings
  const productRoutings = routings.filter((r) => r.productId === product.id);
  const totalRoutings = productRoutings.length;
  const totalProspects = productRoutings.reduce(
    (sum, routing) => sum + (routing.recommendations?.length || 0),
    0
  );

  return (
    <Layout title={product.name} showBack backTo="/products">
      <div className="product-detail-container">
        {/* Product Hero Card */}
        <Card className="product-hero-card">
          <div className="product-hero-content">
            <div className="product-image-section">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-detail-image"
                />
              ) : (
                <div className="product-image-placeholder">
                  <ShoppingOutlined style={{ fontSize: 80, color: '#ff9a56' }} />
                </div>
              )}
            </div>

            <div className="product-info-section">
              <h1 className="product-name">{product.name}</h1>

              {product.price && (
                <div className="product-price">
                  <DollarOutlined /> {product.price}
                </div>
              )}

              <div className="product-description-box">
                <p className="product-description">{product.description}</p>
              </div>

              <div className="product-actions-section">
                <Button
                  type="primary"
                  size="large"
                  icon={<TagsOutlined />}
                  onClick={() => navigate('/generate-list', { state: { selectedProduct: product } })}
                >
                  Generate Prospect List
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Statistics Card */}
        <Card title={<><BarChartOutlined /> Performance Statistics</>} className="stats-card">
          <div className="stats-grid-modern">
            <div className="stat-card">
              <div className="stat-icon-modern">
                <FileTextOutlined />
              </div>
              <div className="stat-value">{totalRoutings}</div>
              <div className="stat-label-modern">Lists Generated</div>
            </div>

            <div className="stat-card">
              <div className="stat-icon-modern">
                <TeamOutlined />
              </div>
              <div className="stat-value">{totalProspects}</div>
              <div className="stat-label-modern">Total Prospects</div>
            </div>

            <div className="stat-card">
              <div className="stat-icon-modern">
                <TrophyOutlined />
              </div>
              <div className="stat-value">
                {totalProspects > 0 ? Math.round((totalProspects / totalRoutings) * 10) / 10 : 0}
              </div>
              <div className="stat-label-modern">Avg Prospects/List</div>
            </div>
          </div>
        </Card>

        {/* Targeting Constraints Card */}
        {(product.targetingConstraints || product.targeting_constraints) && (
          <Card title="Targeting Criteria" className="targeting-card">
            <Descriptions bordered column={1}>
              {(product.targetingConstraints?.restaurantTypes ||
                product.targetingConstraints?.preferred_types ||
                product.targeting_constraints?.preferred_types) && (
                <Descriptions.Item label="Target Restaurant Types">
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {(product.targetingConstraints?.restaurantTypes ||
                      product.targetingConstraints?.preferred_types ||
                      product.targeting_constraints?.preferred_types || []).map((type) => (
                      <Tag key={type} color="blue">
                        {type}
                      </Tag>
                    ))}
                  </div>
                </Descriptions.Item>
              )}

              {(product.targetingConstraints?.priceRanges ||
                product.targetingConstraints?.preferred_price_ranges ||
                product.targeting_constraints?.preferred_price_ranges) && (
                <Descriptions.Item label="Target Price Ranges">
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {(product.targetingConstraints?.priceRanges ||
                      product.targetingConstraints?.preferred_price_ranges ||
                      product.targeting_constraints?.preferred_price_ranges || []).map((range) => (
                      <Tag key={range} color="green">
                        {range}
                      </Tag>
                    ))}
                  </div>
                </Descriptions.Item>
              )}

              {(product.targetingConstraints?.keywords ||
                product.targeting_constraints?.keywords) && (
                <Descriptions.Item label="Keywords">
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {(product.targetingConstraints?.keywords ||
                      product.targeting_constraints?.keywords || []).map((keyword) => (
                      <Tag key={keyword} color="orange">
                        {keyword}
                      </Tag>
                    ))}
                  </div>
                </Descriptions.Item>
              )}

              {(product.targetingConstraints?.menuCriteria ||
                product.targeting_constraints?.menu_criteria) && (
                <Descriptions.Item label="Menu Criteria">
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {(product.targetingConstraints?.menuCriteria ||
                      product.targeting_constraints?.menu_criteria || []).map((criteria) => (
                      <Tag key={criteria} color="purple">
                        {criteria}
                      </Tag>
                    ))}
                  </div>
                </Descriptions.Item>
              )}

              {(product.targetingConstraints?.minimumRating ||
                product.targetingConstraints?.min_rating ||
                product.targeting_constraints?.min_rating) && (
                <Descriptions.Item label="Minimum Rating">
                  <Tag icon={<StarOutlined />} color="gold">
                    {product.targetingConstraints?.minimumRating ||
                     product.targetingConstraints?.min_rating ||
                     product.targeting_constraints?.min_rating} / 5.0
                  </Tag>
                </Descriptions.Item>
              )}

              {(product.targetingConstraints?.target_audience ||
                product.targeting_constraints?.target_audience) && (
                <Descriptions.Item label="Target Audience">
                  {product.targetingConstraints?.target_audience ||
                   product.targeting_constraints?.target_audience}
                </Descriptions.Item>
              )}
            </Descriptions>
          </Card>
        )}

        {/* Recent Lists Card */}
        {totalRoutings > 0 && (
          <Card title="Recent Generated Lists" className="recent-lists-card">
            <div className="routing-list">
              {productRoutings.slice(0, 5).map((routing) => (
                <div
                  key={routing.id}
                  className="routing-item"
                  onClick={() => navigate(`/routing/${routing.id}`)}
                >
                  <div className="routing-info">
                    <div className="routing-name">{routing.name || 'Unnamed List'}</div>
                    <div className="routing-meta">
                      {routing.location} • {routing.recommendations?.length || 0} prospects •{' '}
                      {new Date(routing.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <ArrowLeftOutlined
                    style={{ transform: 'rotate(180deg)', color: '#8c8c8c' }}
                  />
                </div>
              ))}
            </div>

            {totalRoutings > 5 && (
              <Button
                type="link"
                onClick={() => navigate('/routings')}
                style={{ marginTop: '16px' }}
              >
                View all {totalRoutings} lists →
              </Button>
            )}
          </Card>
        )}
      </div>
    </Layout>
  );
};

export default ProductDetail;
