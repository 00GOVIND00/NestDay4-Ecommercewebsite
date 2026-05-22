import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { Contact } from './pages/contact/contact';
import { Productdetaill } from './pages/productdetaill/productdetaill';

export const routes: Routes = [
    {
        path:"", component: Home
    },
    {path: 'productdetaill/:id', component: Productdetaill},
    {
        path:"products", component: Products
    },
    {path:"contact", component: Contact}
];
