// QUESTIONS CONSTRUCTOR
export class Question {
  constructor({ text, correctAnswer, points = 1 }) {
    this.text = text;
    this.correctAnswer = correctAnswer;
    this.points = points;
  }
}
