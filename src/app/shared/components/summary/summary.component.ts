import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-summary',
  templateUrl: './summary.component.html',
  styleUrls: ['./summary.component.scss']
})
export class SummaryComponent implements OnInit {

  title = 'Modern chemical research has advanced far beyond traditional laboratory reactions and now focuses heavily on understanding matter at the atomic and molecular level. Using techniques such as quantum chemistry, spectroscopy, and computational modeling, scientists can predict how molecules will behave before they are even synthesized. High-performance computers simulate complex chemical systems, helping researchers design new drugs, catalysts, and materials with greater accuracy. This approach reduces experimental costs and accelerates innovation, especially in fields like pharmaceutical chemistry and nanotechnology.'

  constructor() { }

  ngOnInit(): void {
  }

}
