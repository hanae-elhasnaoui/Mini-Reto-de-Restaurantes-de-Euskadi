import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RestauranteLista } from './restaurante-lista';

describe('RestauranteLista', () => {
  let component: RestauranteLista;
  let fixture: ComponentFixture<RestauranteLista>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RestauranteLista],
    }).compileComponents();

    fixture = TestBed.createComponent(RestauranteLista);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
