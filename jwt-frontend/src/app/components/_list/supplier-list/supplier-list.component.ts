import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Modal } from 'bootstrap';

import { SupplierService } from '../../../_services/supplier/supplier.service';
import { CompanyService } from '../../../_services/company/company.service';
import { Company } from '../../../models/company';
import { Supplier } from '../../../models/supplier';

@Component({
  selector: 'app-supplier-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './supplier-list.component.html',
  styleUrls: ['./supplier-list.component.css']
})
export class SupplierListComponent {

  @ViewChild('editSupplierModal') editSupplierModalRef!: ElementRef;
  @ViewChild('addSupplierModal') addSupplierModalRef!: ElementRef;

  companyDetails: Company | null = null;
  companyId: number = 0;

  suppliers: Supplier[] = [];
  selectedSupplier: Supplier | null = null;

  newSupplier: Supplier = {
    id: 0,
    supplierName: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: ''
  };

  errorMessage: string = '';

  private editModalInstance: Modal | null = null;
  private addModalInstance: Modal | null = null;

  constructor(
    private supplierService: SupplierService,
    private companyService: CompanyService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const companyId = Number(this.route.snapshot.paramMap.get('companyId'));
    if (companyId) {
      this.companyId = companyId;
      this.fetchSuppliersByCompanyId(companyId);
    } else {
      this.fetchSuppliersAll();
    }
  }

  /* ================= FETCH ================= */

  private fetchSuppliersByCompanyId(companyId: number): void {
    this.supplierService.getSuppliersByCompany(companyId).subscribe({
      next: (data) => (this.suppliers = data),
      error: (error) => {
        console.error('Error fetching suppliers', error);
        this.errorMessage = 'Failed to load suppliers for this company.';
      }
    });

    this.companyService.getCompanyDetails(companyId).subscribe({
      next: (company) => (this.companyDetails = company),
      error: () => {
        this.errorMessage = 'Failed to load company details.';
      }
    });
  }

  private fetchSuppliersAll(): void {
    this.supplierService.getAllSuppliers().subscribe({
      next: (data) => (this.suppliers = data),
      error: (error) => {
        console.error('Error fetching suppliers', error);
        this.errorMessage = 'Failed to load suppliers for this company.';
      }
    });

    
  }

  

  /* ================= ADD ================= */

  openAddSupplierModal(): void {
    this.addModalInstance = new Modal(this.addSupplierModalRef.nativeElement);
    this.addModalInstance.show();
  }

  closeAddSupplierModal(): void {
    this.addModalInstance?.hide();
    this.addModalInstance = null;
  }

  onAddSupplier(): void {
    if (!this.companyDetails?.id) {
      this.errorMessage = 'Company ID missing.';
      return;
    }

    this.supplierService
      .addSupplier(this.companyDetails.id, this.newSupplier)
      .subscribe({
        next: (supplier) => {
          this.suppliers.push(supplier);
          this.newSupplier = {
            id: 0,
            supplierName: '',
            contactPerson: '',
            email: '',
            phone: '',
            address: ''
          };
          this.closeAddSupplierModal();
        },
        error: () => {
          this.errorMessage = 'Failed to add supplier.';
        }
      });
  }

  /* ================= EDIT ================= */

  onEditSupplier(supplier: Supplier): void {
    this.selectedSupplier = { ...supplier };
    this.editModalInstance = new Modal(this.editSupplierModalRef.nativeElement);
    this.editModalInstance.show();
  }

  closeEditSupplierModal(): void {
    this.editModalInstance?.hide();
    this.editModalInstance = null;
    this.selectedSupplier = null;
  }

  onUpdateSupplier(): void {
    if (!this.selectedSupplier) return;

    this.supplierService
      .updateSupplier(this.selectedSupplier.id, this.selectedSupplier)
      .subscribe({
        next: (updatedSupplier) => {
          const index = this.suppliers.findIndex(
            s => s.id === updatedSupplier.id
          );
          if (index > -1) this.suppliers[index] = updatedSupplier;

          this.closeEditSupplierModal();
        },
        error: () => {
          this.errorMessage = 'Failed to update supplier.';
        }
      });
  }

  /* ================= DELETE ================= */

  onDeleteSupplier(supplierId: number): void {
    if (!confirm('Are you sure you want to delete this supplier?')) return;

    this.supplierService.deleteSupplier(supplierId).subscribe({
      next: () => {
        this.suppliers = this.suppliers.filter(s => s.id !== supplierId);
      },
      error: () => {
        this.errorMessage = 'Failed to delete supplier.';
      }
    });
  }
}
