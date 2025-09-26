import { HttpClient } from '@angular/common/http';
import { Component, Inject } from '@angular/core';
import { forkJoin, of } from 'rxjs';

@Component({
  selector: 'app-fork-join',
  standalone:true,
  imports: [],
  templateUrl: './fork-join.html',
  styleUrl: './fork-join.css',
})
export class ForkJoin {

  // http = Inject(HttpClient);

  statejoin = of(['MP', 'CM', 'SS', 'EE']);
  cityjoin = of(['MPswerwerew', 'CMswerwerew', 'SSswerwerew', 'EEwerewweer']);

  constructor(private http:HttpClient) {
    

    const userone$ = this.http.get("https://jsonplaceholder.typicode.com/posts");
    const usertwo$ = this.http.get("https://jsonplaceholder.typicode.com/photos");

    forkJoin([userone$, usertwo$]).subscribe((data:any) => {
      // debugger
      console.log('apiurl', data);
      
    });

    forkJoin([this.cityjoin, this.statejoin]).subscribe((data)=>{
      // debugger
      console.log(data)
    })

    //   this.cityjoin.subscribe((res)=>{
    //     console.log(res)
    //   })
    // }

    //  this.statejoin.subscribe((res)=>{
    //     console.log(res)
    //   })
    // }
  }
}
