import { ProductTableComponent } from '@/products/components/product-table/product-table.component';
import { ProductsServices } from '@/products/services/products.service';
import { PaginationService } from '@/shared/components/pagination/pagination.service';
import { Component, effect, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { PaginationComponent } from "@/shared/components/pagination/pagination.component";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products-admin-page',
  imports: [ProductTableComponent, PaginationComponent, RouterLink],
  templateUrl: './products-admin-page.component.html',
})
export class ProductsAdminPageComponent {

  productsServices = inject(ProductsServices)
  paginationService = inject(PaginationService)
  productsPerPage = signal(10)

  productsResources = rxResource
    ({
      request: () => (
        {
          page: this.paginationService.currentPage() -1
          ,limit: this.productsPerPage()
        }),
      loader: ({ request }) => {
        return this.productsServices.getProducts(
          {
            offset: request.page * 9,
            limit: request.limit
          })
      },
    });

 }
