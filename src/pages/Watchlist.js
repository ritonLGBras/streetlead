import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  Tag,
  Empty,
  Button,
  Tabs,
  Space,
  Typography,
  Badge,
  Table,
  Dropdown,
} from 'antd';
import {
  StarFilled,
  EnvironmentOutlined,
  TrophyOutlined,
  CheckCircleOutlined,
  BellOutlined,
  PhoneOutlined,
  EnvironmentFilled,
  ClockCircleOutlined,
  MoreOutlined,
  EyeOutlined,
  ThunderboltOutlined,
  ToolOutlined,
  UserAddOutlined,
  AlertOutlined,
  CheckOutlined,
} from '@ant-design/icons';
import Layout from '../components/Layout';
import { useApp } from '../context/AppContext';
import './Watchlist.css';

const { Title, Text, Paragraph } = Typography;

const Watchlist = () => {
  const navigate = useNavigate();
  const { watchlist, routings, isInWatchlist } = useApp();
  const [activeView, setActiveView] = useState('urgence'); // 'urgence' or 'gestion'
  const [alertFilter, setAlertFilter] = useState('a_traiter'); // 'a_traiter', 'suivi_rh', 'suivi_renovation'

  // Get all unique restaurants from all routings
  const allRestaurants = useMemo(() => {
    const restaurantMap = new Map();
    routings.forEach(routing => {
      routing.restaurants?.forEach(restaurant => {
        if (!restaurantMap.has(restaurant.id)) {
          const hasConverted = routings.some(r =>
            r.visits?.[restaurant.id]?.outcome === 'converted'
          );
          restaurantMap.set(restaurant.id, {
            ...restaurant,
            is_converted: hasConverted,
          });
        }
      });
    });
    return Array.from(restaurantMap.values());
  }, [routings]);

  // Filter restaurants in watchlist
  const watchedProspects = useMemo(() => {
    return allRestaurants.filter(r => isInWatchlist(r.id));
  }, [allRestaurants, isInWatchlist]);

  // Mock alert data - In production, this would come from backend
  const mockAlerts = useMemo(() => {
    if (watchedProspects.length === 0) return [];

    // Create alerts for the first few prospects in watchlist
    const alerts = [];

    if (watchedProspects.length >= 1) {
      alerts.push({
        id: 1,
        type: 'nouveau_chef',
        icon: '👨‍🍳',
        title: 'NOUVEAU CHEF DÉTECTÉ',
        restaurant: watchedProspects[0],
        source: "Annonce d'emploi \"Chef de Cuisine\" retirée hier",
        sourceOrigin: "L'Hôtellerie-Restauration",
        opportunity: "Nouvelle carte en préparation. Besoin de nouveaux fournisseurs pour les produits premium sans alcool.",
        alertDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
        status: 'active',
        category: 'a_traiter',
      });
    }

    if (watchedProspects.length >= 2) {
      alerts.push({
        id: 2,
        type: 'renovation',
        icon: '🚧',
        title: 'RÉNOVATION TERMINÉE',
        restaurant: watchedProspects[1],
        source: "Changement du statut \"Fermeture temporaire\" sur Google Maps",
        sourceOrigin: "Google Maps",
        opportunity: "Le responsable des achats est de retour. L'établissement a besoin de réassort pour son nouveau concept.",
        alertDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
        status: 'active',
        category: 'suivi_renovation',
      });
    }

    if (watchedProspects.length >= 3) {
      alerts.push({
        id: 3,
        type: 'changement_fournisseur',
        icon: '🔄',
        title: 'RECHERCHE FOURNISSEUR',
        restaurant: watchedProspects[2],
        source: "Mots-clés récurrents dans les avis clients: \"local\", \"bio\", \"artisanal\"",
        sourceOrigin: "Google Reviews (Analyse NLP)",
        opportunity: "L'établissement cherche à améliorer sa gamme de produits locaux et bio.",
        alertDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
        status: 'monitoring',
        category: 'a_traiter',
      });
    }

    return alerts;
  }, [watchedProspects]);

  // Filter alerts by category
  const filteredAlerts = useMemo(() => {
    return mockAlerts.filter(alert => alert.category === alertFilter);
  }, [mockAlerts, alertFilter]);

  // Count alerts by category
  const alertCounts = useMemo(() => {
    return {
      a_traiter: mockAlerts.filter(a => a.category === 'a_traiter').length,
      suivi_rh: mockAlerts.filter(a => a.category === 'suivi_rh').length,
      suivi_renovation: mockAlerts.filter(a => a.category === 'suivi_renovation').length,
    };
  }, [mockAlerts]);

  const handleSnooze = (alertId, days) => {
    console.log(`Snoozing alert ${alertId} for ${days} days`);
    // In production, this would update the backend
  };

  const handleMarkAsTreated = (alertId) => {
    console.log(`Marking alert ${alertId} as treated`);
    // In production, this would update the backend
  };

  const handleCreateCRMTask = (alertId) => {
    console.log(`Creating CRM task for alert ${alertId}`);
    // In production, this would create a task in CRM
  };

  const handleCall = (restaurant) => {
    console.log(`Calling ${restaurant.name}`);
    // In production, this could open phone app or log call
  };

  const handleVisit = (restaurant) => {
    console.log(`Visiting ${restaurant.name}`);
    // In production, this could open maps or log visit intent
  };

  // Render Alert Card
  const renderAlertCard = (alert) => {
    const actionMenu = {
      items: [
        {
          key: 'snooze-7',
          label: 'Snooze 7 jours',
          icon: <ClockCircleOutlined />,
          onClick: () => handleSnooze(alert.id, 7),
        },
        {
          key: 'snooze-30',
          label: 'Snooze 30 jours',
          icon: <ClockCircleOutlined />,
          onClick: () => handleSnooze(alert.id, 30),
        },
        {
          key: 'divider1',
          type: 'divider',
        },
        {
          key: 'crm-task',
          label: 'Créer Tâche CRM',
          icon: <CheckOutlined />,
          onClick: () => handleCreateCRMTask(alert.id),
        },
        {
          key: 'mark-treated',
          label: 'Marquer comme traité',
          icon: <CheckCircleOutlined />,
          onClick: () => handleMarkAsTreated(alert.id),
        },
      ],
    };

    return (
      <Card key={alert.id} className="alert-card" hoverable>
        {/* Alert Header */}
        <div className="alert-header">
          <div className="alert-icon-title">
            <span className="alert-icon-badge">{alert.icon}</span>
            <h3 className="alert-title">{alert.title}</h3>
          </div>
          <Tag color="red" className="alert-status-badge">
            ACTIF
          </Tag>
        </div>

        {/* Prospect Info */}
        <div className="alert-prospect-info">
          <div
            className="prospect-name-row"
            onClick={() => navigate(`/routing/1/restaurant/${alert.restaurant.id}`)}
            style={{ cursor: 'pointer' }}
          >
            <h4 className="prospect-name-link">{alert.restaurant.name}</h4>
            {alert.restaurant.google_rating && (
              <span className="prospect-rating">
                {alert.restaurant.google_rating}⭐
              </span>
            )}
          </div>
        </div>

        {/* Signal Source */}
        <div className="alert-section">
          <div className="section-label">
            <AlertOutlined /> Signal Source
          </div>
          <div className="section-content">
            <p className="source-text">{alert.source}</p>
            <p className="source-origin">
              <small>Source : {alert.sourceOrigin}</small>
            </p>
          </div>
        </div>

        {/* Opportunity */}
        <div className="alert-section">
          <div className="section-label">
            <ThunderboltOutlined /> Opportunité
          </div>
          <div className="section-content opportunity-content">
            {alert.opportunity}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="alert-actions">
          <Button
            type="primary"
            icon={<PhoneOutlined />}
            onClick={() => handleCall(alert.restaurant)}
            className="action-button call-button"
          >
            Appeler
          </Button>
          <Button
            icon={<EnvironmentFilled />}
            onClick={() => handleVisit(alert.restaurant)}
            className="action-button visit-button"
          >
            Aller sur place
          </Button>
          <Dropdown menu={actionMenu} trigger={['click']}>
            <Button
              icon={<MoreOutlined />}
              className="action-button more-button"
            >
              Plus
            </Button>
          </Dropdown>
        </div>

        {/* Alert Timestamp */}
        <div className="alert-timestamp">
          <ClockCircleOutlined /> Alerte générée il y a{' '}
          {Math.floor((Date.now() - alert.alertDate.getTime()) / (1000 * 60 * 60 * 24))} jour(s)
        </div>
      </Card>
    );
  };

  // Table columns for Vue Gestion
  const managementColumns = [
    {
      title: 'Prospect',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <div>
          <div className="table-prospect-name">{text}</div>
          <div className="table-prospect-address">
            <EnvironmentOutlined /> {record.address}
          </div>
        </div>
      ),
    },
    {
      title: 'Objectif de Suivi',
      dataIndex: 'tracking_goal',
      key: 'tracking_goal',
      render: (text, record) => text || 'Suivi général',
    },
    {
      title: 'Dernier Contact',
      dataIndex: 'last_contact',
      key: 'last_contact',
      render: (text, record) => {
        // Mock data for last contact
        return text || 'Jamais visité';
      },
    },
    {
      title: 'Statut Alerte',
      dataIndex: 'alert_status',
      key: 'alert_status',
      render: (text, record) => {
        const hasAlert = mockAlerts.some(a => a.restaurant.id === record.id);
        if (hasAlert) {
          return (
            <Tag color="red" icon={<BellOutlined />}>
              NOUVELLE ALERTE ACTIVE
            </Tag>
          );
        }
        return (
          <Tag color="default" icon={<EyeOutlined />}>
            ✅ En veille
          </Tag>
        );
      },
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (text, record) => {
        const hasAlert = mockAlerts.some(a => a.restaurant.id === record.id);
        return (
          <Space>
            {hasAlert && (
              <Button
                type="primary"
                size="small"
                onClick={() => setActiveView('urgence')}
              >
                Traiter l'Alerte
              </Button>
            )}
            <Button
              size="small"
              onClick={() => navigate(`/routing/1/restaurant/${record.id}`)}
            >
              Voir Fiche
            </Button>
          </Space>
        );
      },
    },
  ];

  return (
    <Layout title="Tableau de Bord des Alertes" showBack backTo="/">
      <div className="watchlist-container">
        {/* Header */}
        <Card className="watchlist-header-card-new">
          <div className="watchlist-header-new">
            <div className="header-left">
              <Title level={2} style={{ margin: 0 }}>
                <BellOutlined /> MON TABLEAU DE BORD DES ALERTES
              </Title>
              <Paragraph type="secondary" style={{ margin: '8px 0 0 0', fontSize: 15 }}>
                Surveillez vos prospects et recevez des alertes sur les opportunités d'intention d'achat
              </Paragraph>
            </div>
            <div className="header-stats">
              <div className="stat-badge alerts">
                <div className="stat-number">{mockAlerts.length}</div>
                <div className="stat-label">Alertes Actives</div>
              </div>
              <div className="stat-badge prospects">
                <div className="stat-number">{watchedProspects.length}</div>
                <div className="stat-label">Prospects Surveillés</div>
              </div>
            </div>
          </div>
        </Card>

        {/* View Tabs */}
        <Card>
          <Tabs
            activeKey={activeView}
            onChange={setActiveView}
            items={[
              {
                key: 'urgence',
                label: (
                  <span>
                    <ThunderboltOutlined /> Vue "Urgence" - Alertes{' '}
                    <Badge count={mockAlerts.length} offset={[10, 0]} />
                  </span>
                ),
              },
              {
                key: 'gestion',
                label: (
                  <span>
                    <EyeOutlined /> Vue "Gestion" - Liste Complète ({watchedProspects.length})
                  </span>
                ),
              },
            ]}
          />

          {/* Vue Urgence - Alerts Dashboard */}
          {activeView === 'urgence' && (
            <div className="urgence-view">
              {/* Alert Filters */}
              <div className="alert-filters">
                <Space size="middle">
                  <Button
                    type={alertFilter === 'a_traiter' ? 'primary' : 'default'}
                    onClick={() => setAlertFilter('a_traiter')}
                  >
                    À traiter ({alertCounts.a_traiter})
                  </Button>
                  <Button
                    type={alertFilter === 'suivi_rh' ? 'primary' : 'default'}
                    onClick={() => setAlertFilter('suivi_rh')}
                    icon={<UserAddOutlined />}
                  >
                    Suivi RH ({alertCounts.suivi_rh})
                  </Button>
                  <Button
                    type={alertFilter === 'suivi_renovation' ? 'primary' : 'default'}
                    onClick={() => setAlertFilter('suivi_renovation')}
                    icon={<ToolOutlined />}
                  >
                    Suivi Rénovation ({alertCounts.suivi_renovation})
                  </Button>
                </Space>
              </div>

              {/* Alert Cards */}
              <div className="alerts-list">
                {filteredAlerts.length === 0 ? (
                  <Empty
                    description={
                      <Space direction="vertical" size="small">
                        <Text>Aucune alerte dans cette catégorie</Text>
                        <Text type="secondary">
                          Les alertes apparaîtront ici lorsque des signaux d'intention d'achat seront détectés
                        </Text>
                      </Space>
                    }
                    style={{ marginTop: 40 }}
                  >
                    <Button onClick={() => setAlertFilter('a_traiter')}>
                      Voir toutes les alertes
                    </Button>
                  </Empty>
                ) : (
                  filteredAlerts.map(renderAlertCard)
                )}
              </div>

              {mockAlerts.length === 0 && watchedProspects.length > 0 && (
                <Empty
                  description={
                    <Space direction="vertical" size="small">
                      <Text>Aucune alerte active pour le moment</Text>
                      <Text type="secondary">
                        Vous surveillez {watchedProspects.length} prospect(s). Les alertes s'afficheront ici automatiquement.
                      </Text>
                    </Space>
                  }
                  style={{ marginTop: 40 }}
                />
              )}
            </div>
          )}

          {/* Vue Gestion - Management Table */}
          {activeView === 'gestion' && (
            <div className="gestion-view">
              <div className="gestion-header">
                <Text type="secondary">
                  Gérez vos prospects surveillés et définissez vos objectifs de suivi à long terme
                </Text>
              </div>

              {watchedProspects.length === 0 ? (
                <Empty
                  description={
                    <Space direction="vertical" size="small">
                      <Text>Aucun prospect dans votre liste de surveillance</Text>
                      <Text type="secondary">
                        Ajoutez des prospects à votre watchlist pour commencer à les surveiller
                      </Text>
                    </Space>
                  }
                  style={{ marginTop: 40 }}
                >
                  <Button type="primary" onClick={() => navigate('/')}>
                    Parcourir les Prospects
                  </Button>
                </Empty>
              ) : (
                <Table
                  columns={managementColumns}
                  dataSource={watchedProspects}
                  rowKey="id"
                  pagination={{ pageSize: 10 }}
                  className="management-table"
                  style={{ marginTop: 20 }}
                />
              )}
            </div>
          )}
        </Card>

        {/* Empty State for no watched prospects */}
        {watchedProspects.length === 0 && (
          <Card style={{ marginTop: 20 }}>
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={
                <Space direction="vertical" size="middle" style={{ marginTop: 20 }}>
                  <Title level={4}>Commencez à surveiller vos prospects</Title>
                  <Paragraph type="secondary" style={{ maxWidth: 400, margin: '0 auto' }}>
                    Ajoutez des prospects à votre watchlist pour recevoir des alertes automatiques
                    lorsque des signaux d'intention d'achat sont détectés (nouveau chef, rénovation terminée,
                    changement de fournisseur, etc.)
                  </Paragraph>
                  <Button type="primary" size="large" onClick={() => navigate('/')}>
                    Parcourir les Prospects
                  </Button>
                </Space>
              }
            />
          </Card>
        )}
      </div>
    </Layout>
  );
};

export default Watchlist;
