import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BugTable } from './bug-table';

describe('BugTable', () => {
  let component: BugTable;
  let fixture: ComponentFixture<BugTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BugTable],
    }).compileComponents();

    fixture = TestBed.createComponent(BugTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
