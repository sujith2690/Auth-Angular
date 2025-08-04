import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  loginObj: any = {
    email: '',
    password: ''
  };
  constructor(private http: HttpClient, private router: Router) { }
  onLogin() {
    this.http.post('http://localhost:5000/login', this.loginObj).subscribe((res: any) => {
      console.log(res.token, '---------res')
      if (res.result) {
        alert("login Success")
        this.router.navigateByUrl('/dashboard')
        localStorage.setItem('LoginToken', res.token)
      } else {
        alert(res.message)
      }
    })
  }
}
