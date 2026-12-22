// Sanitized illustration of the REST error envelope and Express 5 middleware chaining.
// Shows the architectural pattern used across protected endpoints (no secrets or live routes).

export class AppError extends Error {
  constructor(status, code, message, data = null) {
    super(message);
    this.status = status;
    this.code = code;
    this.data = data;
  }
}

export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// Example route signature demonstrating layered authentication, role check, and Zod validation:
//
// router.post(
//   '/courses/:assignmentId/quizzes',
//   authenticate,
//   requireRole('TEACHER'),
//   requirePermission('teacher:assessments:manage'),
//   validate(assignmentParamSchema, 'params'),
//   validate(createQuizSchema),
//   createQuizController,
// );

export function errorHandlerExample(err, _req, res, _next) {
  if (err instanceof AppError) {
    return res.status(err.status).json({
      code: err.code,
      message: err.message,
      ...(err.data ? { data: err.data } : {}),
    });
  }
  return res.status(500).json({
    code: 'SERVER_ERROR',
    message: 'Something went wrong on our side. Please try again.',
  });
}

// Example response payloads:
// 200 OK   -> { "quiz": { "publicCode": "CS-2001", "durationMinutes": 45, "totalMarks": 20 } }
// 403 ERR  -> { "code": "DEVICE_LIMIT", "message": "Device limit reached.", "data": { "limit": 2 } }
// 423 ERR  -> { "code": "EXAM_LOCKED", "message": "Examination locked due to security violation." }
