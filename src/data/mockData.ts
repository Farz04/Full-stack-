import { MenuItem, Order } from '../types';

export const mockMenuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Classic Burger',
    description: 'Juicy beef patty with lettuce, tomato, and special sauce',
    price: 12.99,
    category: 'Burgers',
    image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg',
    available: true
  },
  {
    id: '2',
    name: 'Margherita Pizza',
    description: 'Fresh mozzarella, basil, and tomato sauce on crispy crust',
    price: 15.99,
    category: 'Pizza',
    image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg',
    available: true
  },
  {
    id: '3',
    name: 'Caesar Salad',
    description: 'Crisp romaine lettuce with parmesan and caesar dressing',
    price: 9.99,
    category: 'Salads',
    image: 'https://images.pexels.com/photos/1059905/pexels-photo-1059905.jpeg',
    available: true
  },
  {
    id: '4',
    name: 'Chicken Wings',
    description: 'Spicy buffalo wings with blue cheese dip',
    price: 11.99,
    category: 'Appetizers',
    image: 'https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg',
    available: true
  },
  {
    id: '5',
    name: 'Fish Tacos',
    description: 'Grilled fish with cabbage slaw and lime crema',
    price: 13.99,
    category: 'Mexican',
    image: 'https://images.pexels.com/photos/2089717/pexels-photo-2089717.jpeg',
    available: true
  },
  {
    id: '6',
    name: 'Chocolate Cake',
    description: 'Rich chocolate cake with vanilla ice cream',
    price: 7.99,
    category: 'Desserts',
    image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg',
    available: true
  }
];

export const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    userId: 'user-1',
    items: [
      { ...mockMenuItems[0], quantity: 2 },
      { ...mockMenuItems[2], quantity: 1 }
    ],
    total: 35.97,
    status: 'preparing',
    orderDate: new Date().toISOString(),
    customerName: 'John Doe',
    customerPhone: '(555) 123-4567',
    customerAddress: '123 Main St, City, State 12345'
  },
  {
    id: 'ORD-002',
    userId: 'user-2',
    items: [
      { ...mockMenuItems[1], quantity: 1 },
      { ...mockMenuItems[3], quantity: 1 }
    ],
    total: 27.98,
    status: 'pending',
    orderDate: new Date(Date.now() - 3600000).toISOString(),
    customerName: 'Jane Smith',
    customerPhone: '(555) 987-6543',
    customerAddress: '456 Oak Ave, Town, State 67890'
  }
];