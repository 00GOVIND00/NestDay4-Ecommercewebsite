import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Fakeapi {
  constructor(private http: HttpClient) {}
  getFakeproducts() {
    return this.http.get('https://fakestoreapi.com/products');
  }

  singleProductsbyId(id: string) {
    return this.http.get(`https://fakestoreapi.com/products/${id}`);
  }
}
