import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { exhaustMap, Subject } from 'rxjs';

@Component({
  selector: 'app-exhaust-map',
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './exhaust-map.html',
  styleUrl: './exhaust-map.css',
})
export class ExhaustMap {
  searchControl: FormControl = new FormControl();

  loginClick$ = new Subject<void>();

  constructor(private http: HttpClient) {
    // this.searchControl.valueChanges
    //   .pipe(
    //     exhaustMap((search: string) =>
    //       this.http.get('https://dummyjson.com/products/search?q=' + search)
    //     )
    //   )
    //   .subscribe((data) => {
    //     console.log(data);
    //   });

    this.loginClick$ 
      .pipe(
        exhaustMap(() => {
          return this.http.get('https://jsonplaceholder.typicode.com/users');
        })
      )
      .subscribe((data: any) => {
        // debugger
        console.log("ddd");
      });
  }

  login() {
    this.loginClick$.next();
  }

  // this.http.get("https://jsonplaceholder.typicode.com/users").subscribe((data:any)=>{
  //   console.log(data)
  // })


}
