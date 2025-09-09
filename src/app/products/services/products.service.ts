import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, of, tap } from 'rxjs';
import { Product, ProductsResponse } from '../interfaces/product.interface';
import { environment } from 'src/environments/environment.development';

const baseUrl = environment.baseUrl
interface Options {
  limit?: number;
  offset?: number;
  gender?: number
}

@Injectable({ providedIn: 'root' })
export class ProductsServices {

  private productsCache = new Map<string, ProductsResponse>();
  private productCache = new Map<string, Product>();
  private http = inject(HttpClient)
  getProducts(options: Options): Observable<ProductsResponse> {
    const { limit = 9, offset = 0, gender = '' } = options

    const key = `${limit}-${offset}-${gender}}`
    if (this.productsCache.has(key)) {
      return of(this.productsCache.get(key)!)
    }


    console.log('api products')
    return this.http.get<ProductsResponse>(`${baseUrl}/products`, {
      params: {
        limit: limit,
        offset: offset,
        gender: gender
      }
    })
      .pipe(
        tap((resp) => console.log(resp)),
        tap((resp) => this.productsCache.set(key,resp)))
  }


  getProductByIdSlug(id: string): Observable<Product> {

    if (this.productCache.has(id)) {
      return of(this.productCache.get(id)!)
    }
    console.log('api products')
    return this.http.get<Product>(`${baseUrl}/products/${id}`).pipe(
      tap((product) => this.productCache.set(id,product))
    )
    // .pipe(tap((resp) => console.log(resp)))
  }

}
