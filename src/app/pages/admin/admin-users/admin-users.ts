import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  templateUrl: './admin-users.html',
  styleUrls: ['./admin-users.css']
})
export class AdminUsersComponent {
  users = [
    { id: 1, nom: 'Ahmed Benali', email: 'ahmed@ma', role: 'admin', actif: true  },
    { id: 2, nom: 'Sara Alami',   email: 'sara@ma',  role: 'user',  actif: true  },
    { id: 3, nom: 'Omar Tazi',    email: 'omar@ma',  role: 'user',  actif: false },
  ];
}