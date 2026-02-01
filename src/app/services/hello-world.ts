import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HelloWorld {
  constructor( private client: HttpClient) { }

  private apiUrl = 'https://api.api-ninjas.com/v1/catshttps://catfact.ninja/breeds?limit=1';

  getHelloWorld(): Observable<any>{
    return this.client.get(this.apiUrl);
  }
}
