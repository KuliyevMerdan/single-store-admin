import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SegmentedControl, Cell, Badge, Button, Spinner, Accordion, Headline } from '@telegram-apps/telegram-ui';
import { SegmentedControlItem } from '@telegram-apps/telegram-ui/dist/components/Navigation/SegmentedControl/components/SegmentedControlItem/SegmentedControlItem';
import { AccordionContent } from '@telegram-apps/telegram-ui/dist/components/Blocks/Accordion/components/AccordionContent/AccordionContent';
import { AccordionSummary } from '@telegram-apps/telegram-ui/dist/components/Blocks/Accordion/components/AccordionSummary/AccordionSummary';
import '@telegram-apps/telegram-ui/dist/styles.css';
import { BackButton } from '@twa-dev/sdk/react';
import { useUserStore } from '../../store/userStore';
import { useOrdersStore } from '../../store/orderStore';
import { Order } from '../../types/Order'; // Ensure types are imported
import { useShopStore } from '../../store/shopInfoStore';

const OrderManagement: React.FC = () => {
  const navigate = useNavigate();
  const token = useUserStore((state) => state.userCredentials.accessToken);
  const shopId = useShopStore((state) => state.shopId);
  const {
    selectedSegment,
    orders,
    expandedOrderId,
    orderItems,
    loading,
    setSegment,
    setExpandedOrderId,
    fetchOrders,
    fetchOrderItems,
    handleApproveOrder,
    handleRejectOrder
  } = useOrdersStore();

  useEffect(() => {
    console.log(orders)
    fetchOrders(token, shopId);
  }, [fetchOrders, token]);

  const handleSegmentChange = (segment: string) => {
    setSegment(segment);
    setExpandedOrderId(null);
  };

  const handleOrderClick = (order: Order) => {
    if (expandedOrderId === order.id) {
      setExpandedOrderId(null);
    } else {
      setExpandedOrderId(order.id);
      fetchOrderItems(token, order.id);
    }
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
      <BackButton onClick={() => navigate('/dashboard')} />
      <div style={{ margin: '0px 10px' }}>
        <SegmentedControl style={{ background: 'var(--tg-theme-bg-color)' }}>
          <SegmentedControlItem
            onClick={() => handleSegmentChange('recent')}
            selected={selectedSegment === 'recent'}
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
              if (selectedSegment === 'recent') return order.status === 'Pending';
              if (selectedSegment === 'inProcess') return order.status === 'Accepted';
              if (selectedSegment === 'inProcess') return order.status === 'Rejected';
              if (selectedSegment === 'completed') return order.status === 'Canceled';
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
                    className='cell'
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
                        className='cell'
                        key={item.id}
                        description={`Quantity: ${item.quantity}`}
                        subhead={`Product ID: ${item.productId}`}
                        subtitle={`Subtotal: $${item.subTotal}`}
                      >
                        {`Item #${item.id}`}
                      </Cell>
                    ))}
                    <div className="order-info" style={{ margin: '10px' }}>
                      <Headline weight="1">
                        User address
                      </Headline>
                    </div>
                    {selectedSegment === 'recent' && (
                      <div className="button" style={{ display: 'flex', justifyContent: 'center' }}>
                        <Button size='s' onClick={() => handleApproveOrder(token)} style={{ margin: '10px' }}>Confirm</Button>
                        <Button size='s' mode='bezeled' onClick={() => handleRejectOrder(token)} style={{ margin: '10px' }}>Reject</Button>
                      </div>
                    )}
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
