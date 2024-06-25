import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SegmentedControl, Cell, Badge, Button , Spinner, Accordion, Headline } from '@telegram-apps/telegram-ui';
import { SegmentedControlItem } from '@telegram-apps/telegram-ui/dist/components/Navigation/SegmentedControl/components/SegmentedControlItem/SegmentedControlItem';
import { AccordionContent } from '@telegram-apps/telegram-ui/dist/components/Blocks/Accordion/components/AccordionContent/AccordionContent';
import { AccordionSummary } from '@telegram-apps/telegram-ui/dist/components/Blocks/Accordion/components/AccordionSummary/AccordionSummary';
import axios from 'axios';
import { fetchOrderList, fetchOrderItemsList } from '../../api';
import '@telegram-apps/telegram-ui/dist/styles.css';
import { BackButton } from '@twa-dev/sdk/react';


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
  const [selectedSegment, setSegment] = useState('recent');
  const [orders, setOrders] = useState<Order[]>([]);
  const [expandedOrderId, setExpandedOrderId] = useState<number | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();


  const SHOP_ID = 1;
  const AUTH_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3MTkzMTgxMzUsImlhdCI6MTcxOTIzMTczNSwidXNlcl9pZCI6MTl9.DvVcJcnIukFum5LxlzoQtkmVWYX6vg7xC6yMt-2BtTc';

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const data = await fetchOrderList(AUTH_TOKEN, SHOP_ID);
      setOrders(data.orders); // Updated to use "orders"
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
    setLoading(false);
  };

  const fetchOrderItems = async (orderId: number) => {
    setLoading(true);
    try {
      const data = await fetchOrderItemsList(AUTH_TOKEN, orderId);
      setOrderItems(data.orderItems);
    } catch (error) {
      console.error('Error fetching order items:', error);
    }
    setLoading(false);
  };

  const handleSegmentChange = (segment: string) => {
    setSegment(segment);
    setExpandedOrderId(null);
    setOrderItems([]);
  };

  const handleOrderClick = (order: Order) => {
    if (expandedOrderId === order.id) {
      setExpandedOrderId(null);
    } else {
      setExpandedOrderId(order.id);
      fetchOrderItems(order.id);
    }
  };

  const handleApproveOrder = async () => {
    if (!expandedOrderId) {
      console.error('No order selected');
      return;
    }

    setLoading(true);
    try {
      await axios.patch(`http://127.0.0.1:8888/order/accept/${expandedOrderId}`, {}, {
        headers: { Authorization: AUTH_TOKEN },
      });
      console.log(`Order ${expandedOrderId} approved`);
      fetchOrders(); // Refresh the order list
    } catch (error) {
      console.error('Error approving order:', error);
    }
    setLoading(false);
    setExpandedOrderId(null);
  };

  const handleRejectOrder = async () => {
    if (!expandedOrderId) {
      console.error('No order selected');
      return;
    }

    setLoading(true);
    try {
      await axios.patch(`http://127.0.0.1:8888/order/reject/${expandedOrderId}`, {}, {
        headers: { Authorization: AUTH_TOKEN },
      });
      console.log(`Order ${expandedOrderId} rejected`);
      fetchOrders(); // Refresh the order list
    } catch (error) {
      console.error('Error rejecting order:', error);
    }
    setLoading(false);
    setExpandedOrderId(null);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Spinner size="l" />
      </div>
    );
  }

  return (
    <div>
      <BackButton onClick={() => navigate('/')}/>
      <div style={{ margin: '0px 10px'}}>
      <SegmentedControl style={{ background : 'var(--tg-theme-bg-color)' }}>
        <SegmentedControlItem
          onClick={() => handleSegmentChange('recent')}
          selected={selectedSegment === 'recent' }
        >
          Recent
        </SegmentedControlItem>
        <SegmentedControlItem
          onClick={() => handleSegmentChange('inProcess')}
          selected={selectedSegment === 'inProcess'}
        >
          In Process
        </SegmentedControlItem>
        <SegmentedControlItem
          onClick={() => handleSegmentChange('completed')}
          selected={selectedSegment === 'completed'}
        >
          Completed
        </SegmentedControlItem>
      </SegmentedControl>

      <div>
        {orders
          .filter(order => {
            if (selectedSegment === 'recent') return order.status === 'pending';
            if (selectedSegment === 'inProcess') return order.status === 'inProcess';
            if (selectedSegment === 'completed') return order.status === 'completed';
            return false;
          })
          .map(order => (
            <Accordion
              key={order.id}
              expanded={expandedOrderId === order.id}
              onChange={() => handleOrderClick(order)}
            >
              <AccordionSummary>
                <Cell
                  after={`Total: $${order.total}`}
                  subhead={`Customer ID: ${order.customerId}`}
                  subtitle={`${new Date(order.createdAt).toLocaleString()}`}
                  titleBadge={<Badge type="dot" />}
                >
                  {`Order #${order.id}`}
                </Cell>
              </AccordionSummary>
              <AccordionContent>
                <div className="order-details">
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
                  <div className="order-info" style={{ margin: '10px' }}>
                  <Headline
                     weight="1"
                    >
                   User address 
                  </Headline>
                  </div>
                  <div className="button" style={{ display: 'flex', justifyContent: 'center' }}>
                  <Button size='s' onClick={handleApproveOrder} style={{ margin: '10px' }}>Confirm</Button>
                  <Button size='s' onClick={handleRejectOrder} style={{ margin: '10px' }}>Reject</Button>
                  </div>
                </div>
              </AccordionContent>
            </Accordion>
          ))}
      </div>
    </div>
    </div>
    
  );
};

export default OrderManagement;
