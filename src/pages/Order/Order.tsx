import { useState, useEffect } from 'react';
import { SegmentedControl, Cell, Badge, Avatar, Button } from '@telegram-apps/telegram-ui';
import { SegmentedControlItem } from '@telegram-apps/telegram-ui/dist/components/Navigation/SegmentedControl/components/SegmentedControlItem/SegmentedControlItem';
import axios from 'axios';

interface Order {
  id: number;
  customerId: number;
  total: number;
  status: string;
  createdAt: string;
}

interface OrderItem {
  id: number;
  productId: number;
  quantity: number;
  subTotal: number;
}

const OrderManagement = () => {
  const [segment, setSegment] = useState('recent');
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);

  const SHOP_ID = 1;
  const AUTH_TOKEN = 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3MTkwNjU2NTUsImlhdCI6MTcxODk3OTI1NSwidXNlcl9pZCI6MTR9.284q2XP2Gh1mSowNF4ZilNfd-Rj7xJQout2Utvv3Xjs';

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`http://127.0.0.1:8888/order/getList/${SHOP_ID}`, {
        headers: { Authorization: AUTH_TOKEN },
      });
      setOrders(response.data.order);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
    setLoading(false);
  };

  const fetchOrderItems = async (orderId: number) => {
    setLoading(true);
    try {
      const response = await axios.get(`http://127.0.0.1:8888/order/getList/item/${orderId}`, {
        headers: { Authorization: AUTH_TOKEN },
      });
      setOrderItems(response.data.orderItems);
    } catch (error) {
      console.error('Error fetching order items:', error);
    }
    setLoading(false);
  };

  const handleSegmentChange = (segment: string) => {
    setSegment(segment);
    setSelectedOrder(null);
    setOrderItems([]);
  };

  const handleOrderClick = (order: Order) => {
    setSelectedOrder(order);
    fetchOrderItems(order.id);
  };

  const handleApproveOrder = async () => {
    if (!selectedOrder) {
      console.error('No order selected');
      return;
    }

    setLoading(true);
    try {
      await axios.patch(`http://127.0.0.1:8888/order/accept/${selectedOrder.id}`, {}, {
        headers: { Authorization: AUTH_TOKEN },
      });
      console.log(`Order ${selectedOrder.id} approved`);
      fetchOrders(); // Refresh the order list
    } catch (error) {
      console.error('Error approving order:', error);
    }
    setLoading(false);
    setSelectedOrder(null);
  };

  const handleRejectOrder = async () => {
    if (!selectedOrder) {
      console.error('No order selected');
      return;
    }

    setLoading(true);
    try {
      await axios.patch(`http://127.0.0.1:8888/order/reject/${selectedOrder.id}`, {}, {
        headers: { Authorization: AUTH_TOKEN },
      });
      console.log(`Order ${selectedOrder.id} rejected`);
      fetchOrders(); // Refresh the order list
    } catch (error) {
      console.error('Error rejecting order:', error);
    }
    setLoading(false);
    setSelectedOrder(null);
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <SegmentedControl>
        <SegmentedControlItem
          onClick={() => handleSegmentChange('recent')}
          selected={segment === 'recent'}
        >
          Recent
        </SegmentedControlItem>
        <SegmentedControlItem
          onClick={() => handleSegmentChange('inProcess')}
          selected={segment === 'inProcess'}
        >
          In Process
        </SegmentedControlItem>
        <SegmentedControlItem
          onClick={() => handleSegmentChange('completed')}
          selected={segment === 'completed'}
        >
          Completed
        </SegmentedControlItem>
      </SegmentedControl>

      <div>
        {orders
          .filter(order => {
            if (segment === 'recent') return order.status === '1';
            if (segment === 'inProcess') return order.status === '2';
            if (segment === 'completed') return order.status === '3';
            return false;
          })
          .map(order => (
            <Cell
              key={order.id}
              after={<Badge type="number">1</Badge>}
              before={<Avatar size={48} />}
              description={`Total: $${order.total}`}
              subhead={`Customer ID: ${order.customerId}`}
              subtitle={`Created at: ${new Date(order.createdAt).toLocaleString()}`}
              titleBadge={<Badge type="dot" />}
              onClick={() => handleOrderClick(order)}
            >
              {`Order #${order.id}`}
            </Cell>
          ))}
      </div>

      {selectedOrder && (
        <div className="order-details">
          <h3>Order Details</h3>
          <p><strong>Order ID:</strong> {selectedOrder.id}</p>
          <p><strong>Customer ID:</strong> {selectedOrder.customerId}</p>
          <p><strong>Total:</strong> ${selectedOrder.total}</p>
          <h4>Items</h4>
          {orderItems.map(item => (
            <Cell
              key={item.id}
              description={`Quantity: ${item.quantity}`}
              subhead={`Product ID: ${item.productId}`}
              subtitle={`Subtotal: $${item.subTotal}`}
            >
              {`Item #${item.id}`}
            </Cell>
          ))}
          <Button onClick={handleApproveOrder}>Confirm</Button>
          <Button onClick={handleRejectOrder}>Reject</Button>
        </div>
      )}
    </div>
  );
};

export default OrderManagement;
