import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private storageKey = 'cart';

  constructor() {}

  getCart() {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  }

  saveCart(cart: any[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(cart));
  }

  add(product: any) {

    let cart = this.getCart();

    const item = cart.find((p: any) => p.id === product.id);

    if (item) {
      item.quantity++;
    } else {
      cart.push({
        ...product,
        quantity: 1
      });
    }

    this.saveCart(cart);
  }

  increase(id: number) {

    const cart = this.getCart();

    const item = cart.find((p: any) => p.id === id);

    if (item) {

      item.quantity++;

      this.saveCart(cart);

    }

  }

  decrease(id: number) {

    let cart = this.getCart();

    const item = cart.find((p: any) => p.id === id);

    if (!item) return;

    item.quantity--;

    if (item.quantity <= 0) {

      cart = cart.filter((p: any) => p.id !== id);

    }

    this.saveCart(cart);

  }

  remove(id: number) {

    const cart = this.getCart().filter(
      (p: any) => p.id !== id
    );

    this.saveCart(cart);

  }

  clearCart() {

    localStorage.removeItem(this.storageKey);

  }

}