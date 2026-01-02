import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Card,
  Button,
  Input,
  Radio,
  Space,
  Tag,
  InputNumber,
  message,
  Empty,
  Progress,
  Divider,
} from 'antd';
import {
  StarOutlined,
  EnvironmentOutlined,
  TrophyOutlined,
  CheckCircleOutlined,
  ShopOutlined,
  InstagramOutlined,
  FireOutlined,
  SafetyCertificateOutlined,
  UserOutlined,
  PhoneOutlined,
  MailOutlined,
  DollarOutlined,
  GlobalOutlined,
  TagsOutlined,
  ThunderboltOutlined,
  ClockCircleOutlined,
  MinusCircleOutlined,
  AlertOutlined,
  CoffeeOutlined,
  BulbOutlined,
  MessageOutlined,
  TeamOutlined,
  HomeOutlined,
} from '@ant-design/icons';
import Layout from '../components/Layout';
import StarButton from '../components/StarButton';
import { useApp } from '../context/AppContext';
import { logVisit } from '../services/api';
import './RestaurantDetail.css';

const { TextArea } = Input;

const RestaurantDetail = () => {
  const { routingId, restaurantId } = useParams();
  const navigate = useNavigate();
  const { routings, updateRouting, addToWatchlist, isInWatchlist } = useApp();

  const routing = routings.find((r) => r.id === parseInt(routingId));
  const restaurant = routing?.restaurants.find((r) => r.id === parseInt(restaurantId));

  const existingVisit = routing?.visits?.[restaurantId];

  const [outcome, setOutcome] = useState(existingVisit?.outcome || null);
  const [notes, setNotes] = useState(existingVisit?.notes || '');
  const [unitsSold, setUnitsSold] = useState(existingVisit?.unitsSold || 0);
  const [saving, setSaving] = useState(false);

  if (!routing || !restaurant) {
    return (
      <Layout title="Restaurant Not Found" showBack backTo="/">
        <Card>
          <Empty description="This restaurant could not be found" />
          <Button type="primary" onClick={() => navigate('/')}>
            Go Home
          </Button>
        </Card>
      </Layout>
    );
  }

  const handleSaveVisit = async () => {
    if (!outcome) {
      message.warning('Please select an outcome');
      return;
    }

    try {
      setSaving(true);

      const visitData = {
        restaurant_id: restaurant.id,
        product_id: routing.productId,
        outcome,
        units_sold: outcome === 'converted' ? unitsSold : 0,
        notes,
      };

      // Save to backend
      try {
        await logVisit(visitData);
      } catch (apiError) {
        console.error('API error:', apiError);
        message.warning('Visit saved locally only (backend unavailable)');
      }

      // Update routing in local state
      const updatedVisits = {
        ...routing.visits,
        [restaurantId]: {
          outcome,
          notes,
          unitsSold: outcome === 'converted' ? unitsSold : 0,
          visitedAt: new Date().toISOString(),
        },
      };

      updateRouting(routing.id, { visits: updatedVisits });

      // Auto-add converted prospects to watchlist
      if (outcome === 'converted' && !isInWatchlist(restaurant.id)) {
        addToWatchlist(restaurant.id);
        message.success('Visit logged successfully! Restaurant added to watchlist for monitoring.', 3);
      } else {
        message.success('Visit logged successfully!');
      }

      // Navigate back to routing view
      setTimeout(() => {
        navigate(`/routing/${routingId}`);
      }, 500);
    } catch (error) {
      console.error('Error saving visit:', error);
      message.error('Failed to save visit');
    } finally {
      setSaving(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#52c41a';
    if (score >= 60) return '#ff9a56';
    return '#8c8c8c';
  };

  const formatFollowers = (count) => {
    if (!count) return '0';
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  // Mock data for opening hours (to be replaced with real data)
  const getCurrentStatus = () => {
    const hour = new Date().getHours();
    const isOpen = hour >= 8 && hour < 23;
    return {
      isOpen,
      closingTime: '23h00',
      status: isOpen ? 'Heure creuse actuelle (Idéal pour visite)' : 'Fermé actuellement'
    };
  };

  // Mock detected brands (to be replaced with AI analysis)
  const getDetectedBrands = () => {
    return ['Coca-Cola', 'Orangina', 'Heineken'];
  };

  const statusInfo = getCurrentStatus();
  const detectedBrands = getDetectedBrands();

  return (
    <Layout
      title="Intelligence Prospect"
      showBack
      backTo={`/routing/${routingId}`}
    >
      <div className="restaurant-detail-container">
        {/* 1. HEADER: Identity & Status */}
        <Card className="intelligence-header-card">
          <div className="header-top-section">
            <div className="header-image-placeholder">
              <HomeOutlined style={{ fontSize: 48, color: '#8c8c8c' }} />
              <p className="image-label">Photo de devanture</p>
            </div>

            <div className="header-info-section">
              <div className="restaurant-title-section">
                <h1 className="restaurant-title">{restaurant.name}</h1>
                <Tag color="blue" className="type-badge">
                  {restaurant.is_chain ? 'Chaîne' : 'Indépendant'}
                </Tag>
              </div>

              {/* Status */}
              <div className="status-section">
                <div className="status-indicator">
                  <div className={`status-dot ${statusInfo.isOpen ? 'open' : 'closed'}`}></div>
                  <span className="status-text">
                    {statusInfo.isOpen ? '🟢 Ouvert' : '🔴 Fermé'}
                    {statusInfo.isOpen && ` (Ferme à ${statusInfo.closingTime})`}
                  </span>
                </div>
                {statusInfo.isOpen && (
                  <Tag color="green" className="timing-tag">{statusInfo.status}</Tag>
                )}
              </div>

              {/* Address */}
              <p className="info-line">
                <EnvironmentOutlined /> {restaurant.address}
                <span className="distance-indicator"> (à 250m de vous)</span>
              </p>
            </div>
          </div>
        </Card>

        {/* 2. MATCH SCORE - Le Coeur du Réacteur */}
        <Card className="match-score-card-intelligence">
          <div className="match-score-header">
            <div className="score-circle">
              <Progress
                type="circle"
                percent={restaurant.score}
                strokeColor={getScoreColor(restaurant.score)}
                width={120}
                format={(percent) => (
                  <div>
                    <div style={{ fontSize: 32, fontWeight: 700, color: '#262626' }}>{percent}%</div>
                    <div style={{ fontSize: 11, color: '#8c8c8c' }}>Score</div>
                  </div>
                )}
              />
            </div>
            <div className="match-content">
              <h2 className="match-title">
                <TrophyOutlined /> Score de Pertinence
              </h2>
              <h3 className="match-subtitle">Pourquoi ce prospect ?</h3>
            </div>
          </div>

          <div className="match-reasons">
            <div className="reason-item positive">
              <CheckCircleOutlined className="reason-icon" />
              <div className="reason-content">
                <strong>Cible Bobo/Premium :</strong> Ticket moyen élevé estimé (€{restaurant.average_menu_price || '25-40'}).
              </div>
            </div>

            <div className="reason-item positive">
              <CheckCircleOutlined className="reason-icon" />
              <div className="reason-content">
                <strong>Carte des boissons faible :</strong> Seulement {detectedBrands.length} sodas industriels détectés.
              </div>
            </div>

            <div className="reason-item positive">
              <CheckCircleOutlined className="reason-icon" />
              <div className="reason-content">
                <strong>Tendance :</strong> Les avis mentionnent souvent "Produits locaux" et "Fait maison".
              </div>
            </div>

            <div className="reason-item alert">
              <AlertOutlined className="reason-icon alert-icon" />
              <div className="reason-content">
                <strong>Alerte Opportunité :</strong> Aucune alternative "Saine/Bio" détectée sur la carte des boissons actuelle.
              </div>
            </div>
          </div>
        </Card>

        {/* 3. PRODUCT INTELLIGENCE - Analyse de la Carte */}
        <Card
          className="product-intelligence-card"
          title={
            <span>
              <CoffeeOutlined /> Intelligence Produit (Analyse de la Carte)
            </span>
          }
        >
          <div className="analysis-table">
            <div className="analysis-row">
              <div className="analysis-label">Type de Cuisine</div>
              <div className="analysis-value">{restaurant.restaurant_type || 'Bistro Moderne / Fusion / Brunch'}</div>
            </div>

            <Divider style={{ margin: '16px 0' }} />

            <div className="analysis-row">
              <div className="analysis-label">La Carte Actuelle</div>
              <div className="analysis-value">
                <p><strong>• Plats :</strong> {restaurant.menu_items ? restaurant.menu_items.slice(0, 3).join(', ') : 'Burger Maison, Poke Bowl, Tartare'}</p>
                <p><strong>• Boissons :</strong> Vins natures (Bio), Bières Craft (IPA), Sodas (Industriels - <span className="weak-point">Point faible</span>)</p>
              </div>
            </div>

            <Divider style={{ margin: '16px 0' }} />

            <div className="analysis-row">
              <div className="analysis-label">Marques Détectées</div>
              <div className="analysis-value">
                <Space wrap>
                  {detectedBrands.map((brand, idx) => (
                    <Tag key={idx} color="orange">{brand}</Tag>
                  ))}
                </Space>
                <p className="brand-note">
                  <small>Indique potentiellement un contrat distributeur classique type France Boissons</small>
                </p>
              </div>
            </div>

            <Divider style={{ margin: '16px 0' }} />

            <div className="analysis-row">
              <div className="analysis-label">Prix Café</div>
              <div className="analysis-value">
                <strong>€{restaurant.average_menu_price || '2,50'}</strong>
                <span className="positioning-note"> (Indicateur de positionnement prix)</span>
              </div>
            </div>
          </div>
        </Card>

        {/* 4. OPERATIONS & POTENTIAL */}
        <Card
          className="operations-card"
          title={
            <span>
              <FireOutlined /> Opérations & Potentiel
            </span>
          }
        >
          <div className="operations-grid">
            <div className="operation-item">
              <div className="operation-icon">
                <TeamOutlined style={{ fontSize: 32, color: '#ff9a56' }} />
              </div>
              <div className="operation-content">
                <div className="operation-label">Volume Estimé</div>
                <div className="operation-value">
                  {restaurant.estimated_daily_customers ? (
                    <>
                      <strong>Élevé</strong> ({restaurant.estimated_daily_customers} couverts/jour)
                    </>
                  ) : (
                    <strong>Élevé (&gt; 150 couverts/jour)</strong>
                  )}
                </div>
                <div className="operation-note">
                  Basé sur : {restaurant.review_count || 1450} avis cumulés (Google + Tripadvisor)
                </div>
              </div>
            </div>

            <div className="operation-item">
              <div className="operation-icon">
                <ShopOutlined style={{ fontSize: 32, color: '#2D5F4F' }} />
              </div>
              <div className="operation-content">
                <div className="operation-label">Structure</div>
                <div className="operation-value">
                  <strong>{restaurant.is_chain ? `Chaîne (${restaurant.total_locations} lieux)` : 'Établissement Unique'}</strong>
                </div>
                <div className="operation-note">
                  {restaurant.is_chain ? 'Opportunité de rollout multi-sites' : 'Pas de chaîne, décision rapide probable'}
                </div>
              </div>
            </div>

            <div className="operation-item highlight">
              <div className="operation-icon">
                <CheckCircleOutlined style={{ fontSize: 32, color: '#52c41a' }} />
              </div>
              <div className="operation-content">
                <div className="operation-label">Atouts Structurels</div>
                <div className="operation-value">
                  <p>✅ <strong>Grande Terrasse :</strong> Oui (Indispensable pour vente boissons d'été)</p>
                  <p>✅ <strong>Vente à emporter :</strong> Oui (Opportunité format canette/bouteille 33cl)</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* 5. REPUTATION & AMBIANCE - Social Proof */}
        <Card
          className="reputation-card"
          title={
            <span>
              <StarOutlined /> Réputation & Ambiance (Social Proof)
            </span>
          }
        >
          <div className="rating-section">
            <div className="rating-badge">
              <div className="rating-number">{restaurant.google_rating || '4.6'}</div>
              <div className="rating-stars">⭐⭐⭐⭐⭐</div>
              <div className="rating-label">Note Globale</div>
            </div>
            <Tag color="green" className="rating-tag">Excellent</Tag>
          </div>

          <Divider>Derniers Avis Pertinents</Divider>

          <div className="reviews-section">
            <div className="review-item">
              <div className="review-icon">💬</div>
              <div className="review-content">
                <p className="review-text">"Super brunch, mais <strong>dommage qu'il n'y ait pas de jus frais</strong>."</p>
                <div className="review-highlight">👉 Le client demande votre produit !</div>
              </div>
            </div>

            <div className="review-item">
              <div className="review-icon">💬</div>
              <div className="review-content">
                <p className="review-text">"Ambiance très sympa, déco soignée."</p>
              </div>
            </div>
          </div>

          <div className="keywords-section">
            <p className="keywords-label">Mots-clés des clients :</p>
            <Space wrap>
              {restaurant.menu_keywords ? (
                restaurant.menu_keywords.slice(0, 5).map((keyword, idx) => (
                  <Tag key={idx} color="purple">{keyword}</Tag>
                ))
              ) : (
                <>
                  <Tag color="purple">Brunch</Tag>
                  <Tag color="purple">Terrasse</Tag>
                  <Tag color="purple">Service rapide</Tag>
                  <Tag color="purple">Bio</Tag>
                </>
              )}
            </Space>
          </div>
        </Card>

        {/* 6. ICE BREAKER - L'Accroche Recommandée */}
        <Card
          className="icebreaker-card"
          title={
            <span>
              <BulbOutlined /> L'Accroche Recommandée (Ice Breaker IA)
            </span>
          }
        >
          <div className="icebreaker-content">
            <div className="icebreaker-icon">
              <MessageOutlined style={{ fontSize: 40, color: '#ff9a56' }} />
            </div>
            <div className="icebreaker-text">
              <p className="icebreaker-quote">
                "Bonjour ! J'ai vu que vous aviez une super sélection de vins natures et une démarche
                'fait maison' très forte sur le solide. Par contre, j'ai remarqué que sur le sans-alcool,
                vous n'aviez pas encore d'option artisanale pour accompagner vos burgers. Vos clients 'brunch'
                adoreraient notre {routing.productName || 'Cola Bio français'}..."
              </p>
            </div>
          </div>

          <div className="icebreaker-tips">
            <h4>💡 Conseils d'utilisation :</h4>
            <ul>
              <li>Commencez par un <strong>compliment sincère</strong> sur leur démarche qualité</li>
              <li>Identifiez le <strong>gap produit</strong> (ici : pas d'alternative saine aux sodas)</li>
              <li>Reliez votre produit à leurs <strong>clients existants</strong> (brunch)</li>
              <li>Adaptez le discours selon les <strong>mots-clés détectés</strong> dans les avis</li>
            </ul>
          </div>
        </Card>

        {/* Decision Maker & Contact Info (if available) */}
        {restaurant.decision_maker && (
          <Card
            className="decision-maker-card-intelligence"
            title={
              <span>
                <UserOutlined /> Contact Décisionneur
              </span>
            }
          >
            <div className="decision-maker-info">
              <div className="dm-name">{restaurant.decision_maker.name}</div>
              <Tag style={{ fontSize: '13px', padding: '4px 12px' }}>
                {restaurant.decision_maker.role}
              </Tag>
            </div>
            <div className="contact-actions">
              {restaurant.decision_maker.phone && (
                <a href={`tel:${restaurant.decision_maker.phone}`} className="contact-button phone-button">
                  <PhoneOutlined /> {restaurant.decision_maker.phone}
                </a>
              )}
              {restaurant.decision_maker.email && (
                <a href={`mailto:${restaurant.decision_maker.email}`} className="contact-button email-button">
                  <MailOutlined /> {restaurant.decision_maker.email}
                </a>
              )}
            </div>
          </Card>
        )}

        {/* Visit Logging */}
        <Card className="visit-logging-card" title="Logger Votre Visite">
          <Space direction="vertical" size="large" style={{ width: '100%' }}>
            {/* Notes */}
            <div className="form-section">
              <label className="form-label">Notes de Visite</label>
              <TextArea
                rows={4}
                placeholder="Ajoutez vos notes sur la visite, conversation, observations..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            {/* Outcome */}
            <div className="form-section">
              <label className="form-label">Résultat du Rendez-vous *</label>
              <Radio.Group
                value={outcome}
                onChange={(e) => setOutcome(e.target.value)}
                size="large"
                className="outcome-radio-group"
              >
                <Radio.Button value="converted" className="outcome-button converted">
                  <CheckCircleOutlined /> Converti
                  <span className="outcome-description">Devenu client</span>
                </Radio.Button>
                <Radio.Button value="hot" className="outcome-button hot">
                  <ThunderboltOutlined /> Chaud
                  <span className="outcome-description">Grand intérêt, prêt bientôt</span>
                </Radio.Button>
                <Radio.Button value="warm" className="outcome-button warm">
                  <ClockCircleOutlined /> Tiède
                  <span className="outcome-description">Intéressé, besoin de temps</span>
                </Radio.Button>
                <Radio.Button value="cold" className="outcome-button cold">
                  <MinusCircleOutlined /> Froid
                  <span className="outcome-description">Faible intérêt/mauvais timing</span>
                </Radio.Button>
              </Radio.Group>
            </div>

            {/* Units Sold (if converted) */}
            {outcome === 'converted' && (
              <div className="form-section">
                <label className="form-label">Unités Vendues</label>
                <InputNumber
                  min={0}
                  size="large"
                  placeholder="Nombre d'unités"
                  value={unitsSold}
                  onChange={(value) => setUnitsSold(value || 0)}
                  style={{ width: '100%' }}
                />
              </div>
            )}

            {/* Save Button */}
            <Button
              type="primary"
              size="large"
              block
              onClick={handleSaveVisit}
              loading={saving}
              className="save-visit-button"
            >
              {existingVisit ? 'Mettre à Jour la Visite' : 'Enregistrer la Visite'}
            </Button>
          </Space>
        </Card>
      </div>
    </Layout>
  );
};

export default RestaurantDetail;
