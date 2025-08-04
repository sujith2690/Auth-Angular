import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  users: any[] = []
  constructor(private http: HttpClient) {
    this.loadUser()
  }
  loadUser() {
    this.http.get("http://localhost:5000/user/63ce2884619987f71e268d07").subscribe((res: any) => {
      console.log(res, '--------------res')
      this.users = res.data
    })
  }

}
