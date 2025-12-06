// dashboard.component.ts
import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  @ViewChild(BaseChartDirective) chart?: BaseChartDirective;

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  // Données pour le pie chart (ngx-charts)
  pieChartData = [
    { name: 'Voyages Confirmés', value: 120 },
    { name: 'Voyages En Attente', value: 80 },
    { name: 'Voyages Annulés', value: 40 }
  ];

  // Configuration Line Chart
  public lineChartData: ChartConfiguration['data'] = {
    datasets: [
      {
        data: [45, 52, 68, 75, 82, 95],
        label: 'Réservations',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderColor: 'rgb(59, 130, 246)',
        pointBackgroundColor: 'rgb(59, 130, 246)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(59, 130, 246)',
        fill: true,
        tension: 0.4
      }
    ],
    labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin']
  };

  public lineChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
      title: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Nombre de réservations'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Mois'
        }
      }
    }
  };

  public lineChartType: ChartType = 'line';

  // Configuration Doughnut Chart (Pie Chart)
  public doughnutChartData: ChartData<'doughnut'> = {
    labels: ['Voyages Confirmés', 'Voyages En Attente', 'Voyages Annulés'],
    datasets: [
      {
        data: [120, 80, 40],
        backgroundColor: [
          'rgb(34, 197, 94)',
          'rgb(251, 191, 36)',
          'rgb(239, 68, 68)'
        ],
        hoverBackgroundColor: [
          'rgb(22, 163, 74)',
          'rgb(245, 158, 11)',
          'rgb(220, 38, 38)'
        ],
        borderWidth: 2,
        borderColor: '#fff'
      }
    ]
  };

  public doughnutChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
        labels: {
          padding: 15,
          font: {
            size: 12
          }
        }
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            const label = context.label || '';
            const value = context.parsed || 0;
            const total = (context.dataset.data as number[]).reduce((a, b) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${label}: ${value} (${percentage}%)`;
          }
        }
      }
    }
  };

  public doughnutChartType: ChartType = 'doughnut';

  // Méthode de déconnexion
  logout() {
    localStorage.removeItem('access_token');
    this.router.navigate(['/login']);
  }

  // Navigation
  navigateTo(route: string) {
    this.router.navigate([route]);
  }

}
