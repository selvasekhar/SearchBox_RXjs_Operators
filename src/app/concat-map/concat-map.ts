import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { concat, concatMap } from 'rxjs';

@Component({
  selector: 'app-concat-map',
  imports: [ReactiveFormsModule],
  templateUrl: './concat-map.html',
  styleUrl: './concat-map.css'
})
export class ConcatMap {

  searchcontrol : FormControl = new FormControl()

  constructor(private http:HttpClient){

    this.searchcontrol.valueChanges.pipe(
      concatMap((search:string)=> this.http.get('https://dummyjson.com/products/search?q=' + search))).subscribe((data:any)=>{
        console.log(data)
      })
    

  }

}
