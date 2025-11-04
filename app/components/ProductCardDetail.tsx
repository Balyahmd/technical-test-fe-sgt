"use client";

import React from "react";
import { Card, Typography, Tag } from "antd";
import type { Product } from "../types/product";
// import Image from "next/image";
import { CloseCircleOutlined } from "@ant-design/icons";

const { Title, Text, Paragraph } = Typography;

interface ProductDetailCardProps {
  product: Product;
  onClose?: () => void;
}

const ProductCardDetail: React.FC<ProductDetailCardProps> = ({
  product,
  onClose,
}) => {
  return (
    <div className="flex justify-center">
      <Card
        className="overflow-hidden w-full sm:w-[480px] bg-white transition-all duration-300"
      >
        <div className="relative w-full h-64 bg-gray-50">
          {/* {product.product_image ? (
            <Image
              src={product.product_image}
              alt={product.product_title}
              width={480}
              height={256}
              className="object-cover w-full h-full"
            />
          ) : (
            <div className="flex justify-center items-center h-full text-gray-400 italic">
              Tidak ada gambar
            </div>
          )} */}

          {onClose && (
            <button
              onClick={onClose}
              className="absolute top-3 right-3 bg-white/90 hover:bg-red-100 text-gray-700 hover:text-red-600 rounded-full p-2 shadow transition"
              aria-label="Close"
            >
             <CloseCircleOutlined/>
            </button>
          )}
        </div>
        <div className="p-6 space-y-5">
          <div>
            <Title
              level={4}
              className="m-0 text-gray-900 font-semibold tracking-wide"
            >
              {product.product_title}
            </Title>
            <Tag color="blue" className="mt-2">
              {product.product_category || "Uncategorized"}
            </Tag>
          </div>

          <div>
            <Text type="secondary" className="block text-sm">
              Harga
            </Text>
            <p className="text-emerald-600 font-bold text-xl">
              Rp {product.product_price.toLocaleString("id-ID")}
            </p>
          </div>

          <div>
            <Text type="secondary" className="block text-sm mb-1">
              Deskripsi
            </Text>
            <Paragraph className="text-gray-700 leading-relaxed">
              {product.product_description || "Tidak ada deskripsi produk."}
            </Paragraph>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ProductCardDetail;
