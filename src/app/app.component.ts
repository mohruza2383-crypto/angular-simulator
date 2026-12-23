import { MessageComponent } from './shared/message/message.component';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layout/header/header.component';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Color } from '../enums/Color';
import { FooterComponent } from './layout/footer/footer.component';
import { LocalStorageService } from './local-storage.service';
import { MessageType } from '../enums/MessageType';
import { MessageService } from './message.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule, FooterComponent, HeaderComponent, RouterOutlet, MessageComponent],
  templateUrl: './app.component.html',
  styleUrls: './app.component.scss',
})