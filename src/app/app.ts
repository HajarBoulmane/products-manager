import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class AppComponent implements OnInit {
  title: string = 'Product Manager Pro';
  products: any[] = [];
  keyword: string = '';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts() {
    this.productService.getProducts().subscribe({
      next: (data) => (this.products = data),
    });
  }

  handleDelete(p: any) {
    if (confirm('Are you sure?')) {
      this.productService.deleteProduct(p.id);
      this.getProducts();
    }
  }

  handleSearch() {
    this.productService.searchProducts(this.keyword).subscribe({
      next: (data) => (this.products = data),
    });
  }

  toggleSelection(p: any) {
    p.selected = !p.selected;
  }
}
