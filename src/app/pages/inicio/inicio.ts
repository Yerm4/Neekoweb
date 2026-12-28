import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio {
  protected readonly estadoBot = signal('off');

  actualizarBot(): void {
    if (this.estadoBot() === 'off') {
      this.estadoBot.set("on")
    } else {
      this.estadoBot.set("off")
    }
  }
}
