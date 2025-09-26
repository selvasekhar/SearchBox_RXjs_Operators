import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({
    providedIn:'root'
})

export class debounceservice{
    constructor(private http:HttpClient){

    }

    getdatas(query: string){
        return this.http.get('https://dummyjson.com/products?q=')
    }
}