import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-switch-map',
  imports: [ReactiveFormsModule],
  templateUrl: './switch-map.html',
  styleUrl: './switch-map.css'
})
export class SwitchMap {


  searchcontrol : FormControl = new FormControl()

  constructor(private http:HttpClient){
    // this.searchcontrol.valueChanges.subscribe((search:string)=>{
    //   this.http.get('https://dummyjson.com/products/search?q='+search).subscribe((data:any)=>{
    //     console.log(data)
    //   })
    // })

    this.searchcontrol.valueChanges.pipe(
      switchMap((search:string)=> this.http.get('https://dummyjson.com/products/search?q=' + search))).subscribe((data:any)=>{
        console.log(data)
      })
    
  }

}
