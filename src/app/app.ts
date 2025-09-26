import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { debounceTime, Subject, switchMap } from 'rxjs';
import { ApiService } from '../api.services';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('NGRX_Operator');

  searchText:string='';
  productsData:any[] = [];
  searchSubject:Subject<string> = new Subject();
  constructor(private api:ApiService){
    this.searchproduct()
  }

  ngOnInit(){
    this.searchSubject.pipe(
      debounceTime(500),switchMap((searchData:string)=>{
        return this.api.getAllSearchProducts(searchData)
      })
    ).subscribe((data:any)=>{
      this.productsData=data.products;
    }
  )
  }

  searchproduct(){
      this.searchSubject.next(this.searchText)
      // this.api.getAllSearchProducts(this.searchText).subscribe((res=>{
      //   this.productsData = res.products;
      //   console.log(res)
      // }))
  }
}
