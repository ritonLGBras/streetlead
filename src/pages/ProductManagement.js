import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  Button,
  Empty,
  Modal,
  Form,
  Input,
  Select,
  Slider,
  Upload,
  message,
  Popconfirm,
  Tag,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  CameraOutlined,
  ShoppingOutlined,
} from '@ant-design/icons';
import Layout from '../components/Layout';
import { useApp } from '../context/AppContext';
import { createProduct } from '../services/api';
import './ProductManagement.css';

const { TextArea } = Input;
const { Option } = Select;

const restaurantTypes = ['Café', 'Bistro', 'Fine Dining', 'Fast Food', 'Restaurant', 'Bar', 'Brasserie'];
const priceRanges = ['€', '€€', '€€€', '€€€€'];

const ProductManagement = () => {
  const navigate = useNavigate();
  const { products, addProduct, updateProduct, deleteProduct } = useApp();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleOpenModal = (product = null) => {
    setEditingProduct(product);
    setImageUrl(product?.image || null);
    if (product) {
      form.setFieldsValue({
        name: product.name,
        description: product.description,
        price: product.price,
        targetAudience: product.targeting_constraints?.target_audience || '',
        targetTypes: product.targeting_constraints?.preferred_types || [],
        targetPriceRanges: product.targeting_constraints?.preferred_price_ranges || [],
        minRating: product.targeting_constraints?.min_rating || 3.5,
        keywords: product.targeting_constraints?.keywords || [],
      });
    } else {
      form.resetFields();
      setImageUrl(null);
    }
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setEditingProduct(null);
    setImageUrl(null);
    form.resetFields();
  };

  const handleImageUpload = (info) => {
    if (info.file.status === 'done') {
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
    return false;
  };

  const handleSaveProduct = async (values) => {
    try {
      setLoading(true);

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

      if (editingProduct) {
        // Update existing product
        updateProduct(editingProduct.id, productData);
        message.success('Product updated successfully!');
      } else {
        // Create new product
        try {
          await createProduct(productData);
        } catch (apiError) {
          console.error('API error:', apiError);
          message.warning('Product saved locally only (backend unavailable)');
        }
        addProduct(productData);
        message.success('Product created successfully!');
      }

      handleCloseModal();
    } catch (error) {
      console.error('Error saving product:', error);
      message.error('Failed to save product');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = (productId) => {
    deleteProduct(productId);
    message.success('Product deleted successfully!');
  };

  return (
    <Layout title="My Products" showBack backTo="/">
      <div className="product-management-container">
        {products.length === 0 ? (
          <Card className="empty-card">
            <Empty
              description="No products yet"
              image={Empty.PRESENTED_IMAGE_SIMPLE}
            >
              <p className="empty-hint">Add your first product to start generating leads!</p>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => handleOpenModal()}
              >
                Add Product
              </Button>
            </Empty>
          </Card>
        ) : (
          <>
            <div className="products-grid">
              {products.map((product) => (
                <Card
                  key={product.id}
                  className="product-management-card clickable-card"
                  onClick={() => navigate(`/products/${product.id}`)}
                  cover={
                    product.image ? (
                      <img alt={product.name} src={product.image} />
                    ) : (
                      <div className="product-placeholder">
                        <ShoppingOutlined style={{ fontSize: 48, color: '#ff9a56' }} />
                      </div>
                    )
                  }
                >
                  <Card.Meta
                    title={product.name}
                    description={
                      <div className="product-card-content">
                        {product.price && (
                          <Tag color="orange">{product.price}</Tag>
                        )}
                        <p className="product-description">
                          {product.description ? (
                            <>
                              {product.description.substring(0, 80)}
                              {product.description.length > 80 ? '...' : ''}
                            </>
                          ) : (
                            'No description'
                          )}
                        </p>

                        <div className="product-actions">
                          <Button
                            type="text"
                            icon={<EditOutlined />}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOpenModal(product);
                            }}
                          >
                            Edit
                          </Button>
                          <Popconfirm
                            title="Delete this product?"
                            description="This action cannot be undone."
                            onConfirm={(e) => {
                              e.stopPropagation();
                              handleDeleteProduct(product.id);
                            }}
                            okText="Delete"
                            cancelText="Cancel"
                            okButtonProps={{ danger: true }}
                          >
                            <Button
                              type="text"
                              danger
                              icon={<DeleteOutlined />}
                              onClick={(e) => e.stopPropagation()}
                            >
                              Delete
                            </Button>
                          </Popconfirm>
                        </div>
                      </div>
                    }
                  />
                </Card>
              ))}
            </div>

            <Button
              type="primary"
              size="large"
              block
              icon={<PlusOutlined />}
              onClick={() => handleOpenModal()}
              className="add-product-button"
            >
              Add New Product
            </Button>
          </>
        )}

        {/* Add/Edit Product Modal */}
        <Modal
          title={editingProduct ? 'Edit Product' : 'Add New Product'}
          open={isModalVisible}
          onCancel={handleCloseModal}
          footer={null}
          width={600}
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={handleSaveProduct}
            initialValues={{
              minRating: 3.5,
              targetTypes: [],
              targetPriceRanges: [],
              keywords: [],
              targetAudience: '',
            }}
          >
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
                    <CameraOutlined style={{ fontSize: 32, color: '#ff9a56' }} />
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
              <Input size="large" placeholder="e.g., Eco-friendly Straws" />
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

            <Form.Item name="price" label="Your Selling Price (Optional)">
              <Input size="large" placeholder="e.g., €15/pack" />
            </Form.Item>

            <Form.Item
              name="targetAudience"
              label="Describe Your Target Audience"
              tooltip="The more details you provide, the more relevant your list will be!"
            >
              <TextArea
                rows={4}
                placeholder="Explain who you target... For example: 'High-end restaurants in business districts with eco-conscious values, serving 50-100 customers per service...'"
                maxLength={500}
                showCount
              />
            </Form.Item>

            <Form.Item name="targetTypes" label="Target Restaurant Types">
              <Select
                mode="multiple"
                size="large"
                placeholder="Select restaurant types"
                allowClear
              >
                {restaurantTypes.map((type) => (
                  <Option key={type} value={type.toLowerCase()}>
                    {type}
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item name="targetPriceRanges" label="Target Price Ranges">
              <Select
                mode="multiple"
                size="large"
                placeholder="Select price ranges"
                allowClear
              >
                {priceRanges.map((range) => (
                  <Option key={range} value={range}>
                    {range}
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item name="minRating" label="Minimum Rating">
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

            <Form.Item>
              <Button
                type="primary"
                size="large"
                htmlType="submit"
                block
                loading={loading}
                className="save-product-button"
              >
                {editingProduct ? 'Update Product' : 'Create Product'}
              </Button>
            </Form.Item>
          </Form>
        </Modal>
      </div>
    </Layout>
  );
};

export default ProductManagement;
