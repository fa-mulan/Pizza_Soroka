import { Component } from '@angular/core';

@Component({
  selector: 'app-drinks',
  imports: [],
  templateUrl: './drinks.html',
  styleUrl: './drinks.css',
})
export class Drinks {
  arrayDrinks = [
    {
      id: 0,
      src: 'cocacola.jpg',
      name: 'Cola',
      price: '40 hrn'
    },
    {
      id: 1,
      src: 'cocacola.jpg',
      name: 'Name 1',
      price: '50 hrn'
    },
    {
      id: 2,
      src: 'cocacola.jpg',
      name: 'Name 2',
      price: '35 hrn'
    },
    {
      id: 3,
      src: 'cocacola.jpg',
      name: 'Name 3',
      price: '45 hrn'
    }
  ]
}
