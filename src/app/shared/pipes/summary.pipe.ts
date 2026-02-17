import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'summary'
})
export class SummaryPipe implements PipeTransform {

  transform(value: string, limit : number = 50) : string {
    if(!value) return ''

    const words = value.split(' ');
    return words.slice(0,limit).join(' ') + '....'
  }

}
