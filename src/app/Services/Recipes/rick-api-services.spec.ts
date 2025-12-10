import { TestBed } from '@angular/core/testing';

import { RickApiServices } from './rick-api-services';

describe('RickApiServices', () => {
  let service: RickApiServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RickApiServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
