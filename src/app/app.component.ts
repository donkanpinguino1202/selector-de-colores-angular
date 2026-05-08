import { Component } from '@angular/core';
import { PantallaCambioComponent } from './pantalla-cambio/pantalla-cambio.component';
import { BotonesComponent } from './botones/botones.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PantallaCambioComponent, BotonesComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {color: string = 'white';
  cambiarColor(colorNuevo: string) {this.color = colorNuevo;}
}