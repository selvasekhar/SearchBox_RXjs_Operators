import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { mergeMap } from 'rxjs';

@Component({
  selector: 'app-merge-map',
  imports: [ReactiveFormsModule],
  templateUrl: './merge-map.html',
  styleUrl: './merge-map.css'
})
export class MergeMap {

  searchcontrol : FormControl = new FormControl()

  constructor(private http:HttpClient){

    this.searchcontrol.valueChanges.pipe(
      mergeMap((search:string)=> this.http.get('https://dummyjson.com/products/search?q=' + search))).subscribe((data)=>{
        console.log(data)
      }
    )
  }

}
