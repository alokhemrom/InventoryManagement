import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Supplier } from '../../models/supplier';

@Injectable({ providedIn: 'root' })
export class SupplierService {

  constructor(private http: HttpClient) {}

  getSuppliersByCompany(companyId: number): Observable<Supplier[]> {
    return this.http.get<Supplier[]>(
      `${environment.apiUrl}/suppliers/${companyId}`
    );
  }

  getAllSuppliers(): Observable<Supplier[]> {
    return this.http.get<Supplier[]>(
      `${environment.apiUrl}/suppliers/getAll`
    );
  }

  addSupplier(companyId: number, supplier: Supplier): Observable<Supplier> {
    return this.http.post<Supplier>(
      `${environment.apiUrl}/suppliers/${companyId}`,
      supplier
    );
  }

  updateSupplier(supplierId: number, supplier: Supplier): Observable<Supplier> {
    return this.http.put<Supplier>(
      `${environment.apiUrl}/suppliers/${supplierId}`,
      supplier
    );
  }

  deleteSupplier(supplierId: number): Observable<void> {
    return this.http.delete<void>(
      `${environment.apiUrl}/suppliers/${supplierId}`
    );
  }
}
