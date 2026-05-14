import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recent-orders',
  imports: [CommonModule],
  templateUrl: './recent-orders.html',
  styleUrl: './recent-orders.css'
})
export class RecentOrders {
  orders = [
    { id: '#1001', customer: 'Khanyisa Magugu', product: 'Wireless Headphones', amount: 'R1299.99', status: 'Delivered' },
    { id: '#1002', customer: 'Thabo Nkosi', product: 'Running Shoes', amount: 'R899.99', status: 'Pending' },
    { id: '#1003', customer: 'Sipho Dlamini', product: 'Smart Watch', amount: 'R2499.99', status: 'Processing' },
    { id: '#1004', customer: 'Nomsa Zulu', product: 'Laptop Stand', amount: 'R549.99', status: 'Delivered' },
    { id: '#1005', customer: 'Bongani Mokoena', product: 'Bluetooth Speaker', amount: 'R799.99', status: 'Cancelled' }
  ];

  getStatusClass(status: string) {
    switch(status) {
      case 'Delivered': return 'delivered';
      case 'Pending': return 'pending';
      case 'Processing': return 'processing';
      case 'Cancelled': return 'cancelled';
      default: return '';
    }
  }
}