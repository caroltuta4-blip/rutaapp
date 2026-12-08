import { TestBed } from '@angular/core/testing';
import { Rutapp } from './rutapp';

describe('Rutapp', () => {
  let service: Rutapp;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Rutapp);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
