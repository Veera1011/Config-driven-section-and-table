import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

export interface Data {
  [key: string]: any;
}

@Component({
  selector: 'app-section',
  standalone: false,
  templateUrl: './section.html',
  styleUrl: './section.scss',
})
export class Section implements OnInit {

  @Input() config: any;
  @Output() em = new EventEmitter<any>();

  data: Data = {};

  ngOnInit(): void {
    console.table(this.config.fields);



  }

  toggleSettings(field: any) {
    field.showSettings = !field.showSettings;
  }

  save(event: any) {
    if (this.config && this.config.fields) {

      this.config.fields.forEach((field: any) => {
        field.showSettings = false;
      });


      const missingFields = this.config.fields
        .filter((field: any) => field.mandatory && !this.data[field.name]);

      if (missingFields.length > 0) {
        const fieldNames = missingFields.map((f: any) => f.label).join(', ');
        alert(`Please fill the following mandatory fields: ${fieldNames}`);
        return;
      }
    }

    console.log('Saving section data:', this.data);
    this.em.emit(this.data);
  }


}
