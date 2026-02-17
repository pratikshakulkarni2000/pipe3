import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { FilterPipe } from './shared/pipes/filter.pipe';
import { SummaryPipe } from './shared/pipes/summary.pipe';
import { Summary2Pipe } from './shared/pipes/summary2.pipe';
import { SummaryComponent } from './shared/components/summary/summary.component';
import { FilterComponent } from './shared/components/filter/filter.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    FilterPipe,
    SummaryPipe,
    Summary2Pipe,
    SummaryComponent,
    FilterComponent
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
