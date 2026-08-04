import { Component, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from './api.service';

@Component({selector:'app-root',imports:[FormsModule,CommonModule],templateUrl:'./app.html',styleUrl:'./app.css'})
export class App {
  api=inject(ApiService); token:string|null=null; user:any=null; mensaje=''; error=''; tab='inicio';
  login={correo:'',password:''}; register={nombre:'',correo:'',password:''}; vehicle:any={placa:'',marca:'',modelo:'',color:'',tipo:'Automovil'}; parking:any={nombre:'',direccion:'',capacidad:10,disponibles:10}; reservation:any={vehiculoId:'',parqueaderoId:'',fecha:''}; payment:any={reservaId:'',monto:0,metodo:'EFECTIVO'};
  vehicles:any[]=[]; parkings:any[]=[]; reservations:any[]=[]; payments:any[]=[]; sessions:any[]=[];
  get admin(){return this.user?.rol==='ADMIN';}
  loginUser(){this.error='';this.api.post<any>('/auth/login',this.login).subscribe({next:r=>{localStorage.setItem('token',r.token);localStorage.setItem('user',JSON.stringify(r.usuario));this.token=r.token;this.user=r.usuario;this.mensaje='Sesión iniciada';this.loadAll()},error:e=>this.error=e.error?.error||'No se pudo iniciar sesión'});}
  registerUser(){this.error='';this.api.post<any>('/auth/register',this.register).subscribe({next:r=>{this.mensaje='Usuario registrado. Ahora inicia sesión.';this.login.correo=this.register.correo;this.register={nombre:'',correo:'',password:''}},error:e=>this.error=e.error?.error||'No se pudo registrar'});}
  logout(){localStorage.clear();this.token=null;this.user=null;this.vehicles=[];this.parkings=[];this.reservations=[];this.payments=[];this.sessions=[];}
  loadAll(){this.loadVehicles();this.loadParkings();this.loadReservations();this.loadPayments();this.loadSessions();}
  loadVehicles(){this.api.get<any[]>('/vehiculos').subscribe({next:r=>this.vehicles=r,error:()=>{}})}
  loadParkings(){this.api.get<any[]>('/parqueaderos').subscribe({next:r=>this.parkings=r,error:()=>{}})}
  loadReservations(){this.api.get<any[]>('/reservas').subscribe({next:r=>this.reservations=r,error:()=>{}})}
  loadPayments(){this.api.get<any[]>('/pagos').subscribe({next:r=>this.payments=r,error:()=>{}})}
  loadSessions(){if(this.admin)this.api.get<any[]>('/estacionamientos').subscribe({next:r=>this.sessions=r,error:()=>{}})}
  addVehicle(){this.api.post('/vehiculos',this.vehicle).subscribe({next:()=>{this.mensaje='Vehículo guardado';this.vehicle={placa:'',marca:'',modelo:'',color:'',tipo:'Automovil'};this.loadVehicles()},error:e=>this.error=e.error?.error||'Error'});}
  deleteVehicle(id:number){this.api.delete('/vehiculos/'+id).subscribe({next:()=>this.loadVehicles(),error:e=>this.error=e.error?.error||'Error'});}
  addParking(){this.api.post('/parqueaderos',this.parking).subscribe({next:()=>{this.mensaje='Parqueadero creado';this.loadParkings()},error:e=>this.error=e.error?.error||'Error'});}
  addReservation(){this.api.post('/reservas',this.reservation).subscribe({next:()=>{this.mensaje='Reserva creada';this.loadReservations()},error:e=>this.error=e.error?.error||'Error'});}
  cancelReservation(id:number){this.api.patch('/reservas/'+id+'/cancelar').subscribe({next:()=>this.loadReservations(),error:e=>this.error=e.error?.error||'Error'});}
  pay(){this.api.post('/pagos',this.payment).subscribe({next:()=>{this.mensaje='Pago registrado';this.loadPayments();this.loadReservations()},error:e=>this.error=e.error?.error||'Error'});}
  addSession(){this.api.post('/estacionamientos',{parqueaderoId:this.reservation.parqueaderoId,vehiculoId:this.reservation.vehiculoId}).subscribe({next:()=>{this.mensaje='Entrada registrada';this.loadSessions();this.loadParkings()},error:e=>this.error=e.error?.error||'Error'});}
  exitSession(id:number){this.api.patch('/estacionamientos/'+id+'/salida').subscribe({next:()=>{this.mensaje='Salida registrada';this.loadSessions();this.loadParkings()},error:e=>this.error=e.error?.error||'Error'});}
  private platform=inject(PLATFORM_ID);
  constructor(){if(isPlatformBrowser(this.platform)){this.token=localStorage.getItem('token');this.user=JSON.parse(localStorage.getItem('user')||'null');if(this.token)this.loadAll();}}
}
