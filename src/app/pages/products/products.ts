import { ChangeDetectorRef, Component } from '@angular/core';
import { Productcards } from "../../components/productcards/productcards";
import { Fakeapi } from '../../fakeapi';

@Component({
  selector: 'app-products',
  imports: [Productcards],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  data:any[]= [];

constructor(private api:Fakeapi, private cdr: ChangeDetectorRef){}
ngOnInit(){
  this.api.getFakeproducts().subscribe((res:any)=>{
    this.data = res;
    this.cdr.detectChanges()
  })
}
}
