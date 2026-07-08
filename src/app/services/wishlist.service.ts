import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {

  private key = 'wishlist';

  getWishlist(){

    return JSON.parse(localStorage.getItem(this.key) || '[]');

  }

  add(product:any){

    let items = this.getWishlist();

    if(!items.find((p:any)=>p.id===product.id)){

      items.push(product);

      localStorage.setItem(this.key,JSON.stringify(items));

    }

  }

  remove(id:number){

    let items=this.getWishlist();

    items=items.filter((p:any)=>p.id!==id);

    localStorage.setItem(this.key,JSON.stringify(items));

  }

}