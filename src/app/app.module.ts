import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';

import { WeightConverterComponent } from './weight-converter/weight-converter.component';
import { MassConverterComponent } from './mass-converter/mass-converter.component';
import { AreaConverterComponent } from './area-converter/area-converter.component';
import { TimeConverterComponent } from './time-converter/time-converter.component';
import { LengthConverterComponent } from './length-converter/length-converter.component';
import { VolumeConverterComponent } from './volume-converter/volume-converter.component';
import { SpeedConverterComponent } from './speed-converter/speed-converter.component';
import { DataConverterComponent } from './data-converter/data-converter.component';

@NgModule({
  declarations: [
    AppComponent,
    WeightConverterComponent,
    MassConverterComponent,
    AreaConverterComponent,
    TimeConverterComponent,
    LengthConverterComponent,
    VolumeConverterComponent,
    SpeedConverterComponent,
    DataConverterComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule   
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}