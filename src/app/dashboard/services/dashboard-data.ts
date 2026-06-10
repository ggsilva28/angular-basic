import { Injectable } from '@angular/core';
import { IBigNumber } from '../types/dashboard.type';

@Injectable({
    providedIn: 'root',
})
export class DashboardData {
    getData(): IBigNumber[] {
        return [
            {
                bigNumber: 1,
                color: 'red',
            },
            {
                bigNumber: 2,
                color: 'blue',
            },
            {
                bigNumber: 3,
                color: 'gray',
            },
            {
                bigNumber: 4,
                color: 'green',
            },
        ];
    }
}
