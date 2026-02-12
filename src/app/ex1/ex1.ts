import { Component } from '@angular/core';

@Component({
  selector: 'app-ex1',
  imports: [],
  templateUrl: './ex1.html',
  styleUrl: './ex1.css',
})
export class Ex1 {
  curso = 'TSI'
  numero = 0

  incrementar() {
    if (this.numero < 10) {
      this.numero++
    }
  }

  decrementar() {
    if (this.numero > 0)
      this.numero-- 
  }
  
}
