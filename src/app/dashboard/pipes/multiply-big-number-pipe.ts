import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'multiplyBigNumber',
})
export class MultiplyBigNumberPipe implements PipeTransform {
    transform(value: number): number {
        return value % 2 === 0 ? value * 10 : value;
    }
}
