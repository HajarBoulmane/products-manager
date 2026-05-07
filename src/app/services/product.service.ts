import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products = [
    { id: 1, name: 'Computer', price: 1200, quantity: 5, selected: true },
    { id: 2, name: 'Printer', price: 300, quantity: 10, selected: false },
    { id: 3, name: 'Smart Phone', price: 800, quantity: 22, selected: true },
  ];

  constructor() {}

  public getProducts(): Observable<any[]> {
    return of(this.products);
  }

  public deleteProduct(id: number) {
    this.products = this.products.filter((p) => p.id !== id);
  }

  public searchProducts(keyword: string): Observable<any[]> {
    let result = this.products.filter((p) => p.name.toLowerCase().includes(keyword.toLowerCase()));
    return of(result);
  }
}
