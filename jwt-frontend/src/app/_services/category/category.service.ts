import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { Category } from '../../models/category';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  constructor(private http: HttpClient) {}

  getCategories(companyId: number): Observable<Category[]> {
    return this.http.get<Category[]>(`${environment.apiUrl}/categories/company/${companyId}`);
  }

  getCategoryById(categoryId: number): Observable<Category> {
    return this.http.get<Category>(`${environment.apiUrl}/categories/${categoryId}`);
  }

  addCategory(companyId: number, category: Category): Observable<Category> {
    return this.http.post<Category>(`${environment.apiUrl}/categories/${companyId}`, category);
  }

  updateCategory(categoryId: number, category: Category): Observable<Category> {
    return this.http.put<Category>(`${environment.apiUrl}/categories/${categoryId}`, category);
  }

  deleteCategory(categoryId: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/categories/${categoryId}`);
  }
}
