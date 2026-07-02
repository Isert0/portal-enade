// src/models/User.js
export class User {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.email = data.email;
    this.photo = data.photo;
    this.course = data.course;
    this.semester = data.semester;
    this.xp = data.xp || 0;
    this.streak = data.streak || 0;
    this.questionsAnswered = data.questionsAnswered || 0;
    this.correctAnswers = data.correctAnswers || 0;
    this.achievements = data.achievements || [];
    this.lastActivity = data.lastActivity || null;
  }

  get accuracy() {
    if (this.questionsAnswered === 0) return 0;
    return Math.round((this.correctAnswers / this.questionsAnswered) * 100);
  }
}