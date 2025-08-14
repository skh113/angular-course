import { Component } from '@angular/core';
import { DUMMY_USERS } from './dummy-users';

const getRandomItem = <T>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)];
};

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  selectedUser = getRandomItem(DUMMY_USERS);
}
