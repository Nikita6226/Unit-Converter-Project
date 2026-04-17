import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { WeightConverterComponent } from './weight-converter/weight-converter.component';
import { MassConverterComponent } from './mass-converter/mass-converter.component';
import { AreaConverterComponent } from './area-converter/area-converter.component';
import { TimeConverterComponent } from './time-converter/time-converter.component';
import { LengthConverterComponent } from './length-converter/length-converter.component';
import { VolumeConverterComponent } from './volume-converter/volume-converter.component';
import { SpeedConverterComponent } from './speed-converter/speed-converter.component';
import { DataConverterComponent } from './data-converter/data-converter.component';

const routes: Routes = [
  { path: '', redirectTo: 'weight', pathMatch: 'full' },
  { path: 'weight', component: WeightConverterComponent },
  { path: 'mass', component: MassConverterComponent },
  { path: 'area', component: AreaConverterComponent },
  { path: 'time', component: TimeConverterComponent },
  { path: 'length', component: LengthConverterComponent },
  { path: 'volume', component: VolumeConverterComponent },
  { path: 'speed', component: SpeedConverterComponent },
  { path: 'data', component: DataConverterComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
