import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stats',
  imports: [CommonModule],
  templateUrl: './stats.html',
  styleUrl: './stats.css'
})
export class Stats {
  cards = [
    { title: 'Total Revenue', value: 'R 84,254', change: '+12.5%', up: true, icon: '💰' },
    { title: 'Total Orders', value: '1,429', change: '+8.2%', up: true, icon: '📦' },
    { title: 'Total Customers', value: '3,842', change: '+3.1%', up: true, icon: '👥' },
    { title: 'Pending Orders', value: '23', change: '-5.4%', up: false, icon: '⏳' }
  ];
}