import { Component, OnInit } from '@angular/core';
import { IPatient } from '../../models/patient';
import { patients } from '../../consts/patient';

@Component({
  selector: 'app-filter',
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.scss']
})
export class FilterComponent implements OnInit {

  pArr : Array<IPatient> = patients
  searchedP : string = ''

  constructor() { }

  ngOnInit(): void {
  }

}
