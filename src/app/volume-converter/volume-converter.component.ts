import { Component } from '@angular/core';

@Component({
  selector: 'app-volume-converter',
  templateUrl: './volume-converter.component.html'
})
export class VolumeConverterComponent {

  value = 0;
  fromUnit = 'liter';
  toUnit = 'milliliter';
  result = 0;

  // Base Unit: Liter
  units: Record<string, number> = {
    liter: 1,
    milliliter: 0.001,
    cubic_meter: 1000,
    cubic_centimeter: 0.001,
    gallon: 3.78541,
    quart: 0.946353,
    pint: 0.473176,
    cup: 0.24
  };

  convert(): void {
    const valueInLiters = this.value * this.units[this.fromUnit];
    this.result = valueInLiters / this.units[this.toUnit];
  }
  swapUnits(): void {
  const temp = this.fromUnit;
  this.fromUnit = this.toUnit;
  this.toUnit = temp;

  // Optional: auto-convert after swap
  this.convert();
}
}