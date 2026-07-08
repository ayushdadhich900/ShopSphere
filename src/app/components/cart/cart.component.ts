import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {

  cart: any[] = [];

  shipping = 50;

  gst = 18;

  coupon = '';

  discount = 0;

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.cart = this.cartService.getCart();
  }

  increase(item: any) {
    this.cartService.increase(item.id);
    this.loadCart();
  }

  decrease(item: any) {
    this.cartService.decrease(item.id);
    this.loadCart();
  }

  remove(item: any) {
    this.cartService.remove(item.id);
    this.loadCart();
  }

  get subtotal() {
    return this.cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  get tax() {
    return this.subtotal * this.gst / 100;
  }

  get total() {
    return this.subtotal + this.tax + this.shipping - this.discount;
  }

  applyCoupon() {

    if (this.coupon === 'SHOP10') {

      this.discount = this.subtotal * 0.10;

      alert('Coupon Applied');

    } else {

      alert('Invalid Coupon');

    }

  }

}
