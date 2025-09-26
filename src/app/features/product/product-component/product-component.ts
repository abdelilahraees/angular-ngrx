import {Component, inject, OnInit} from '@angular/core';
import {ProductService} from '../../../core/services/product/product-service';
import {Observable} from 'rxjs';
import {ProductInterface} from '../../../core/interfaces/product-interface';
import {AsyncPipe, NgForOf, NgIf} from '@angular/common';
import {UserInterface} from '../../../core/interfaces/user-interface';
import {Store} from '@ngrx/store';
import {selectAllProducts, selectProductsLoading} from '../../../core/store/product/product.selector';
import {ProductsAPIActions} from '../../../core/store/product/product.action';

@Component({
  selector: 'app-product-component',
  imports: [
    AsyncPipe,
    NgForOf,
    NgIf
  ],
  templateUrl: './product-component.html',
  styleUrl: './product-component.css'
})
export class ProductComponent implements OnInit {
  productService = inject(ProductService)

  products$!: Observable<ProductInterface[]>


  private readonly store = inject(Store);

  products = this.store.selectSignal(selectAllProducts);
  loading = this.store.selectSignal(selectProductsLoading);

  ngOnInit(): void {
    this.store.dispatch(ProductsAPIActions.loadProducts());
  }

  deleteProduct(id: number | undefined) {
    if (id) {
     this.store.dispatch(ProductsAPIActions.deleteProduct({id:id}))
    }

  }


  addProduct() {
    const product: Omit<ProductInterface, 'id'> = {
      productId: 0,
      productName: 'Nouveau Produit',
      productDescription: 'Description...'
    };
    this.store.dispatch(ProductsAPIActions.addProduct({ product }));
  }

  updateProduct() {
    const product:ProductInterface={
      productId:2,
      productName:'1333',
      productDescription:'1pppp'
    }
    const updatedProduct = { ...product, productName: product.productName + ' (modifié)' };
    this.store.dispatch(ProductsAPIActions.updateProduct({ product: updatedProduct }));
  }

}
