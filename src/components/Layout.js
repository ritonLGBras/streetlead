import React from 'react';
import { Layout as AntLayout, Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftOutlined, AppstoreOutlined } from '@ant-design/icons';
import './Layout.css';

const { Header, Content } = AntLayout;

const Layout = ({ children, title, showBack = false, backTo = '/' }) => {
  const navigate = useNavigate();

  return (
    <AntLayout className="app-layout">
      <Header className="app-header">
        <div className="header-content">
          {showBack && (
            <ArrowLeftOutlined
              className="back-button"
              onClick={() => navigate(backTo)}
            />
          )}
          <h1 className="header-title">{title || 'StreetLead'}</h1>
          <Button
            type="text"
            icon={<AppstoreOutlined />}
            className="products-button"
            onClick={() => navigate('/products')}
          />
        </div>
      </Header>
      <Content className="app-content">
        {children}
      </Content>
    </AntLayout>
  );
};

export default Layout;
