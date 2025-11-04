import Link from "next/link";
import BannerHero from "@/public/Banner-Inventory-app.png";
import Image from "next/image";
import { Button, Card } from "antd";
import {
  CheckCircleOutlined,
  BarChartOutlined,
  CloudUploadOutlined,
} from "@ant-design/icons";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-blue-600">StockWise</h1>
        <div className="flex items-center gap-4">
          <a href="#features" className="text-gray-600 hover:text-blue-600">
            Features
          </a>
          <a href="#pricing" className="text-gray-600 hover:text-blue-600">
            Pricing
          </a>
          <Button type="primary" href="/login">
            Login
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-20">
        <div className="max-w-lg">
          <h2 className="text-4xl font-extrabold mb-4 leading-tight">
            Manage Your Inventory{" "}
            <span className="text-blue-600">Easily & Efficiently</span>
          </h2>
          <p className="text-gray-600 mb-6">
            Monitor, organize, and optimize your business inventory in one
            simple platform. No more running out of stock or overstocking.
          </p>
          <div className="flex gap-4">
            <Button type="primary" size="large" href="/products">
              Try for Free
            </Button>
            <Button size="large" href="/products">View Demo</Button>
          </div>
        </div>
        <Image
          src={BannerHero}
          alt="Inventory Dashboard"
          style={{ width: "auto", height: "auto" }}
          className="mt-10 md:mt-0"
        />
      </section>

      {/* Features Section */}
      <section id="features" className="px-8 md:px-20 py-16 bg-white">
        <h3 className="text-3xl font-bold text-center mb-12">
          Key Features
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="shadow-md text-center p-6">
            <BarChartOutlined className="text-blue-600 text-4xl mb-4" />
            <h4 className="text-xl font-semibold mb-2">Real-Time Reports</h4>
            <p className="text-gray-600">
              Track inventory, sales, and purchases instantly — no hassle.
            </p>
          </Card>

          <Card className="shadow-md text-center p-6">
            <CloudUploadOutlined className="text-blue-600 text-4xl mb-4" />
            <h4 className="text-xl font-semibold mb-2">
              Automatic Synchronization
            </h4>
            <p className="text-gray-600">
              All your data is securely stored in the cloud and accessible
              anytime, anywhere.
            </p>
          </Card>

          <Card className="shadow-md text-center p-6">
            <CheckCircleOutlined className="text-blue-600 text-4xl mb-4" />
            <h4 className="text-xl font-semibold mb-2">
              Easy Inventory Management
            </h4>
            <p className="text-gray-600">
              Add, update, and delete stock with just a few clicks.
            </p>
          </Card>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-blue-600 text-white text-center py-16 px-8">
        <h3 className="text-3xl font-bold mb-4">
          Ready to Boost Your Business Efficiency?
        </h3>
        <p className="text-lg mb-6">
          Start using StockWise today and experience the power of digital
          inventory management.
        </p>
        <Button
          type="default"
          size="large"
          href="/products"
          className="text-blue-600 font-semibold"
        >
          Get Started
        </Button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        <p>© 2025 StockWise. All rights reserved.</p>
      </footer>
    </main>
  );
}
