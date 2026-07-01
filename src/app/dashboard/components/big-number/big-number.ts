import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { IBigNumber } from '../../types/dashboard.type';
import { MultiplyBigNumberPipe } from '../../pipes/multiply-big-number-pipe';

@Component({
  selector: 'app-big-number',
  imports: [MultiplyBigNumberPipe],
  templateUrl: './big-number.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './big-number.scss',
})
export class BigNumber {
  number = input.required<IBigNumber>();
}
