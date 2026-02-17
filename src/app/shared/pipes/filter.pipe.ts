import { Pipe, PipeTransform } from '@angular/core';
import { IPatient } from '../models/patient';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(value: IPatient[], searchValue : string ): IPatient[] {
    if(!value){
      return []
    }

    if(!searchValue){
      return value
    }

    return value.filter( p => {
       return  p.name.toLowerCase().includes(searchValue.toLocaleLowerCase()) ||
      p.disease.toLowerCase().includes(searchValue.toLocaleLowerCase()) 
    })
  }

}
