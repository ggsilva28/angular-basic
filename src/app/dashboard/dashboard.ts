import { Component, inject, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';
import {BigNumber } from './components/big-number/big-number'
import { DashboardData } from './services/dashboard-data';
import { MultiplyBigNumberPipe } from './pipes/multiply-big-number-pipe';
import { IBigNumber } from './types/dashboard.type';

@Component({
  selector: 'app-dashboard',
  imports: [BigNumber],
  templateUrl: './dashboard.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
    private dashboardService = inject(DashboardData);

    bigNumbers = signal<IBigNumber[]>([])

    ngOnInit() {
        this.bigNumbers.set(this.dashboardService.getData())
    }
}
