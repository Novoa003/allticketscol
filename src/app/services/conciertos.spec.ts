import { TestBed } from '@angular/core/testing';

import { Conciertos } from './conciertos';

describe('Conciertos', () => {
  let service: Conciertos;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Conciertos);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
