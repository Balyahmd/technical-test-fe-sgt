"use client";

import React, { useState, useEffect } from "react";
import {
  InboxOutlined,
  LogoutOutlined,
  PieChartOutlined,
  PlusCircleOutlined,
} from "@ant-design/icons";
import type { MenuProps, PaginationProps } from "antd";
import {
  Breadcrumb,
  Layout,
  Menu,
  theme,
  Button,
  Input,
  message,
  Pagination,
  Space,
  Typography,
} from "antd";
import axios from "axios";
import ProductModal from "../components/ProductModal";
import type { Product } from "../types/product";
import ProductTable from "../components/ProductTable";

const { Header, Content, Footer, Sider } = Layout;

type MenuItem = Required<MenuProps>["items"][number];

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[]
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
  } as MenuItem;
}

const items: MenuItem[] = [
  getItem("Dashboard", "1", <PieChartOutlined />),
  getItem("Products", "2", <InboxOutlined />),
];

export default function ProductsPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState<Product | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`/api/products`, {
        params: { page, limit, search },
      });

      const data = res.data.data || res.data;

      if (data.items) {
        setProducts(data.items);
        setTotal(data.total || 0);
      } else {
        const start = (page - 1) * limit;
        const end = start + limit;
        const paginated = data.slice(start, end);
        setProducts(paginated);
        setTotal(data.length);
      }
    } catch (err) {
      message.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  const fetchProductById = async (id: number) => {
    try {
      const res = await axios.get(`/api/products?product_id=${id}`);
      setSelectedProduct(res.data.data || res.data);
    } catch (err) {
      message.error("Failed to load product detail");
    }
  };

  useEffect(() => {
    const delay = setTimeout(fetchProducts, 300);
    return () => clearTimeout(delay);
  }, [search, page, limit]);

  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const onShowSizeChange: PaginationProps["onShowSizeChange"] = (
    current,
    pageSize
  ) => {
    setPage(current);
    setLimit(pageSize);
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
      >
        <div className="demo-logo-vertical text-center text-white font-bold py-4">
          <h1 className="text-2xl font-bold text-blue-600">
            {collapsed ? "SW" : "StockWise"}
          </h1>
        </div>
        <Menu
          theme="dark"
          defaultSelectedKeys={["2"]}
          mode="inline"
          items={items}
        />
      </Sider>

      <Layout>
        <Header style={{ padding: 0, background: colorBgContainer }}>
          <div className="px-3">
            <Space
              style={{
                width: "100%",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <h1 className="text-xl font-semibold px-4 py-4">
                Product Dashboard
              </h1>
              <Button
                type="primary"
                danger
                href="/login"
                icon={<LogoutOutlined />}
              >
                Log Out
              </Button>
            </Space>
          </div>
        </Header>

        <Content style={{ margin: "0 16px" }}>
          <Breadcrumb
            style={{ margin: "16px 0" }}
            items={[{ title: "Dashboard" }, { title: "Products" }]}
          />
          <div
            style={{
              padding: 24,
              minHeight: 360,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <Space
              style={{
                width: "100%",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <Typography.Title level={3}>Product Management</Typography.Title>
              <Button
                type="primary"
                onClick={() => {
                  setEditData(null);
                  setModalOpen(true);
                }}
                icon={<PlusCircleOutlined />}
              >
                Add Product
              </Button>
            </Space>

            <Input.Search
              placeholder="Search product..."
              allowClear
              style={{ width: 320, marginBottom: 16 }}
              onChange={(e) => setSearch(e.target.value)}
            />

            <ProductTable
              products={products}
              loading={loading}
              fetchProducts={fetchProducts}
              setEditData={setEditData}
              setModalOpen={setModalOpen}
            />

            <div style={{ marginTop: 20, textAlign: "right" }}>
              <div style={{ marginTop: 20, textAlign: "right" }}>
                <Pagination
                  showSizeChanger
                  current={page}
                  pageSize={limit}
                  total={total}

                  onShowSizeChange={(current, newSize) => {
                    setPage(current);
                    setLimit(newSize);
                  }}
                  showTotal={(total, range) =>
                    `${range[0]}-${range[1]} of ${total} products`
                  }
                />
              </div>
              ;
            </div>

            {/* Product Modal */}
            <ProductModal
              open={modalOpen}
              onCancel={() => setModalOpen(false)}
              onSuccess={() => {
                setModalOpen(false);
                fetchProducts();
              }}
              initialValues={editData}
            />
          </div>
        </Content>

        <Footer style={{ textAlign: "center" }}>
          ©{new Date().getFullYear()} Created by balyahmd
        </Footer>
      </Layout>
    </Layout>
  );
}
