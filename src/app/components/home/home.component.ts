import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';
import { WishlistService } from 'src/app/services/wishlist.service';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  products: Product[] = [];

  filteredProducts: Product[] = [];
  
  categories: string[] = [];
  
  searchText = '';
  
  selectedCategory = '';
  
  sortOption = '';

  loading = true;

  constructor(

    private productService:ProductService,
    
    private wishlistService:WishlistService,
    
    private cartService:CartService
    
    ){}

  ngOnInit(): void {

    this.loadProducts();

    this.loadCategories();
    
    

  }

  loadProducts(){

    this.productService.getProducts().subscribe({

      next:(data)=>{
        this.products = data;

        this.filteredProducts = [...data];
        
        this.loading = false;

      },

      error:()=>{

        this.loading=false;

      }

    });

  }

  loadCategories(){

    this.productService.getCategories().subscribe({

      next:(data)=>{

        this.categories=data;

      }

    });

  }

  filterProducts() {

    this.filteredProducts = this.products.filter(product => {
  
      const matchesSearch = product.title
        .toLowerCase()
        .includes(this.searchText.toLowerCase());
  
      const matchesCategory =
        !this.selectedCategory ||
        product.category === this.selectedCategory;
  
      return matchesSearch && matchesCategory;
  
    });
  
    this.sortProducts();
  
  }
  sortProducts() {

    switch(this.sortOption){
  
      case 'low':
  
        this.filteredProducts.sort(
          (a,b)=>a.price-b.price
        );
  
        break;
  
      case 'high':
  
        this.filteredProducts.sort(
          (a,b)=>b.price-a.price
        );
  
        break;
  
      case 'rating':
  
        this.filteredProducts.sort(
          (a,b)=>b.rating.rate-a.rating.rate
        );
  
        break;
  
    }
  
  }
  addWishlist(product:Product){

    this.wishlistService.add(product);
  
    alert('❤️ Added to Wishlist');
  
  }
  
  addCart(product:Product){
  
    this.cartService.add(product);
  
    alert('🛒 Added to Cart');
  
  }

}