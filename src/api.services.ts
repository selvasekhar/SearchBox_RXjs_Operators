import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiEndPoint = "https://dummyjson.com/products"
  constructor(private http:HttpClient) { }

  getAllSearchProducts(searchText:string){
    const url = `${this.apiEndPoint}/search?q=${searchText}`;
    return this.http.get<any>(url)
  }
}