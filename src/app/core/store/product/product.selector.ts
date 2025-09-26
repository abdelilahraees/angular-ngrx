import { createFeatureSelector, createSelector } from '@ngrx/store';
import {productsAdapter, ProductState} from './product.reducer';

const { selectAll } = productsAdapter.getSelectors();

export const selectProductState = createFeatureSelector<ProductState>('products');

export const selectAllProducts = createSelector(selectProductState, selectAll);
export const selectProductsLoading = createSelector(selectProductState, (state) => state.loading);
export const selectProductsError = createSelector(selectProductState, (state) => state.error);
