import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-table',
  standalone: false,
  templateUrl: './table.html',
  styleUrl: './table.scss',
})
export class Table {

  @Input() config: any;

  @Output() em = new EventEmitter<any>();

  save(event: any) {
    console.log('Saving table data:', this.config.data);
    this.em.emit(this.config.data);
  }

}
