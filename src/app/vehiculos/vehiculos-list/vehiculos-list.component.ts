import { Component, OnInit } from '@angular/core';
import { Vehiculo } from '../vehiculo';
import { VehiculoService } from '../vehiculo.service';

@Component({
  selector: 'app-vehiculos-list',
  templateUrl: './vehiculos-list.component.html',
  styleUrls: ['./vehiculos-list.component.css']
})
export class VehiculosListComponent implements OnInit {
  vehiculos: Array<Vehiculo> = [];
  constructor(private vehiculoService: VehiculoService) { }

  getVehiculos(): void {
    this.vehiculoService.getVehiculos().subscribe((vehiculos) => {
      this.vehiculos = vehiculos;
    });
  }
  getVehiculosCountByMarca(): { marca: string; count: number }[] {
    const countByMarca = this.vehiculos.reduce((acc, vehiculo) => {
      acc[vehiculo.marca] = (acc[vehiculo.marca] || 0) + 1;
      return acc;
    }, {} as { [marca: string]: number });

    // Convertimos el objeto resultante en un arreglo
    return Object.entries(countByMarca).map(([marca, count]) => ({
      marca,
      count,
    }));
  }

  ngOnInit() {
    this.getVehiculos();
  }
}
