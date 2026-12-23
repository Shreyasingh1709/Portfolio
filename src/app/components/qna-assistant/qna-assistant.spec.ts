import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QnaAssistant } from './qna-assistant';

describe('QnaAssistant', () => {
  let component: QnaAssistant;
  let fixture: ComponentFixture<QnaAssistant>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QnaAssistant],
    }).compileComponents();

    fixture = TestBed.createComponent(QnaAssistant);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
