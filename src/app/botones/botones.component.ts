import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-botones',
  standalone: true,
  templateUrl: './botones.component.html',
  styleUrls: ['./botones.component.scss']
})

export class BotonesComponent {
  @Output() send = new EventEmitter<string>();
  onClick(color: string) {this.send.emit(color);
  }
}
