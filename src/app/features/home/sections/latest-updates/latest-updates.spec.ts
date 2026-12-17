import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LatestUpdates } from './latest-updates';

describe('LatestUpdates', () => {
  let component: LatestUpdates;
  let fixture: ComponentFixture<LatestUpdates>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LatestUpdates],
    }).compileComponents();

    fixture = TestBed.createComponent(LatestUpdates);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
