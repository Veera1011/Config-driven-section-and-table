import { Component, OnInit } from '@angular/core';
import mainconfig from '../config.json';

@Component({
  selector: 'app-m',
  standalone: false,
  templateUrl: './m.html',
  styleUrl: './m.scss',
})
export class M implements OnInit {

  config: any;

  ngOnInit(): void {
    this.config = mainconfig;
    console.log(this.config);

  }

  savee(ev: any) {
    console.log('Received data in Main:', ev);
    alert(JSON.stringify(ev, null, 2));
  }




}
