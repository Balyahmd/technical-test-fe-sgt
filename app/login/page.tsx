'use client';

import { Card, Form, Input, Button, Typography, Checkbox } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';

export default function LoginPage() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <Card
        style={{
          width: 380,
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          borderRadius: 12,
        }}
      >
        <div className="text-center mb-6">
          <Typography.Title level={3} style={{ marginBottom: 0 }}>
            Welcome Back 👋
          </Typography.Title>
          <Typography.Text type="secondary">
            Please login to your account
          </Typography.Text>
        </div>

        <Form layout="vertical" autoComplete="off">
          <Form.Item
            label="Username"
            name="username"
            rules={[{ required: true, message: 'Please input your username!' }]}
          >
            <Input
              size="large"
              prefix={<UserOutlined />}
              placeholder="Enter username"
            />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: 'Please input your password!' }]}
          >
            <Input.Password
              size="large"
              prefix={<LockOutlined />}
              placeholder="Enter password"
            />
          </Form.Item>

          <div className="flex justify-between items-center mb-4">
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>Remember me</Checkbox>
            </Form.Item>
            <Typography.Link href="#" style={{ fontSize: 13 }}>
              Forgot password?
            </Typography.Link>
          </div>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
             href="/products" 
              block
              style={{ borderRadius: 8 }}
            >
              Login
            </Button>
          </Form.Item>

          <div className="text-center text-sm text-gray-500">
            Don’t have an account?{' '}
            <Typography.Link style={{ fontSize: 13 }}>
              Sign up
            </Typography.Link>
          </div>
        </Form>
      </Card>
    </div>
  );
}
