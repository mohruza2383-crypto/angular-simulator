
import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, catchError, finalize, of, tap } from 'rxjs';

import { UserApiService } from './user-api.service';
import { LoaderService } from '../loader/loader.service';
import { MessageService } from '../../enums/message/message.service';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private userApi = inject(UserApiService);
  private loaderService = inject(LoaderService);
  private messageService = inject(MessageService);

  private usersSubject = new BehaviorSubject<any[]>([]);

  users$ = this.usersSubject.asObservable();

  setUsers(users: any[]): void {
    this.usersSubject.next(users);
  }

  getUsers(): Observable<any[]> {
    return this.users$;
  }

  loadUsers(): Observable<any[]> {
    this.loaderService.showLoader();

    return this.userApi.getUsers().pipe(
      tap((users) => this.setUsers(users)),

      catchError(() => {
        this.messageService.showError('Не удалось загрузить пользователей');
        return of([]);
      }),

      finalize(() => {
        this.loaderService.hideLoader();
      }),
    );
  }
}
