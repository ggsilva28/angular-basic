import { Component, input } from '@angular/core';
import { IBigNumber } from '../../types/dashboard.type';
import { Highlight } from '../../directives/highlight';
import { MultiplyBigNumberPipe } from '../../pipes/multiply-big-number-pipe';

@Component({
  selector: 'app-big-number',
  imports: [Highlight, MultiplyBigNumberPipe],
  templateUrl: './big-number.html',
  styleUrl: './big-number.scss',
})
export class BigNumber {
  number = input.required<IBigNumber>();
}
