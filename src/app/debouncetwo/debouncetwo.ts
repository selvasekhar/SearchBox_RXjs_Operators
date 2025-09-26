import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, filter, switchMap } from 'rxjs';
import { debounceservice } from './debouce.service';

@Component({
  selector: 'app-debouncetwo',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './debouncetwo.html',
  styleUrl: './debouncetwo.css',
})
export class Debouncetwo {
  searchcontrol: FormControl = new FormControl();
  datass: any;

  constructor(private service:debounceservice ) {
    this.searchcontrol.valueChanges
      .pipe(
        debounceTime(500),
        distinctUntilChanged(),
        filter((search:string)=> search.trim().length >3 ),
        switchMap((search: string) =>
          this.service.getdatas('' +search)
        )
      )
      .subscribe((data) => {
        console.log(data);
        this.datass = data
      });
  }
}
