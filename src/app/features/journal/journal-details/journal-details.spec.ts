import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JournalDetails } from './journal-details';

describe('JournalDetails', () => {
  let component: JournalDetails;
  let fixture: ComponentFixture<JournalDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JournalDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(JournalDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
