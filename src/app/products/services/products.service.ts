import { HttpClient, HttpHandlerFn } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { forkJoin, map, Observable, of, switchMap, tap } from 'rxjs';
import { Gender, Product, ProductsResponse } from '../interfaces/product.interface';
import { environment } from 'src/environments/environment.development';
import { User } from '@/auth/interfaces/user.interface';

const baseUrl = environment.baseUrl
interface Options {
  limit?: number;
  offset?: number;
  gender?: number
}
const emptyProduct: Product = {
  id: 'new',
  title: '',
  price: 0,
  description: '',
  slug: '',
  stock: 0,
  sizes: [],
  gender: Gender.Men,
  tags: [],
  images: [],
  user: {} as User
}

@Injectable({ providedIn: 'root' })
export class ProductsServices {
  private http = inject(HttpClient)

  private productsCache = new Map<string, ProductsResponse>();
  private productCache = new Map<string, Product>();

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
        tap((resp) => this.productsCache.set(key, resp)))
  }


  getProductByIdSlug(id: string): Observable<Product> {

    if (this.productCache.has(id)) {
      return of(this.productCache.get(id)!)
    }
    console.log('api products')
    return this.http.get<Product>(`${baseUrl}/products/${id}`).pipe(
      tap((product) => this.productCache.set(id, product))
    )
    // .pipe(tap((resp) => console.log(resp)))
  }

  getProductById(id: string): Observable<Product> {
    if (id === "new") {
      return of(emptyProduct)
    }
    if (this.productCache.has(id)) {
      return of(this.productCache.get(id)!)
    }
    console.log('api products')
    return this.http.get<Product>(`${baseUrl}/products/${id}`).pipe(
      tap((product) => this.productCache.set(id, product))
    )
  }

  updateProduct(id: string, productLike: Partial<Product>, imageFileList?: FileList): Observable<Product> {
    console.log('id', id)
    const currentImages = productLike.images ?? [];

    return this.uploadImages(imageFileList)
      .pipe(
        map(imageNames => ({
          ...productLike,
          images: [...currentImages, ...imageNames]
        })
        ),
        switchMap((updateProduct) => this.http.patch<Product>(`${baseUrl}/products/${id}`, updateProduct)
        ),
        tap((product) =>
          this.updateProductCache(product))

      )
    // return this.http.patch<Product>(`${baseUrl}/products/${id}`, productLike)
    //   .pipe(
    //     tap((product) => this.updateProductCache(product))
    //   )
  }

  createdProduct(productLike: Partial<Product>, imageFileList?: FileList): Observable<Product> {
    return this.http.post<Product>(`${baseUrl}/products`, productLike)
      .pipe(
        tap((product) => this.updateProductCache(product))
      )
  }

  updateProductCache(product: Product) {
    const productId = product.id

    this.productCache.set(productId, product)

    this.productsCache.forEach(productResponse => {
      productResponse.products = productResponse.products.map((currentProduct) =>
        currentProduct.id === productId ? product : currentProduct
      )
    })
    console.log('cache actualizado')
  }


  uploadImages(images?: FileList): Observable<string[]> {
    console.log(images)
    if (!images) return of([])
    const uploadObservables = Array.from(images).map((imageFile) => this.uploadImage(imageFile))

    return forkJoin(uploadObservables).pipe(
      tap((imageNames) => console.log({ imageNames }))
    )
  }

  uploadImage(imageFile: File): Observable<string> {

    const fromData = new FormData()
    fromData.append('file', imageFile)

    return this.http
      .post<{ fileName: string }>(`${baseUrl}/files/product`, fromData)
      .pipe(
        map((resp) => {console.log('resp.fileName',resp.fileName)
          return resp.fileName
        })
      )

  }


}
