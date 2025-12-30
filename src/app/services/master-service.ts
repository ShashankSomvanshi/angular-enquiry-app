import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { IApiResponseModel } from '../model/interface/Master.Model';

@Injectable({
  providedIn: 'root',
})
export class MasterService {

  constructor(private http: HttpClient) {}

  // getAllCategory(){
  //   return this.http.get('https://api.freeprojectapi.com/api/Enquiry/get-categories');
  // }
  getAllCategory(){
    return this.http.get<IApiResponseModel>('https://api.freeprojectapi.com/api/Enquiry/get-categories').pipe(
      map((response: IApiResponseModel) => response.data)
    );
  }

  getAllStatus(){
    return this.http.get<IApiResponseModel>('https://api.freeprojectapi.com/api/Enquiry/get-statuses').pipe(
      map((response: IApiResponseModel) => response.data)
    );
  }

  saveNewEnquiry(enquiryData: any){
    return this.http.post('https://api.freeprojectapi.com/api/Enquiry/create-enquiry', enquiryData);
  }

  getAllEnquiery(){
    return this.http.get('https://api.freeprojectapi.com/api/Enquiry/get-enquiries');
  }
}
