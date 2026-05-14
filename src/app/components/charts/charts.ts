import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-charts',
  imports: [],
  templateUrl: './charts.html',
  styleUrl: './charts.css'
})
export class Charts implements AfterViewInit {
  @ViewChild('revenueChart') revenueChart!: ElementRef;
  @ViewChild('categoryChart') categoryChart!: ElementRef;

  ngAfterViewInit() {
    this.buildRevenueChart();
    this.buildCategoryChart();
  }

  buildRevenueChart() {
    new Chart(this.revenueChart.nativeElement, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
          label: 'Revenue (R)',
          data: [12000, 19000, 15000, 25000, 22000, 30000, 28000, 35000, 32000, 40000, 38000, 45000],
          borderColor: '#4f46e5',
          backgroundColor: 'rgba(79, 70, 229, 0.1)',
          fill: true,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true } }
      }
    });
  }

  buildCategoryChart() {
    new Chart(this.categoryChart.nativeElement, {
      type: 'doughnut',
      data: {
        labels: ['Electronics', 'Sports', 'Clothing', 'Food', 'Other'],
        datasets: [{
          data: [35, 25, 20, 12, 8],
          backgroundColor: ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ef4444']
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { position: 'bottom' } }
      }
    });
  }
}