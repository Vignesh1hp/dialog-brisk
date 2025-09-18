import { Component } from '@angular/core';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';
import { CheckboxModule } from 'primeng/checkbox';
import { FormsModule } from '@angular/forms';
interface QuestionOption {
  id: number;
  text: string;
}

interface Question {
  Qno: number;
  icon: string;
  question: string;
  options: QuestionOption[];
  selectedOptionIds: number[];
}

@Component({
  selector: 'app-create-dialog',
  imports: [DialogModule, ButtonModule, CommonModule, CheckboxModule, FormsModule],
  templateUrl: './create-dialog.html',
  styleUrls: ['./create-dialog.scss'],
})
export class CreateDialog {
  visible: boolean = false;
  step: 'list' | 'options' | 'review' = 'list';

  currentQuestion: Question | null = null;
  selectionMode: 'selected' | 'unselected' = 'selected';
  // Add masking / filter section

  questions: Question[] = [
    {
      Qno: 1,
      icon: 'assets/images/questions/task.png',
      question:
        'Does your household high-speed home Internet service (Fiber, Cable, DSL, 5G Home Internet, etc.)?',
      options: [
        { id: 1, text: 'Fiber' },
        { id: 2, text: 'Cable' },
        { id: 3, text: 'DSL' },
        { id: 4, text: '5G Home Internet' },
      ],
      selectedOptionIds: [],
    },
    {
      Qno: 2,
      icon: 'assets/images/questions/task.png',
      question:
        'Which best describes your role in the decision-making process for selecting an Internet service provider?',
      options: [
        { id: 1, text: 'Myself' },
        { id: 2, text: 'Family Decision' },
        { id: 3, text: 'Landlord/Management' },
      ],
      selectedOptionIds: [],
    },
    {
      Qno: 3,
      icon: 'assets/images/questions/task.png',
      question:
        'Does your household high-speed home Internet service (Fiber, Cable, DSL, 5G Home Internet, etc.)?',
      options: [
        { id: 1, text: 'Very Satisfied' },
        { id: 2, text: 'Satisfied' },
        { id: 3, text: 'Neutral' },
        { id: 4, text: 'Unsatisfied' },
      ],
      selectedOptionIds: [],
    },

    {
      Qno: 4,
      icon: 'assets/images/questions/task.png',
      question:
        'Does your household high-speed home Internet service (Fiber, Cable, DSL, 5G Home Internet, etc.)?',
      options: [
        { id: 1, text: 'Very Satisfied' },
        { id: 2, text: 'Satisfied' },
        { id: 3, text: 'Neutral' },
        { id: 4, text: 'Unsatisfied' },
      ],
      selectedOptionIds: [],
    },
    {
      Qno: 5,
      icon: 'assets/images/questions/task.png',
      question:
        'Which best describes your role in the decision-making process for selecting an Internet service provider?',
      options: [
        { id: 1, text: 'Very Satisfied' },
        { id: 2, text: 'Satisfied' },
        { id: 3, text: 'Neutral' },
        { id: 4, text: 'Unsatisfied' },
      ],
      selectedOptionIds: [],
    },
    {
      Qno: 6,
      icon: 'assets/images/questions/task.png',
      question:
        'Does your household high-speed home Internet service (Fiber, Cable, DSL, 5G Home Internet, etc.)?',
      options: [
        { id: 1, text: 'Myself' },
        { id: 2, text: 'Family Decision' },
        { id: 3, text: 'Landlord/Management' },
      ],
      selectedOptionIds: [],
    },
  ];

  openOptions(question: Question) {
    this.currentQuestion = question;
    this.step = 'options';
  }

  toggleOption(optionId: number) {
    if (!this.currentQuestion) return;
    const selected = this.currentQuestion.selectedOptionIds;

    if (this.selectionMode === 'selected') {
      // 🔹 Selected Mode: toggle add/remove
      const index = selected.indexOf(optionId);
      if (index > -1) {
        selected.splice(index, 1);
      } else {
        selected.push(optionId);
      }
    } else if (this.selectionMode === 'unselected') {
      // 🔹 Unselected Mode: only add items that are NOT already selected
      if (!selected.includes(optionId)) {
        selected.push(optionId);
      }
    }
  }

  saveSelection() {
    this.step = 'list';
    this.currentQuestion = null;
  }

  setSelectionMode(mode: 'selected' | 'unselected') {
    this.selectionMode = mode;
  }

  viewSelected() {
    this.step = 'review';
  }

  showDialog() {
    this.visible = true;
  }

  closeDialog() {
    this.visible = false;
  }

  getSelectedOptionTexts(q: Question): string[] {
    return q.options.filter((o) => q.selectedOptionIds.includes(o.id)).map((o) => o.text);
  }
}
