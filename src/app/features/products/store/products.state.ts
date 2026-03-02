import { AppError } from '../models/error.model';
import { Product } from '../models/product.model';

const INITIAL_PAGE_SIZE = 5;
const INITIAL_CURRENT_PAGE = 1;

export interface ProductsState {
  products: Product[];
  loading: boolean;
  error: AppError | any;
  pageSize: number;
  currentPage: number;
  searchTerm: string;
}

export const initialState: ProductsState = {
  products: [],
  loading: false,
  error: null,
  pageSize: INITIAL_PAGE_SIZE,
  currentPage: INITIAL_CURRENT_PAGE,
  searchTerm: ''
};