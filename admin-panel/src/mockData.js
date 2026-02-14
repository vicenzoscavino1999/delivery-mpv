export const mockOrders = [
    { id: 'ORD-001', customer: 'Juan Perez', status: 'created', total: 25.50, items: 2, date: '2023-10-25 10:30' },
    { id: 'ORD-002', customer: 'Maria Garcia', status: 'preparing', total: 45.00, items: 4, date: '2023-10-25 10:45' },
    { id: 'ORD-003', customer: 'Carlos Ruiz', status: 'en_route', total: 12.00, items: 1, courier: 'Repartidor 1', date: '2023-10-25 11:00' },
    { id: 'ORD-004', customer: 'Ana Lopez', status: 'delivered', total: 30.20, items: 3, courier: 'Repartidor 2', date: '2023-10-25 09:15' },
];

export const mockCouriers = [
    { id: 'COU-001', name: 'Repartidor 1', status: 'online', location: { lat: -12.1, lng: -77.0 } },
    { id: 'COU-002', name: 'Repartidor 2', status: 'offline', location: { lat: -12.2, lng: -77.1 } },
    { id: 'COU-003', name: 'Repartidor 3', status: 'online', location: { lat: -12.15, lng: -77.05 } },
];

export const statusColors = {
    created: 'bg-blue-100 text-blue-800',
    preparing: 'bg-yellow-100 text-yellow-800',
    ready: 'bg-orange-100 text-orange-800',
    assigned: 'bg-purple-100 text-purple-800',
    picked_up: 'bg-indigo-100 text-indigo-800',
    en_route: 'bg-teal-100 text-teal-800',
    delivered: 'bg-green-100 text-green-800',
    canceled: 'bg-red-100 text-red-800',
};
