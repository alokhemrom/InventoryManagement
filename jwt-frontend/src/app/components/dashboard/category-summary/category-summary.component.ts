import { Component } from '@angular/core';
import { InventoryService } from '../../../_services/inventory/inventory.service';
import { CategoryService } from '../../../_services/category/category.service';
import { CompanyService } from '../../../_services/company/company.service';
import { Category } from '../../../models/category';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

interface CategorySummary {
  category: Category;
  itemCount: number;
  totalValue: number;
}

@Component({
  selector: 'app-category-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category-summary.component.html',
  styleUrls: ['./category-summary.component.css']
})
export class CategorySummaryComponent {
  categorySummaries: CategorySummary[] = [];
  errorMessage: string = '';
  companyId: number = 0;
  totalInventoryValue: number = 0;
  totalItems: number = 0;

  constructor(
    private inventoryService: InventoryService,
    private categoryService: CategoryService,
    private companyService: CompanyService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const companyId = Number(this.route.snapshot.paramMap.get('companyId'));
    if (companyId) {
      this.companyId = companyId;
      this.generateCategorySummary(companyId);
    } else {
      this.companyService.getUserCompanyId().subscribe({
        next: (companyId) => {
          this.companyId = companyId;
          this.generateCategorySummary(companyId);
        },
        error: (error) => {
          console.error('Error fetching company ID', error);
          this.errorMessage = 'Could not retrieve company information. Please try again.';
        },
      });
    }
  }

  private generateCategorySummary(companyId: number): void {
    this.categoryService.getCategories(companyId).subscribe({
      next: (categories) => {
        this.categorySummaries = [];
        this.totalInventoryValue = 0;
        this.totalItems = 0;

        categories.forEach(category => {
          this.inventoryService.getInventoriesByCategory(companyId, category.id).subscribe({
            next: (inventories) => {
              const itemCount = inventories.length;
              const totalValue = inventories.reduce((sum, item) => sum + (item.price * item.qtyInStock), 0);

              this.categorySummaries.push({
                category,
                itemCount,
                totalValue
              });

              this.totalItems += itemCount;
              this.totalInventoryValue += totalValue;
            },
            error: (error) => {
              console.error('Error fetching inventory for category', error);
            }
          });
        });

        // Add uncategorized items
        this.inventoryService.getInventory(companyId).subscribe({
          next: (inventories) => {
            const uncategorizedItems = inventories.filter(inv => !inv.category);
            if (uncategorizedItems.length > 0) {
              const itemCount = uncategorizedItems.length;
              const totalValue = uncategorizedItems.reduce((sum, item) => sum + (item.price * item.qtyInStock), 0);

              this.categorySummaries.push({
                category: { id: 0, categoryName: 'Uncategorized', description: 'Items without a category', companyId },
                itemCount,
                totalValue
              });

              this.totalItems += itemCount;
              this.totalInventoryValue += totalValue;
            }
          },
          error: (error) => {
            console.error('Error fetching inventory', error);
          }
        });
      },
      error: (error) => {
        console.error('Error fetching categories', error);
        this.errorMessage = 'Failed to load category summary. Please try again.';
      }
    });
  }
}
