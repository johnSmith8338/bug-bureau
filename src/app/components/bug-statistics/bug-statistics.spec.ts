import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BugStatistics } from './bug-statistics';

describe('BugStatistics', () => {
  let component: BugStatistics;
  let fixture: ComponentFixture<BugStatistics>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BugStatistics],
    }).compileComponents();

    fixture = TestBed.createComponent(BugStatistics);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
