export const timeline = [
  {
    when: 'Jun 2026 – Present',
    title: 'Associate Software Engineer',
    place: 'Sysfore Technologies, Bangalore',
    points: [
      'FastAPI task-delegation workflow: 13 states, backup/manager approval and early reversion',
      'Attendance Portal API integration with a daily leave sync that blocks delegations lacking approved leave',
      'Idempotent Celery jobs that transfer task ownership at leave start and restore it at leave end',
      'Delegation cancellation with immediate rollback, and date-range re-assignment with automatic hand-back',
      'Pydantic-validated REST endpoints, with pytest tests using a mocked leave API and frozen clock',
    ],
  },
  {
    when: 'Jan 2026 – Jun 2026',
    title: 'Associate Software Engineer Trainee (Internship)',
    place: 'Sysfore Technologies, Bangalore',
    points: [
      'Partner lead and MDF request portal backend, built solo as the evaluation project for full-time conversion',
      'REST API with 54 endpoints and 4 roles, using FastAPI and async SQLAlchemy on PostgreSQL',
      'Two-stage approval workflow with optimistic locking and Idempotency-Key against duplicates',
      'Secure access control: Entra ID JWT validation, database-held roles and per-partner row isolation',
      'Normalized 15-table PostgreSQL schema with constraints, Alembic migrations and triggers',
    ],
  },
  {
    when: 'May 2026',
    title: 'Master of Computer Applications',
    place: 'CHRIST (Deemed to be University) · CGPA 8.18/10',
    points: [],
  },
  {
    when: 'Apr 2024',
    title: 'Bachelor of Computer Applications',
    place: 'Kristu Jayanti College (Autonomous) · CGPA 8.15/10',
    points: [],
  },
];
