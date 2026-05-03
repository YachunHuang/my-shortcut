import { CUSTOM_ELEMENTS_SCHEMA, Component, OnInit } from '@angular/core';
import { CdkDragEnd, CdkDragStart, DragDropModule } from '@angular/cdk/drag-drop';
import { HttpClient, HttpClientModule } from '@angular/common/http';

import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { register } from 'swiper/element/bundle';

register();
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HttpClientModule, CommonModule, DragDropModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppComponent implements OnInit {
  isInternalIp = false;
  isDragging = false;
  currentYear = new Date().getFullYear();
  blogPosts = [
    {
      title: '新增手冊連結',
      date: '2026/05/03',
      content: '卡片區新增「手冊」區塊，收錄正式版（docs.uof.tw）與 Beta 版（betadocs.uof.tw）手冊連結，方便快速查閱。'
    },
    {
      title: '便利貼新功能上線',
      date: '2025/09/08 00:11',
      content: '這次把 Teams 聯絡板做成可拖曳漂浮視窗囉，快來試試看吧！'
    },
    {
      title: '小提醒',
      date: '2025/06/20 13:10',
      content: '內網連結請勿外流，大家記得遵守資訊安全規範喔'
    }
    // 你可以直接在這裡新增更多文章
  ];

  constructor(private http: HttpClient) { }

  ngOnInit() {
    this.http.get<any>('https://api.ipify.org?format=json').subscribe(res => {
      this.isInternalIp = res.ip.startsWith('172.16.');
    });
  }

  openFloatingPanel(event: MouseEvent) {
    if (this.isDragging) {
      if (event) event.preventDefault();
      return;
    }
    window.open('msteams:/l/chat/0/0?users=yachun@edetw.com');
  }

  onDragStarted(event: CdkDragStart) {
    this.isDragging = true;
  }

  onDragEnded(event: CdkDragEnd) {
    setTimeout(() => {
      this.isDragging = false;
    }, 0);
  }
}