import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { MasterService } from '../../services/master-service';
import { FormsModule } from '@angular/forms';
import { EnquiryModel } from '../../model/class/Enquiery.Model';
import { ICategory, IStatus } from '../../model/interface/Master.Model';
import { AsyncPipe } from '@angular/common';
import { Observable, Subscription } from 'rxjs';

@Component({
  selector: 'app-submit-enquiry',
  imports: [FormsModule,AsyncPipe],
  templateUrl: './submit-enquiry.html',
  styleUrl: './submit-enquiry.css',
})
export class SubmitEnquiry implements OnInit, OnDestroy{

  masterService  = inject(MasterService);
  // statusList:IStatus[] = [];
  // categoryList: ICategory[] = [];

  newEnquiryObj: EnquiryModel = new EnquiryModel();

  $statusList:Observable<IStatus[]> = new Observable<IStatus[]>();
  $categoryList:Observable<ICategory[]> = new Observable<ICategory[]>();

  subscription !: Subscription;

  constructor(){
    this.$statusList = this.masterService.getAllStatus();
    this.$categoryList = this.masterService.getAllCategory();
  }

  ngOnInit(): void {
    // this.getCategories();
    // this.getStatuses();
  }

  // getStatuses() {
  //   this.masterService.getAllStatus().subscribe( {
  //     next: (result:any) => {
  //       this.statusList = result.data;
  //     }
  //   });
  // }

  // getCategories() {
  //   this.masterService.getAllCategory().subscribe( {
  //     next: (result:any) => {
  //       this.categoryList = result.data;
  //     }
  //   });
  // }

  onSaveEnquiry() {
    this.newEnquiryObj.statusId = '1'; // Default status ID for 'New'
    this.subscription = this.masterService.saveNewEnquiry(this.newEnquiryObj).subscribe( {
      next: (result:any) => {
        alert('Enquiry submitted successfully!');
      },
      error: (error:any) => {
        alert('Error submitting enquiry. Please try again.');
      }
    });
  }

  ngOnDestroy(): void {
    if(this.subscription){
      this.subscription.unsubscribe();
    }
  }

}
