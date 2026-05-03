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

  journalEntries = [
    {
      title: '宇宙來的訊息',
      date: '2026/05/03',
      category: '胡思亂想',
      content: '很常在想這些訊息到底是從哪裡來的？抑或是從頭到尾都是自己的潛意識?'
    },
    {
      title: '近期最喜歡的風味',
      date: '2026/05/02',
      category: '風味',
      content: '哥倫比亞 路易莎莊園 蜜桃樂園 水果蜜處理 中淺焙 甜桃、椰子糖、紅茶，學費繳了這麼多漸漸的也大概知道自己喜歡什麼樣的風味，雖然還是講不出風味細節，還覺得好有趣啊~'
    }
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