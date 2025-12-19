import { Component, ElementRef, ViewChild } from '@angular/core';
import { InventoryService } from '../../../_services/inventory/inventory.service';
import { CompanyService } from '../../../_services/company/company.service';
import { SupplierService } from '../../../_services/supplier/supplier.service';
import { Company } from '../../../models/company';
import { Inventory } from '../../../models/inventory';
import { Supplier } from '../../../models/supplier';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Modal } from 'bootstrap';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-inventory-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './inventory-list.component.html',
  styleUrl: './inventory-list.component.css'
})
export class InventoryListComponent {

  @ViewChild('editInventoryModal') editInventoryModalRef!: ElementRef;
  @ViewChild('addInventoryModal') addInventoryModalRef!: ElementRef;

  companyDetails: Company | null = null;
  inventories: Inventory[] = [];
  filteredInventories: Inventory[] = [];

  selectedInventory: Inventory | null = null;

  suppliers: Supplier[] = [];                 //  suppliers of company 
  selectedSupplierId: number | null = null;   // add inventory dropdown
  editSupplierId: number | null = null;       // edit inventory dropdown

  newInventory: Inventory = {
    id: 0,
    productName: '',
    description: '',
    qtyInStock: 0,
    price: 0
  };

  errorMessage = '';
  searchTerm = '';
  showOutOfStock = false;
  companyId = 0;

  private editModalInstance: Modal | null = null;
  private addModalInstance: Modal | null = null;

  constructor(
    private companyService: CompanyService,
    private supplierService: SupplierService,
    private inventoryService: InventoryService,
    private route: ActivatedRoute
  ) {}

  
  ngOnInit(): void {
    const companyId = Number(this.route.snapshot.paramMap.get('companyId'));
    if (companyId) {
      this.companyId = companyId;
      this.fetchInventoriesByCompanyId(companyId);
    } else {
      this.fetchInventories();
    }
  }

  
  private fetchInventoriesByCompanyId(companyId: number): void {
    console.log(companyId)
    this.inventoryService.getInventory(companyId).subscribe({
      next: (data) => {
        this.inventories = data;
        this.filteredInventories = [...data];
      },
      error: () => {
        this.errorMessage = 'Failed to load inventory details.';
      }
    });

    this.companyService.getCompanyDetails(companyId).subscribe({
      next: (company) => this.companyDetails = company
    });
  }

  private fetchInventories(): void {
    this.companyService.getUserCompanyId().subscribe({
      next: (companyId) => {
        this.companyId = companyId;
        this.fetchInventoriesByCompanyId(companyId);
      }
    });
  }

  
  private loadSuppliers(): void {
    this.supplierService.getSuppliersByCompany(this.companyId).subscribe({
      next: (data) => this.suppliers = data,
      error: () => this.errorMessage = 'Failed to load suppliers'
    });
  }

  
  openAddInventoryModal(): void {
    this.loadSuppliers();               // suppliers load on modal open
    this.selectedSupplierId = null;

    this.addModalInstance = new Modal(this.addInventoryModalRef.nativeElement);
    this.addModalInstance.show();
  }

  closeAddModal(): void {
    this.addModalInstance?.hide();
    this.addModalInstance = null;
  }

  onAddInventory(): void {
    if (!this.companyDetails?.id) {
      this.errorMessage = 'Company ID is missing.';
      return;
    }

    // matching from suppliers[] and taking matched object
    if (this.selectedSupplierId !== null) {
      const matchedSupplier = this.suppliers.find(
        s => s.id === this.selectedSupplierId
      );
      this.newInventory.supplier = matchedSupplier ?? undefined;
    } else {
      this.newInventory.supplier = undefined;
    }

    this.inventoryService
      .addInventory(this.companyDetails.id, this.newInventory)
      .subscribe({
        next: (addedInventory) => {
          this.inventories.push(addedInventory);
          this.filteredInventories = [...this.inventories];

          // reset form
          this.newInventory = {
            id: 0,
            productName: '',
            description: '',
            qtyInStock: 0,
            price: 0
          };
          this.selectedSupplierId = null;

          this.closeAddModal();
        },
        error: () => {
          this.errorMessage = 'Failed to add inventory.';
        }
      });
  }

 
  onEditInventory(inventory: Inventory): void {
    this.loadSuppliers();   // suppliers load

    this.selectedInventory = {
      ...inventory,
      supplier: inventory.supplier ?? undefined
    };

    this.editSupplierId = inventory.supplier?.id ?? null;

    this.editModalInstance = new Modal(this.editInventoryModalRef.nativeElement);
    this.editModalInstance.show();
  }

  closeEditModal(): void {
    this.editModalInstance?.hide();
    this.editModalInstance = null;
    this.selectedInventory = null;
  }

  onUpdateInventory(
    productName: string,
    description: string,
    qtyInStock: any,
    price: any
  ): void {
    if (!this.selectedInventory) return;

    this.selectedInventory = {
      ...this.selectedInventory,
      productName,
      description,
      qtyInStock: Number(qtyInStock),
      price: Number(price)
    };

    // matching from suppliers[] and taking matched object
    if (this.editSupplierId !== null) {
      const matchedSupplier = this.suppliers.find(
        s => s.id === this.editSupplierId
      );
      this.selectedInventory.supplier = matchedSupplier ?? undefined;
    } else {
      this.selectedInventory.supplier = undefined;
    }

    this.inventoryService
      .updateInventory(this.selectedInventory.id, this.selectedInventory)
      .subscribe({
        next: (updated) => {
          const index = this.inventories.findIndex(i => i.id === updated.id);
          if (index > -1) this.inventories[index] = updated;

          this.filteredInventories = [...this.inventories];
          this.closeEditModal();
        },
        error: () => {
          this.errorMessage = 'Failed to update inventory.';
        }
      });
  }

  
  onDeleteInventory(inventoryId: number): void {
    if (!confirm('Are you sure you want to delete this inventory?')) return;

    this.inventoryService.deleteInventory(inventoryId).subscribe({
      next: () => {
        this.inventories = this.inventories.filter(i => i.id !== inventoryId);
        this.filteredInventories = [...this.inventories];
      },
      error: () => {
        this.errorMessage = 'Failed to delete inventory.';
      }
    });
  }

 
  onSearchInventory(): void {
    if (this.searchTerm.trim()) {
      this.companyService.getUserCompanyId().subscribe(companyId => {
        this.inventoryService.searchInventoryByProductName(companyId, this.searchTerm)
          .subscribe(data => this.filteredInventories = data);
      });
    } else {
      this.fetchInventoriesByCompanyId(this.companyId);
    }
  }

  onToggleOutOfStock(): void {
    if (this.showOutOfStock) {
      this.companyService.getUserCompanyId().subscribe(companyId => {
        this.inventoryService.getOutOfStockInventory(companyId)
          .subscribe(data => this.filteredInventories = data);
      });
    } else {
      this.fetchInventoriesByCompanyId(this.companyId);
    }
  }
}
