import { ProductCardComponent } from '@/products/components/product-card/product-card.component';
import { ProductsServices } from '@/products/services/products.service';
import { PaginationComponent } from '@/shared/components/pagination/pagination.component';
import { PaginationService } from '@/shared/components/pagination/pagination.service';
import { Component, inject } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';

//import { ProductCardComponent } from "../../../products/components/product-card/product-card.component";

@Component({
  selector: 'app-home-page',
  imports: [ProductCardComponent, PaginationComponent],
  templateUrl: './home-page.component.html',
})
export class HomePageComponent {
  productsServices = inject(ProductsServices)
  paginationService = inject(PaginationService)

  productsResources = rxResource
    ({
      request: () => ({page: this.paginationService.currentPage() -1}),
      loader: ({ request }) => {
        return this.productsServices.getProducts({offset: request.page * 9})
      },
    });
}
