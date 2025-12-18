import { Component, ElementRef, ViewChild } from '@angular/core';
import { CategoryService } from '../../../_services/category/category.service';
import { CompanyService } from '../../../_services/company/company.service';
import { Company } from '../../../models/company';
import { Category } from '../../../models/category';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Modal } from 'bootstrap';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './category-list.component.html',
  styleUrls: ['./category-list.component.css']
})
export class CategoryListComponent {
  @ViewChild('editCategoryModal') editCategoryModalRef!: ElementRef;
  @ViewChild('addCategoryModal') addCategoryModalRef!: ElementRef;

  companyDetails: Company | null = null;
  companyId: number = 0;
  categories: Category[] = [];
  selectedCategory: Category | null = null;
  newCategory: Category = { id: 0, categoryName: '', description: '', companyId: 0 };
  errorMessage: string = '';
  private editModalInstance: Modal | null = null;
  private addModalInstance: Modal | null = null;

  constructor(
    private companyService: CompanyService,
    private categoryService: CategoryService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const companyId = Number(this.route.snapshot.paramMap.get('companyId'));
    if (companyId) {
      this.companyId = companyId;
      this.fetchCategoriesByCompanyId(companyId);
    } else {
      this.fetchCategories();
    }
  }

  private fetchCategoriesByCompanyId(companyId: number): void {
    this.categoryService.getCategories(companyId).subscribe({
      next: (data) => (this.categories = data),
      error: (error) => {
        console.error('Error fetching categories for company', error);
        this.errorMessage = 'Failed to load categories for this company.';
      }
    });

    this.companyService.getCompanyDetails(companyId).subscribe({
      next: (company) => {
        this.companyDetails = company;
      },
      error: (error) => {
        console.error('Error fetching company details', error);
        this.errorMessage = 'Failed to load company details. Please try again.';
      },
    });
  }

  private fetchCategories(): void {
    this.companyService.getUserCompanyId().subscribe({
      next: (companyId) => {
        this.companyId = companyId;
        this.fetchCategoriesByCompanyId(companyId);
      },
      error: (error) => {
        console.error('Error fetching company ID', error);
        this.errorMessage = 'Could not retrieve company information. Please try again.';
      },
    });
  }

  onEditCategory(category: Category): void {
    this.selectedCategory = { ...category };
    if (this.editCategoryModalRef) {
      this.editModalInstance = new Modal(this.editCategoryModalRef.nativeElement, {});
      this.editModalInstance.show();
    }
  }

  closeEditModal(): void {
    this.editModalInstance?.hide();
    this.editModalInstance = null;
    this.selectedCategory = null;
  }

  openAddCategoryModal(): void {
    if (this.addCategoryModalRef) {
      this.addModalInstance = new Modal(this.addCategoryModalRef.nativeElement, {});
      this.addModalInstance.show();
    }
  }

  closeAddModal(): void {
    this.addModalInstance?.hide();
    this.addModalInstance = null;
  }

  onUpdateCategory(categoryName: string, description: string): void {
    if (!this.selectedCategory) return;
    this.selectedCategory = { ...this.selectedCategory, categoryName, description };

    this.categoryService.updateCategory(this.selectedCategory.id, this.selectedCategory).subscribe({
      next: (updatedCategory) => {
        const index = this.categories.findIndex(cat => cat.id === updatedCategory.id);
        if (index > -1) this.categories[index] = updatedCategory;

        this.closeEditModal();
        this.selectedCategory = null;
      },
      error: (error) => {
        console.error('Error updating category', error);
        this.errorMessage = 'Failed to update category. Please try again.';
      }
    });
  }

  onAddCategory(): void {
    if (this.companyDetails?.id) {
      const newCat = { ...this.newCategory, companyId: this.companyDetails.id };
      this.categoryService.addCategory(this.companyDetails.id, newCat).subscribe({
        next: (addedCategory) => {
          this.categories.push(addedCategory);
          this.newCategory = { id: 0, categoryName: '', description: '', companyId: 0 };
          this.closeAddModal();
        },
        error: (error) => {
          console.error('Error adding category', error);
          this.errorMessage = 'Failed to add category. Please try again.';
        }
      });
    } else {
      this.errorMessage = 'Company ID is missing. Cannot add category.';
    }
  }

  onDeleteCategory(categoryId: number): void {
    if (confirm('Are you sure you want to delete this category?')) {
      this.categoryService.deleteCategory(categoryId).subscribe({
        next: () => {
          this.categories = this.categories.filter(cat => cat.id !== categoryId);
        },
        error: (error) => {
          console.error('Error deleting category', error);
          this.errorMessage = 'Failed to delete category. Please try again.';
        }
      });
    }
  }
}
