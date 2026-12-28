const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Task title is required.'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters long.'],
      maxlength: [100, 'Title cannot exceed 100 characters.'],
      validate: {
        validator: (value) => /[a-zA-Z0-9]/.test(value),
        message: 'Title must contain at least one letter or number.',
      },
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters.'],
      default: '',
    },
    status: {
      type: String,
      enum: {
        values: ['todo', 'in-progress', 'done'],
        message: 'Status "{VALUE}" is invalid. Use todo, in-progress, or done.',
      },
      default: 'todo',
    },
    priority: {
      type: String,
      enum: {
        values: ['low', 'medium', 'high'],
        message: 'Priority "{VALUE}" is invalid. Use low, medium, or high.',
      },
      default: 'medium',
    },
    estimatedHours: {
      type: Number,
      min: [0, 'Estimated hours cannot be negative.'],
      max: [200, 'Estimated hours cannot exceed 200.'],
      default: 1,
    },
    dueDate: {
      type: Date,
      default: null,
    },
    assignee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);


taskSchema.virtual('isOverdue').get(function () {
  if (!this.dueDate || this.status === 'done') return false;
  return new Date(this.dueDate) < new Date();
});

// Virtual 2: formatted display tag
taskSchema.virtual('displayTag').get(function () {
  return `[${this.priority.toUpperCase()}] ${this.title}`;
});

taskSchema.index({ status: 1, priority: 1 });

module.exports = mongoose.model('Task', taskSchema);