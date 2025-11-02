/* tslint:disable:no-unused-variable */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { VehiculosListComponent } from './vehiculos-list.component';
import { VehiculoService } from '../vehiculo.service';
import { Vehiculo } from '../vehiculo';
import { faker } from '@faker-js/faker';

describe('VehiculosListComponent', () => {
  let component: VehiculosListComponent;
  let fixture: ComponentFixture<VehiculosListComponent>;
  let debug: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ VehiculosListComponent ],
      providers: [ VehiculoService ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VehiculosListComponent);
    component = fixture.componentInstance;
    for(let i = 0; i < 3; i++) {
      const vehiculo = new Vehiculo(              
        faker.number.int(),
        faker.lorem.sentence(),
        faker.lorem.sentence(),        
        faker.lorem.sentence(),       
        faker.number.int(),
        faker.number.int(),       
        faker.lorem.sentence(),        
        faker.lorem.sentence(),
      );
      component.vehiculos.push(vehiculo);
    }

    fixture.detectChanges();    
    debug = fixture.debugElement;
  });

  it('should have a thead and 3 tbody tr', () => {
		const thead = debug.query(By.css('table thead'));
		expect(thead).toBeTruthy(); 

		const tbodyRows = debug.queryAll(By.css('table tbody tr'));
		expect(tbodyRows.length).toBe(3); 
	});

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
