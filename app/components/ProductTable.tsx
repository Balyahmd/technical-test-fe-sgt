"use client";

import React, { useState } from "react";
import { Table, Button, Space, Modal, message } from "antd";
import {
  EditOutlined,
  EyeOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import type { Product } from "../types/product";
import ProductCardDetail from "./ProductCardDetail";

interface ProductTableProps {
  products: Product[];
  loading: boolean;
  fetchProducts: () => void;
  setEditData: (data: Product) => void;
  setModalOpen: (open: boolean) => void;
}

export default function ProductTable({
  products,
  loading,
  fetchProducts,
  setEditData,
  setModalOpen,
}: ProductTableProps) {
  // State untuk detail modal
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Handle Edit
  function handleEdit(record: Product) {
    setEditData(record);
    setModalOpen(true);
  }

  // Handle Detail
  function handleDetail(record: Product) {
    setSelectedProduct(record);
    setDetailOpen(true);
  }

  // Handle Delete (simulasi tanpa API)
  function handleDelete(record: Product) {
    Modal.confirm({
      title: "Yakin ingin menghapus produk ini?",
      content: record.product_title,
      okText: "Ya, Hapus",
      cancelText: "Batal",
      okButtonProps: { danger: true },
      onOk() {
        message.success(`Produk "${record.product_title}" dihapus (simulasi)`);
        fetchProducts(); // refresh tabel
      },
    });
  }

  const columns = [
    {
      title: "No",
      key: "index",
      render: (_: any, __: any, index: number) => index + 1,
      width: 60,
    },
    {
      title: "Name",
      dataIndex: "product_title",
      key: "product_title",
    },
    {
      title: "Price",
      dataIndex: "product_price",
      key: "product_price",
      render: (price: number) => `Rp ${price.toLocaleString()}`,
    },
    {
      title: "Category",
      dataIndex: "product_category",
      key: "product_category",
    },
    {
      title: "Description",
      dataIndex: "product_description",
      key: "product_description",
    },
    {
      title: "Action",
      key: "action",
      render: (_: any, record: Product) => (
        <Space>
          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            Edit
          </Button>
          <Button
            icon={<EyeOutlined />}
            onClick={() => handleDetail(record)}
          >
            Detail
          </Button>
          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record)}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Table
        loading={loading}
        columns={columns}
        dataSource={products}
        rowKey="product_id"
        pagination={false}
      />

      {/* 🔹 Modal Detail */}
      <Modal
        open={detailOpen}
        footer={null}
        onCancel={() => setDetailOpen(false)}
        destroyOnClose
      >
        {selectedProduct && <ProductCardDetail product={selectedProduct} />}
      </Modal>
    </>
  );
}
