import  { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { fetchProductPurchaseQuantity, fetchOrderQuantity, fetchCustomersQuantity } from '../../api/api'; // Import your API functions
import { useUserStore } from '../../store/userStore';
import { useShopStore } from '../../store/shopInfoStore';

export const AnalyticsPage = () => {
    const shopId = useShopStore((state) => state.shopId);
    const token = useUserStore((state) => state.userCredentials.accessToken);

    const [filter, setFilter] = useState('1'); // Default to 1 month
    const [productsData, setProductsData] = useState([]);
    const [orderCount, setOrderCount] = useState(0);
    const [customerCount, setCustomerCount] = useState(0);
    const [error, setError] = useState(null);

    // Updated COLORS array to use the theme colors
    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#FF8042', '#0088FE'];

    // Fetch data from the backend using custom API functions
    useEffect(() => {
        const fetchAnalyticsData = async () => {
            // Fetch products data
            const productsData = await fetchProductPurchaseQuantity(token, shopId);
            setProductsData(productsData.products);

            // Fetch order count
            const ordersData = await fetchOrderQuantity(token, shopId);
            setOrderCount(ordersData.count);

            // Fetch customer count
            const customersData = await fetchCustomersQuantity(token, shopId);
            setCustomerCount(customersData.count);
            setError(null);
        };

        fetchAnalyticsData();
    }, [shopId, token, filter]);

    // Example function to change the dataset based on the filter
    const handleFilterChange = (newFilter: any) => {
        setFilter(newFilter);
        // Fetch or update your data based on the filter if needed
    };

    return (
        <div className="bg-tg-bg min-h-screen p-6">
        <h1 className="text-3xl font-bold text-center mb-8 text-tg-text">Analytics Overview</h1>

        {error && (
            <div className="bg-red-500 text-white p-4 rounded mb-6">
            <p>Error: {error}</p>
            </div>
        )}

        <div className="flex justify-center mb-6">
            <button
            className={`px-4 py-2 mx-2 rounded ${
                filter === '1'
                ? 'bg-tg-button text-tg-button-text'
                : 'bg-white text-tg-link border border-tg-link'
            }`}
            onClick={() => handleFilterChange('1')}
            >
            1 Month
            </button>
            <button
            className={`px-4 py-2 mx-2 rounded ${
                filter === '3'
                ? 'bg-tg-button text-tg-button-text'
                : 'bg-white text-tg-link border border-tg-link'
            }`}
            onClick={() => handleFilterChange('3')}
            >
            3 Months
            </button>
            <button
            className={`px-4 py-2 mx-2 rounded ${
                filter === '6'
                ? 'bg-tg-button text-tg-button-text'
                : 'bg-white text-tg-link border border-tg-link'
            }`}
            onClick={() => handleFilterChange('6')}
            >
            6 Months
            </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-tg-section-bg rounded-lg shadow-md p-4">
            <h2 className="text-xl font-semibold mb-2 text-center text-tg-section-header-text">
                Customer Count
            </h2>
            <p className="text-3xl text-center text-tg-text">{customerCount}</p>
            </div>

            <div className="bg-tg-section-bg rounded-lg shadow-md p-4">
            <h2 className="text-xl font-semibold mb-2 text-center text-tg-section-header-text">
                Order Count
            </h2>
            <p className="text-3xl text-center text-tg-text">{orderCount}</p>
            </div>

            <div className="bg-tg-section-bg rounded-lg shadow-md p-4">
            <h2 className="text-xl font-semibold mb-2 text-center text-tg-section-header-text">
                Best Selling Products
            </h2>
            <PieChart width={250} height={400}>
                <Pie
                data={productsData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="purchaseQuantity"
                nameKey="name"
                label={(entry) => entry.name}
                >
                {productsData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
                </Pie>
                <Tooltip />
                <Legend />
            </PieChart>
            </div>
        </div>
        </div>
    );
};

