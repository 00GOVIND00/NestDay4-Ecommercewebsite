import { ChangeDetectorRef, Component } from '@angular/core';
import { Fakeapi } from '../../fakeapi';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-productdetaill',
  imports: [],
  templateUrl: './productdetaill.html',
  styleUrl: './productdetaill.css',
})
export class Productdetaill {
  uniqueItem: any;
  id: any;
  constructor(
    private uniqueId: Fakeapi,
    private cdr: ChangeDetectorRef,
    private route: ActivatedRoute,
  ) {}
  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id');

    this.uniqueId.singleProductsbyId(this.id).subscribe((res: any) => {
      this.uniqueItem = res;
      this.cdr.detectChanges();
    }); // ← closes subscribe
  }
}
