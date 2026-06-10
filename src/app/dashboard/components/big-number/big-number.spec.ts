import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BigNumber } from './big-number';

describe('BigNumber', () => {
  let component: BigNumber;
  let fixture: ComponentFixture<BigNumber>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BigNumber]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BigNumber);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
