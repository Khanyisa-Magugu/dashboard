import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Stats } from './components/stats/stats';
import { Charts } from './components/charts/charts';
import { RecentOrders } from './components/recent-orders/recent-orders';

@Component({
  selector: 'app-root',
  imports: [Navbar, Stats, Charts, RecentOrders],
  template: `
    <app-navbar></app-navbar>
    <div class="dashboard-body">
      <app-stats></app-stats>
      <app-charts></app-charts>
      <app-recent-orders></app-recent-orders>
    </div>
  `,
  styles: [`
    .dashboard-body {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }
  `]
})
export class App {}