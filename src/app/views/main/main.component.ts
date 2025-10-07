import { Component, OnInit, OnDestroy, TemplateRef, ViewChild, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { timer, Subscription } from 'rxjs';
import { NgbModal, NgbAccordionConfig } from '@ng-bootstrap/ng-bootstrap';
declare var WOW: any;

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss'],
  providers: [NgbAccordionConfig]
})
export class MainComponent implements OnInit, OnDestroy, AfterViewInit {

  private modalTimerSubscription: Subscription | null = null;

  @ViewChild('content') modalContent!: TemplateRef<any>;

  constructor(
    private router: Router,
    private modalService: NgbModal,
    private config: NgbAccordionConfig   ) {
    // Настраиваем значения по умолчанию для аккордеона
    config.closeOthers = true;
    config.type = 'info';
  }

  ngOnInit(): void {
    // Запускаем таймер на 10 секунд
    this.modalTimerSubscription = timer(10000).subscribe(() => {
      this.showModal();
    });
  }

  ngAfterViewInit(): void {
    if (window.WOW) {
      new window.WOW({
        animateClass: 'animate__animated',
      }).init();
    }
  }

  ngOnDestroy(): void {
    // Отменяем таймер при уходе со страницы
    if (this.modalTimerSubscription) {
      this.modalTimerSubscription.unsubscribe();
    }
  }

  private showModal(): void {
    if (this.modalContent) {
      this.modalService.open(this.modalContent, {
        centered: true,
        backdrop: true,
        keyboard: true,
        windowClass: 'custom-modal'
      });
    }
  }

  closeModal(): void {
    this.modalService.dismissAll();
  }
}
