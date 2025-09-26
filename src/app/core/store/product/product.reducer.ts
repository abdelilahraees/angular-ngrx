import {createEntityAdapter, EntityAdapter, EntityState} from '@ngrx/entity';
import {ProductInterface} from '../../interfaces/product-interface';
import {createReducer, on} from '@ngrx/store';
import {ProductsAPIActions} from './product.action';

export interface ProductState extends EntityState<ProductInterface> {
  loading: boolean;
  error: string | null;
}

export const productsAdapter: EntityAdapter<ProductInterface> = createEntityAdapter<ProductInterface>(
  {
    selectId: (product: ProductInterface) => product.productId,
  }
);

export const initialState: ProductState = productsAdapter.getInitialState({
  loading: false,
  error: null,
});
export const productsReducer = createReducer(
  initialState,
  on(ProductsAPIActions.loadProducts, ProductsAPIActions.addProduct, ProductsAPIActions.updateProduct, ProductsAPIActions.deleteProduct,
    (state) => ({...state, loading: true})
  ),

  on(ProductsAPIActions.loadProductsSuccess, (state, {products}) =>
    productsAdapter.setAll(products, {...state, loading: false})
  ),

  on(ProductsAPIActions.addProductSuccess, (state, {product}) =>
    productsAdapter.addOne(product, {...state, loading: false})
  ),

  on(ProductsAPIActions.updateProductSuccess, (state, {product}) =>
    productsAdapter.updateOne(product, {...state, loading: false})
  ),

  on(ProductsAPIActions.deleteProductSuccess, (state, {id}) =>
    productsAdapter.removeOne(id, {...state, loading: false})
  ),

  on(ProductsAPIActions.loadProductsFailure, ProductsAPIActions.addProductFailure, ProductsAPIActions.updateProductFailure, ProductsAPIActions.deleteProductFailure,
    (state, {error}) => ({...state, error, loading: false})
  )
);
