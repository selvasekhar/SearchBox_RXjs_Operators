import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
import { debounceservice } from '../debouncetwo/debouce.service';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-debouncing',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './debouncing.html',
  styleUrl: './debouncing.css'
})
export class Debouncing {

questionserch: FormControl = new FormControl()
  daatas: any;

constructor(private http:HttpClient, private service:debounceservice)

{
  this.questionserch.valueChanges.pipe(
    debounceTime(3000), distinctUntilChanged(),
    switchMap((query:string) => this.service.getdatas(query))
  ).subscribe((data:any)=>{
    this.daatas = data
  })
}


}
