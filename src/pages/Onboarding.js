import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Form,
  Input,
  Button,
  Upload,
  Steps,
  Card,
  Select,
  Slider,
  Space,
  message,
} from 'antd';
import { CameraOutlined } from '@ant-design/icons';
import Layout from '../components/Layout';
import { useApp } from '../context/AppContext';
import { createProduct } from '../services/api';
import './Onboarding.css';

const { TextArea } = Input;
const { Option } = Select;

const restaurantTypes = ['Café', 'Bistro', 'Fine Dining', 'Fast Food', 'Restaurant', 'Bar', 'Brasserie'];
const priceRanges = ['€', '€€', '€€€', '€€€€'];

const Onboarding = () => {
  const navigate = useNavigate();
  const { addProduct, completeOnboarding } = useApp();
  const [currentStep, setCurrentStep] = useState(0);
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState(null);

  const handleImageUpload = (info) => {
    if (info.file.status === 'done') {
      // Get base64 preview
      const reader = new FileReader();
      reader.addEventListener('load', () => setImageUrl(reader.result));
      reader.readAsDataURL(info.file.originFileObj);
    }
  };

  const beforeUpload = (file) => {
    const isImage = file.type.startsWith('image/');
    if (!isImage) {
      message.error('You can only upload image files!');
    }
    const isLt5M = file.size / 1024 / 1024 < 5;
    if (!isLt5M) {
      message.error('Image must be smaller than 5MB!');
    }
    return false; // Prevent auto upload, we'll handle it manually
  };

  const handleNext = async () => {
    try {
      if (currentStep === 0) {
        await form.validateFields(['name', 'description', 'price']);
        setCurrentStep(1);
      }
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  const handleBack = () => {
    setCurrentStep(0);
  };

  const handleFinish = async (values) => {
    try {
      setLoading(true);

      // Prepare product data
      const productData = {
        name: values.name,
        description: values.description,
        price: values.price,
        image: imageUrl,
        targeting_constraints: {
          target_audience: values.targetAudience || '',
          preferred_types: values.targetTypes || [],
          preferred_price_ranges: values.targetPriceRanges || [],
          min_rating: values.minRating || 3.0,
          keywords: values.keywords || [],
        },
      };

      // Save to backend
      try {
        await createProduct(productData);
      } catch (apiError) {
        console.error('API error:', apiError);
        message.warning('Product saved locally only (backend unavailable)');
      }

      // Save to local state
      addProduct(productData);
      completeOnboarding();

      message.success('Product created successfully!');

      // Navigate to home
      setTimeout(() => {
        navigate('/');
      }, 500);
    } catch (error) {
      console.error('Error creating product:', error);
      message.error('Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Create Your First Product">
      <div className="onboarding-container">
        <Steps current={currentStep} className="onboarding-steps">
          <Steps.Step title="Product Info" />
          <Steps.Step title="Target Profile" />
        </Steps>

        <Card className="onboarding-card">
          <Form
            form={form}
            layout="vertical"
            onFinish={handleFinish}
            initialValues={{
              minRating: 3.5,
              targetTypes: [],
              targetPriceRanges: [],
              keywords: [],
              targetAudience: '',
            }}
          >
            {/* Step 1: Product Info */}
            {currentStep === 0 && (
              <div className="form-step">
                <h2 className="step-title">Tell us about your product</h2>

                <Form.Item name="image" label="Product Picture (Optional)">
                  <Upload
                    name="image"
                    listType="picture-card"
                    showUploadList={false}
                    beforeUpload={beforeUpload}
                    onChange={handleImageUpload}
                    customRequest={({ onSuccess }) => {
                      setTimeout(() => onSuccess('ok'), 0);
                    }}
                  >
                    {imageUrl ? (
                      <img src={imageUrl} alt="product" style={{ width: '100%' }} />
                    ) : (
                      <div>
                        <CameraOutlined style={{ fontSize: 32, color: '#2D5F4F' }} />
                        <div style={{ marginTop: 8 }}>Upload Photo</div>
                      </div>
                    )}
                  </Upload>
                </Form.Item>

                <Form.Item
                  name="name"
                  label="Product Name"
                  rules={[{ required: true, message: 'Please enter product name' }]}
                >
                  <Input
                    size="large"
                    placeholder="e.g., Eco-friendly Straws"
                  />
                </Form.Item>

                <Form.Item
                  name="description"
                  label="Description"
                  rules={[
                    { required: true, message: 'Please enter description' },
                    { min: 10, message: 'Description should be at least 10 characters' },
                  ]}
                >
                  <TextArea
                    rows={4}
                    placeholder="e.g., Energizing beverage with mate"
                  />
                </Form.Item>

                <Form.Item
                  name="price"
                  label="Your Selling Price (Optional)"
                >
                  <Input
                    size="large"
                    placeholder="e.g., €15/pack"
                  />
                </Form.Item>

                <Button
                  type="primary"
                  size="large"
                  block
                  onClick={handleNext}
                  className="next-button"
                >
                  Continue
                </Button>
              </div>
            )}

            {/* Step 2: Target Profile */}
            {currentStep === 1 && (
              <div className="form-step">
                <h2 className="step-title">Who should buy this?</h2>

                <Form.Item
                  name="targetAudience"
                  label="Describe Your Target Audience"
                  tooltip="The more details you provide, the more relevant your list will be!"
                >
                  <TextArea
                    rows={4}
                    placeholder="Explain who you target... For example: 'High-end restaurants in business districts with eco-conscious values, serving 50-100 customers per service, focused on premium clientele...'"
                    maxLength={500}
                    showCount
                  />
                </Form.Item>

                <Form.Item
                  name="targetTypes"
                  label="Target Restaurant Types"
                >
                  <Select
                    mode="multiple"
                    size="large"
                    placeholder="Select restaurant types"
                    allowClear
                  >
                    {restaurantTypes.map(type => (
                      <Option key={type} value={type.toLowerCase()}>
                        {type}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>

                <Form.Item
                  name="targetPriceRanges"
                  label="Target Price Ranges"
                >
                  <Select
                    mode="multiple"
                    size="large"
                    placeholder="Select price ranges"
                    allowClear
                  >
                    {priceRanges.map(range => (
                      <Option key={range} value={range}>
                        {range}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>

                <Form.Item
                  name="minRating"
                  label="Minimum Rating"
                >
                  <Slider
                    min={0}
                    max={5}
                    step={0.5}
                    marks={{
                      0: '0',
                      2.5: '2.5',
                      3.5: '3.5',
                      5: '5',
                    }}
                  />
                </Form.Item>

                <Form.Item
                  name="keywords"
                  label="Keywords (Optional)"
                  tooltip="Keywords to match in restaurant descriptions"
                >
                  <Select
                    mode="tags"
                    size="large"
                    placeholder="e.g., eco, sustainable, organic"
                    allowClear
                  />
                </Form.Item>

                <Space direction="vertical" style={{ width: '100%' }} size="middle">
                  <Button
                    type="primary"
                    size="large"
                    htmlType="submit"
                    block
                    loading={loading}
                    className="finish-button"
                  >
                    Create Product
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
          </Form>
        </Card>
      </div>
    </Layout>
  );
};

export default Onboarding;
