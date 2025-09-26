import {createActionGroup, emptyProps, props} from '@ngrx/store';
import {ProductInterface} from '../../interfaces/product-interface';
import {Update} from '@ngrx/entity';

export const ProductsAPIActions=createActionGroup({
  source:"Product",
  events:{
    'Load Products': emptyProps(),
    'Load Products Success': props<{ products: ProductInterface[] }>(),
    'Load Products Failure': props<{ error: string }>(),

    'Add Product': props<{ product: ProductInterface }>(),
    'Add Product Success': props<{ product: ProductInterface }>(),
    'Add Product Failure': props<{ error: string }>(),

    'Update Product': props<{ product: ProductInterface }>(),
    'Update Product Success': props<{ product: Update<ProductInterface> }>(),
    'Update Product Failure': props<{ error: string }>(),

    'Delete Product': props<{ id: number }>(),
    'Delete Product Success': props<{ id: number }>(),
    'Delete Product Failure': props<{ error: string }>(),
  }
})
