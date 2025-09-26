import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {baseUrl} from '../../../env/enviroment';
import {ProductInterface} from '../../interfaces/product-interface';
import {delay, Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  index: number = 12;

  http = inject(HttpClient)
  url: string

  constructor() {
    this.url = baseUrl
  }


  getProducts(): Observable<ProductInterface[]> {
    return this.http.get<ProductInterface[]>(`${this.url}/`).pipe(delay(500))
  }

  deleteProduct(id: number): Observable<number> {
    return this.http.delete<number>(`${this.url}/${id}`).pipe(delay(500))
  }

  addProduct(): Observable<ProductInterface> {
    const formData = new FormData();
    formData.set("productId", this.index.toString())
    formData.set("productName", "ProductName" + this.index)
    formData.set("productDescription", "ProductName" + this.index)
    this.index++;
    return this.http.post<ProductInterface>(`${this.url}`, formData).pipe(delay(1000))
  }

  updateProduct(id:number): Observable<ProductInterface> {
    const formData = new FormData();
    formData.set("productId", id.toString())
    formData.set("productName", "Updated Product" + this.index)
    formData.set("productDescription", "Updated product" + this.index)
    return this.http.put<ProductInterface>(`${this.url}`, formData).pipe(delay(500))
  }


}
