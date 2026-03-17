import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type OrderStatus = 'pending' | 'preparing' | 'out_for_delivery' | 'delivered';

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  email?: string;
  address: string;
  notes?: string;
}

export interface Order {
  id: string;
  items: OrderItem[];
  customer: CustomerDetails;
  totalPrice: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  estimatedDelivery: string;
}

interface OrderStore {
  orders: Order[];
  currentOrderId: string | null;
  createOrder: (items: OrderItem[], customer: CustomerDetails, totalPrice: number) => string;
  getOrder: (orderId: string) => Order | undefined;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  setCurrentOrderId: (orderId: string | null) => void;
  getAllOrders: () => Order[];
}

// Generate unique order ID
const generateOrderId = (): string => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `LSQ-${timestamp}-${random}`;
};

// Calculate estimated delivery time (30-45 minutes from now)
const calculateEstimatedDelivery = (): string => {
  const now = new Date();
  const deliveryTime = new Date(now.getTime() + 40 * 60000); // 40 minutes
  return deliveryTime.toISOString();
};

// Simulate order status progression
const simulateOrderProgress = (orderId: string, store: OrderStore) => {
  const statusProgression: { status: OrderStatus; delay: number }[] = [
    { status: 'preparing', delay: 10000 }, // 10 seconds for demo
    { status: 'out_for_delivery', delay: 20000 }, // 20 seconds
    { status: 'delivered', delay: 30000 }, // 30 seconds
  ];

  statusProgression.forEach(({ status, delay }) => {
    setTimeout(() => {
      const order = store.getOrder(orderId);
      if (order && order.status !== 'delivered') {
        store.updateOrderStatus(orderId, status);
      }
    }, delay);
  });
};

export const useOrderStore = create<OrderStore>()(
  persist(
    (set, get) => ({
      orders: [],
      currentOrderId: null,

      createOrder: (items, customer, totalPrice) => {
        const orderId = generateOrderId();
        const now = new Date().toISOString();

        const newOrder: Order = {
          id: orderId,
          items,
          customer,
          totalPrice,
          status: 'pending',
          createdAt: now,
          updatedAt: now,
          estimatedDelivery: calculateEstimatedDelivery(),
        };

        set((state) => ({
          orders: [newOrder, ...state.orders],
          currentOrderId: orderId,
        }));

        // Start simulating order progress (for demo purposes)
        setTimeout(() => {
          simulateOrderProgress(orderId, get());
        }, 5000);

        return orderId;
      },

      getOrder: (orderId) => {
        return get().orders.find((order) => order.id === orderId);
      },

      updateOrderStatus: (orderId, status) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId
              ? { ...order, status, updatedAt: new Date().toISOString() }
              : order
          ),
        }));
      },

      setCurrentOrderId: (orderId) => {
        set({ currentOrderId: orderId });
      },

      getAllOrders: () => {
        return get().orders;
      },
    }),
    {
      name: 'order-storage',
    }
  )
);

// Format price in PKR
export const formatPrice = (price: number): string => {
  return `Rs. ${price.toLocaleString('en-PK')}`;
};

// Format date
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-PK', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

// Format time only
export const formatTime = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-PK', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

// Get status info
export const getStatusInfo = (status: OrderStatus) => {
  const statusMap = {
    pending: {
      label: 'Pending',
      emoji: '🟡',
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500',
      description: 'Your order has been received',
    },
    preparing: {
      label: 'Preparing',
      emoji: '👨‍🍳',
      color: 'text-orange-500',
      bgColor: 'bg-orange-500',
      description: 'Our chefs are preparing your food',
    },
    out_for_delivery: {
      label: 'Out for Delivery',
      emoji: '🚚',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500',
      description: 'Your order is on its way',
    },
    delivered: {
      label: 'Delivered',
      emoji: '✅',
      color: 'text-green-500',
      bgColor: 'bg-green-500',
      description: 'Order delivered successfully',
    },
  };
  return statusMap[status];
};

// Get status step number (0-3)
export const getStatusStep = (status: OrderStatus): number => {
  const steps: OrderStatus[] = ['pending', 'preparing', 'out_for_delivery', 'delivered'];
  return steps.indexOf(status);
};
