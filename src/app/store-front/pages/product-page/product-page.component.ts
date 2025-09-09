import { rxResource } from '@angular/core/rxjs-interop';
import { ProductsServices } from '@/products/services/products.service';
import { Component, inject, input, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductCarouselComponent } from "../../../products/components/product-carousel/product-carousel.component";

@Component({
  selector: 'app-product-page',
  imports: [ProductCarouselComponent],
  templateUrl: './product-page.component.html',
})
export class ProductPageComponent {

  activateRoute = inject(ActivatedRoute)
  productServices = inject(ProductsServices)
  constructor()
 {


}

productIdSlug = this.activateRoute.snapshot.params['idSlug'] ?? '';

 productResources = rxResource
   ({
     request: () => ({ idSlug: this.productIdSlug }),
     loader: ({request}) =>  {
       return this.productServices.getProductByIdSlug(request.idSlug)
     },
   });

}
