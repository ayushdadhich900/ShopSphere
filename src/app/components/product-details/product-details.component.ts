import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { WishlistService } from '../../services/wishlist.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {

  product!: Product;

  relatedProducts: Product[] = [];

  quantity = 1;

  loading = true;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private wishlistService: WishlistService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.productService.getProduct(id).subscribe(product => {

      this.product = product;

      this.loading = false;

      this.loadRelatedProducts(product.category);

    });

  }

  loadRelatedProducts(category: string) {

    this.productService.getRelatedProducts(category).subscribe(products => {

      this.relatedProducts = products.filter(
        p => p.id !== this.product.id
      );

    });

  }

  increaseQty() {
    this.quantity++;
  }

  decreaseQty() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addCart() {

    for (let i = 0; i < this.quantity; i++) {
      this.cartService.add(this.product);
    }

    alert('🛒 Added to Cart');

  }

  addWishlist() {

    this.wishlistService.add(this.product);

    alert('❤️ Added to Wishlist');

  }

  buyNow() {

    alert('Proceeding to Checkout...');

  }

}