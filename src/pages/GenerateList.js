import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Form,
  Input,
  Button,
  Steps,
  Card,
  Checkbox,
  Space,
  message,
  Spin,
} from 'antd';
import { ThunderboltOutlined } from '@ant-design/icons';
import Layout from '../components/Layout';
import { useApp } from '../context/AppContext';
import { generateRecommendations } from '../services/api';
import { getMockDataForProduct } from '../data/mockRestaurantsData';
import './GenerateList.css';

const { TextArea } = Input;

const GenerateList = () => {
  const navigate = useNavigate();
  const { products, addRouting } = useApp();
  const [currentStep, setCurrentStep] = useState(0);
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState([]);

  const handleNext = async () => {
    try {
      if (currentStep === 0) {
        if (selectedProducts.length === 0) {
          message.warning('Please select at least one product');
          return;
        }
        setCurrentStep(1);
      } else if (currentStep === 1) {
        await form.validateFields(['location', 'startingPoint']);
        setCurrentStep(2);
      }
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleProductToggle = (productId) => {
    setSelectedProducts((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleGenerate = async (values) => {
    try {
      setLoading(true);

      // Get the first selected product (for MVP, we'll use single product)
      const selectedProduct = products.find((p) => p.id === selectedProducts[0]);

      if (!selectedProduct) {
        message.error('Selected product not found');
        return;
      }

      // Call backend API to generate recommendations
      const requestData = {
        product_id: selectedProduct.id,
        city: values.location,
        limit: 20,
      };

      let recommendations = [];
      try {
        const response = await generateRecommendations(requestData);
        recommendations = response.data.recommendations || [];
      } catch (apiError) {
        console.error('API error:', apiError);
        // Fallback: Create mock data for demo
        message.warning('Using demo data (backend unavailable)');
        recommendations = generateMockRecommendations(selectedProduct, values.location);
      }

      // Create routing object
      const routing = {
        productId: selectedProduct.id,
        productName: selectedProduct.name,
        location: values.location,
        startingPoint: values.startingPoint,
        additionalCriteria: values.additionalCriteria || '',
        restaurants: recommendations,
        visits: {}, // Track visits per restaurant
      };

      // Save routing
      const savedRouting = addRouting(routing);

      message.success(`Found ${recommendations.length} restaurants!`);

      // Navigate to routing view
      setTimeout(() => {
        navigate(`/routing/${savedRouting.id}`);
      }, 500);
    } catch (error) {
      console.error('Error generating list:', error);
      message.error('Failed to generate list');
    } finally {
      setLoading(false);
    }
  };

  // Mock data generator for demo when backend is unavailable
  const generateMockRecommendations = (product, location) => {
    // Get enriched mock data based on product type
    const mockRestaurants = getMockDataForProduct(product.name);

    // Update city field to match the location from form
    return mockRestaurants.map((restaurant) => ({
      ...restaurant,
      city: location,
    }));
  };

  if (products.length === 0) {
    return (
      <Layout title="Generate List" showBack backTo="/">
        <Card>
          <p>You need to create a product first before generating a list.</p>
          <Button type="primary" onClick={() => navigate('/products')}>
            Create Product
          </Button>
        </Card>
      </Layout>
    );
  }

  return (
    <Layout title="Generate New List" showBack backTo="/">
      <div className="generate-list-container">
        <Steps current={currentStep} className="wizard-steps">
          <Steps.Step title="Products" />
          <Steps.Step title="Location" />
          <Steps.Step title="Refine" />
        </Steps>

        <Card className="wizard-card">
          <Form
            form={form}
            layout="vertical"
            onFinish={handleGenerate}
          >
            {/* Step 1: Select Products */}
            {currentStep === 0 && (
              <div className="wizard-step">
                <h2 className="step-title">What are you selling today?</h2>

                <Space direction="vertical" style={{ width: '100%' }} size="middle">
                  {products.map((product) => (
                    <Card
                      key={product.id}
                      className={`product-select-card ${
                        selectedProducts.includes(product.id) ? 'selected' : ''
                      }`}
                      onClick={() => handleProductToggle(product.id)}
                    >
                      <div className="product-select-content">
                        <Checkbox
                          checked={selectedProducts.includes(product.id)}
                          onChange={() => handleProductToggle(product.id)}
                        />
                        <div className="product-select-info">
                          <h3 className="product-select-name">{product.name}</h3>
                          <p className="product-select-description">
                            {product.description ? (
                              <>
                                {product.description.substring(0, 80)}
                                {product.description.length > 80 ? '...' : ''}
                              </>
                            ) : (
                              'No description'
                            )}
                          </p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </Space>

                <Button
                  type="primary"
                  size="large"
                  block
                  onClick={handleNext}
                  className="next-button"
                  style={{ marginTop: 24 }}
                >
                  Continue
                </Button>
              </div>
            )}

            {/* Step 2: Location */}
            {currentStep === 1 && (
              <div className="wizard-step">
                <h2 className="step-title">Where are you working?</h2>

                <Form.Item
                  name="location"
                  label="Location (Postal Code or Neighborhood)"
                  rules={[{ required: true, message: 'Please enter location' }]}
                >
                  <Input
                    size="large"
                    placeholder="e.g., 75009 or Le Marais"
                  />
                </Form.Item>

                <Form.Item
                  name="startingPoint"
                  label="Starting Point (for route optimization)"
                  rules={[{ required: true, message: 'Please enter starting point' }]}
                  tooltip="Enter an address where you'll start your route"
                >
                  <Input
                    size="large"
                    placeholder="e.g., 25 rue de Rivoli, Paris"
                  />
                </Form.Item>

                <Space direction="vertical" style={{ width: '100%' }} size="middle">
                  <Button
                    type="primary"
                    size="large"
                    block
                    onClick={handleNext}
                    className="next-button"
                  >
                    Continue
                  </Button>
                  <Button
                    size="large"
                    block
                    onClick={handleBack}
                  >
                    Back
                  </Button>
                </Space>
              </div>
            )}

            {/* Step 3: Additional Criteria */}
            {currentStep === 2 && (
              <div className="wizard-step">
                <h2 className="step-title">Any specific focus?</h2>
                <p className="step-subtitle">(Optional)</p>

                <Form.Item
                  name="additionalCriteria"
                  label="Additional Criteria"
                  tooltip="Any specific requirements or preferences"
                >
                  <TextArea
                    rows={4}
                    placeholder="e.g., Focus on restaurants with >100 covers per service, avoid chains, prefer terraces..."
                  />
                </Form.Item>

                <Space direction="vertical" style={{ width: '100%' }} size="middle">
                  <Button
                    type="primary"
                    size="large"
                    htmlType="submit"
                    block
                    loading={loading}
                    icon={<ThunderboltOutlined />}
                    className="generate-button"
                  >
                    {loading ? 'Generating...' : 'Generate List'}
                  </Button>
                  <Button
                    size="large"
                    block
                    onClick={handleBack}
                    disabled={loading}
                  >
                    Back
                  </Button>
                </Space>
              </div>
            )}
          </Form>
        </Card>

        {loading && (
          <Card className="loading-card">
            <Spin size="large" />
            <p className="loading-text">Analyzing restaurants...</p>
            <p className="loading-subtext">This should take less than 30 seconds</p>
          </Card>
        )}
      </div>
    </Layout>
  );
};

export default GenerateList;
