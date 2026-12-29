import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BugBoard } from './bug-board';

describe('BugBoard', () => {
  let component: BugBoard;
  let fixture: ComponentFixture<BugBoard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BugBoard],
    }).compileComponents();

    fixture = TestBed.createComponent(BugBoard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
