import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-pantalla-cambio',
  standalone: true,
  templateUrl: './pantalla-cambio.component.html',
  styleUrls: ['./pantalla-cambio.component.scss']
})
export class PantallaCambioComponent {
  @Input() color: string = 'white';
}
