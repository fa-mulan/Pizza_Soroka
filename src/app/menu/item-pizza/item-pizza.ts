import { Component } from '@angular/core';

@Component({
  selector: 'app-item-pizza',
  imports: [],
  templateUrl: './item-pizza.html',
  styleUrl: './item-pizza.css',
})
export class ItemPizza {
  arrayPizzas = [
    {
      id: 0,
      src: 'pizzaSalami.jpg',
      name: 'Salami',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur.',
      price: '250 hrn'
    },
    {
      id: 1,
      src: 'pizzaSalami.jpg',
      name: 'Name 1',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur.',
      price: '240 hrn'
    },
    {
      id: 2,
      src: 'pizzaSalami.jpg',
      name: 'Name 2',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur.',
      price: '210 hrn'
    },
    {
      id: 3,
      src: 'pizzaSalami.jpg',
      name: 'Name 3',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur.',
      price: '310 hrn'
    },
    {
      id: 4,
      src: 'pizzaSalami.jpg',
      name: 'Name 4',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur.',
      price: '300 hrn'
    },
    {
      id: 5,
      src: 'pizzaSalami.jpg',
      name: 'Name 5',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur.',
      price: '290 hrn'
    },
    {
      id: 6,
      src: 'pizzaSalami.jpg',
      name: 'Name 6',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur.',
      price: '220 hrn'
    },
    {
      id: 7,
      src: 'pizzaSalami.jpg',
      name: 'Name 7',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur.',
      price: '235 hrn'
    },
    {
      id: 8,
      src: 'pizzaSalami.jpg',
      name: 'Name 8',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur.',
      price: '250 hrn'
    },
    {
      id: 9,
      src: 'pizzaSalami.jpg',
      name: 'Name 9',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur.',
      price: '210 hr'
    },
    {
      id: 10,
      src: 'pizzaSalami.jpg',
      name: 'Name 10',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur.',
      price: '270 hrn'
    },
    {
      id: 11,
      src: 'pizzaSalami.jpg',
      name: 'Name 11',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur.',
      price: '240 hrn'
    }
  ]

  arrayOrder = [{}]

  order(item: object) {
    this.arrayOrder.push(item)
    console.log(item);
    
  }


 
}
