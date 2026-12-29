import { TestBed } from '@angular/core/testing';
import { BugStore } from './bug-store';

describe('BugStore', () => {
  let service: BugStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BugStore);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
