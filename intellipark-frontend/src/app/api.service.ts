import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({providedIn:'root'})
export class ApiService {
  private http=inject(HttpClient); private base='http://localhost:3000/api';
  private headers(){const t=localStorage.getItem('token'); return t?new HttpHeaders({'Authorization':`Bearer ${t}` }):new HttpHeaders();}
  post<T>(path:string,body:any):Observable<T>{return this.http.post<T>(`${this.base}${path}`,body,{headers:this.headers()});}
  get<T>(path:string):Observable<T>{return this.http.get<T>(`${this.base}${path}`,{headers:this.headers()});}
  put<T>(path:string,body:any):Observable<T>{return this.http.put<T>(`${this.base}${path}`,body,{headers:this.headers()});}
  patch<T>(path:string,body:any={ }):Observable<T>{return this.http.patch<T>(`${this.base}${path}`,body,{headers:this.headers()});}
  delete<T>(path:string):Observable<T>{return this.http.delete<T>(`${this.base}${path}`,{headers:this.headers()});}
}
