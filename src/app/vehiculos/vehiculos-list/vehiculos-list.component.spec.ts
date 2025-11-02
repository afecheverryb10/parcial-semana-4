/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { VehiculosListComponent } from './vehiculos-list.component';
import { HttpClientModule } from '@angular/common/http';
import { VehiculoService } from '../vehiculo.service';
import { Vehiculo } from '../vehiculo';
import { faker } from '@faker-js/faker';

describe('VehiculosListComponent', () => {
  let component: VehiculosListComponent;
  let fixture: ComponentFixture<VehiculosListComponent>;
  let debug: DebugElement;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule],
      declarations: [ VehiculosListComponent ],
      providers: [ VehiculoService ]
    })
    .compileComponents();
  }));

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

  it('should correctly count vehiculos by brand', () => {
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
    component.vehiculos = [
      { ...vehiculo, marca: 'Renault' },
      { ...vehiculo, marca: 'Renault' },
      { ...vehiculo, marca: 'Renault' },
      { ...vehiculo, marca: 'Chevrolet' },
    ];

    const countByBrand = component.getVehiculosCountByMarca();

    expect(countByBrand?.find(item=> item?.marca === 'Renault')?.count).toBe(3);
    expect(countByBrand?.find(item=> item?.marca === 'Chevrolet')?.count).toBe(1);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
