import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { User } from './user.model';
import { UsersService } from './users.service';

describe('UsersService', () => {
  it('loads every user', () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const controller = TestBed.inject(HttpTestingController);
    let result: User[] | undefined;

    TestBed.inject(UsersService)
      .getAll()
      .subscribe((users) => (result = users));
    controller.expectOne('/api/users').flush([]);

    expect(result).toEqual([]);
    controller.verify();
  });
});
