"use client";
import { Modal, Form, Input, InputNumber, Button, message } from "antd";
import axios from "axios";
import { useState, useEffect } from "react";

export default function ProductModal({
  open,
  onCancel,
  onSuccess,
  initialValues,
}: any) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  // Saat modal dibuka, isi form dengan data lama (edit) atau reset (tambah)
  useEffect(() => {
    if (initialValues) form.setFieldsValue(initialValues);
    else form.resetFields();
  }, [initialValues, form]);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const values = await form.validateFields();

      if (initialValues?.product_id) {
       await axios.put(`/api/product?product_id=${initialValues.product_id}`, values)
        message.success("Product updated successfully");
      } else {
        // 🆕 TAMBAH PRODUK
        await axios.post("/api/product", values);
        message.success("Product created successfully");
      }

      onSuccess?.(); // refresh data di parent
      onCancel?.();  // tutup modal
    } catch (err: any) {
      console.error(err);
      message.error("Failed to save product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      onCancel={onCancel}
      title={initialValues ? "Edit Product" : "Add Product"}
      footer={null}
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="product_title"
          label="Title"
          rules={[{ required: true, message: "Please input product title" }]}
        >
          <Input />
        </Form.Item>

        <div className="flex gap-4">
          <Form.Item
            name="product_price"
            label="Price"
            rules={[{ required: true, message: "Please input product price" }]}
            style={{ flex: 1 }}
          >
            <InputNumber min={0} style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            name="product_category"
            label="Category"
            style={{ flex: 1 }}
          >
            <Input />
          </Form.Item>
        </div>

        <Form.Item name="product_image" label="Image URL">
          <Input />
        </Form.Item>

        <Form.Item name="product_description" label="Description">
          <Input.TextArea rows={3} />
        </Form.Item>

        <Button
          type="primary"
          block
          onClick={handleSubmit}
          loading={loading}
        >
          {initialValues ? "Update" : "Create"}
        </Button>
      </Form>
    </Modal>
  );
}
