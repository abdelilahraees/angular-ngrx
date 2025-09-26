import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, concatMap, exhaustMap } from 'rxjs/operators';
import { of } from 'rxjs';
import {ProductService} from '../../services/product/product-service';
import {ProductsAPIActions} from './product.action';

@Injectable()
export class ProductEffects {
  private actions$ = inject(Actions);
  private productService = inject(ProductService);

  loadProducts$ = createEffect(() => this.actions$.pipe(
    ofType(ProductsAPIActions.loadProducts),
    exhaustMap(() => this.productService.getProducts().pipe(
      map(products => ProductsAPIActions.loadProductsSuccess({ products })),
      catchError(error => of(ProductsAPIActions.loadProductsFailure({ error: error.message })))
    ))
  ));

  addProduct$ = createEffect(() => this.actions$.pipe(
    ofType(ProductsAPIActions.addProduct),
    concatMap(action => this.productService.addProduct().pipe(
      map(product => ProductsAPIActions.addProductSuccess({ product })),
      catchError(error => of(ProductsAPIActions.addProductFailure({ error: error.message })))
    ))
  ));

  updateProduct$ = createEffect(() => this.actions$.pipe(
    ofType(ProductsAPIActions.updateProduct),
    concatMap(action => this.productService.updateProduct(4).pipe(
      map(product => ProductsAPIActions.updateProductSuccess({ product: { id: product.productId, changes: product } })),
      catchError(error => of(ProductsAPIActions.updateProductFailure({ error: error.message })))
    ))
  ));

  deleteProduct$ = createEffect(() => this.actions$.pipe(
    ofType(ProductsAPIActions.deleteProduct),
    concatMap(action => this.productService.deleteProduct(action.id).pipe(
      map(id => ProductsAPIActions.deleteProductSuccess({ id })),
      catchError(error => of(ProductsAPIActions.deleteProductFailure({ error: error.message })))
    ))
  ));
}
