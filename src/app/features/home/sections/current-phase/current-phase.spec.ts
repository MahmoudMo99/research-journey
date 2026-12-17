import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CurrentPhase } from './current-phase';

describe('CurrentPhase', () => {
  let component: CurrentPhase;
  let fixture: ComponentFixture<CurrentPhase>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CurrentPhase],
    }).compileComponents();

    fixture = TestBed.createComponent(CurrentPhase);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
