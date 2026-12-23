import { Component, signal } from '@angular/core';

import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { Experience } from './components/experience/experience';
import { Home } from './components/home/home';
import { Navbar } from './components/navbar/navbar';
import { Projects } from './components/projects/projects';
import { QnaAssistant } from './components/qna-assistant/qna-assistant';
import { Skills } from './components/skills/skills';

@Component({
  imports: [About,Contact,Experience,Home,Navbar,Projects,QnaAssistant,Skills],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Portfolio');
}
