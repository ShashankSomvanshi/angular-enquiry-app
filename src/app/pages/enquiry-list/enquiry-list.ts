import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { MasterService } from '../../services/master-service';
import { Subscription } from 'rxjs';
import { IEnquiry } from '../../model/interface/Master.Model';

@Component({
  selector: 'app-enquiry-list',
  imports: [],
  templateUrl: './enquiry-list.html',
  styleUrl: './enquiry-list.css',
})
export class EnquiryList implements OnInit,OnDestroy {

  enquiryList: IEnquiry []=[];
  subcription !: Subscription;

  masterSr = inject(MasterService);

  ngOnInit(): void {
    this.getAllEnquiery();
  }

  getAllEnquiery(){
    this.masterSr.getAllEnquiery().subscribe({
      next : (result:any)=>{
        this.enquiryList = result.data;
      }
    })
  }

  ngOnDestroy(): void {
    this.subcription.unsubscribe();
  }
}
