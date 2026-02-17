import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'summary2'
})
export class Summary2Pipe implements PipeTransform {

  transform(value: string, limit : number = 30) {
    if(value.length === 0){
      return ''
    }
    return value.substring(0,limit) + '....'
  }

}
