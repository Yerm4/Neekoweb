import { TestBed } from '@angular/core/testing';
import { Comandos } from './comandos';

describe('Comandos', () => {
  let service: Comandos;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Comandos);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
