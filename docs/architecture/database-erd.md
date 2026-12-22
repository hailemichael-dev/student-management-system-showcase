# Database Entity-Relationship Diagram

This ERD reflects the core Mongoose models and relationships verified in the application (50+ schemas grouped across academic structure, people, teaching, examinations, finance, documents, and security). Sensitive fields, hashes, credentials, and production data are omitted.

## Core Academic, Examination & Finance ERD

```mermaid
erDiagram
    DEPARTMENT ||--o{ PROGRAM : "offers"
    DEPARTMENT ||--o{ COURSE : "owns"
    PROGRAM ||--o{ BATCH : "groups"
    PROGRAM ||--o{ CURRICULUM_PLAN : "defines"
    CURRICULUM_PLAN ||--o{ CURRICULUM_COURSE : "contains"
    COURSE ||--o{ CURRICULUM_COURSE : "mapped_in"
    ACADEMIC_YEAR ||--o{ ACADEMIC_TERM : "contains"
    ACADEMIC_YEAR ||--o{ BATCH : "admits"

    USER ||--o{ SESSION : "holds"
    USER ||--o{ KNOWN_DEVICE : "recognizes"
    USER ||--o{ NOTIFICATION : "receives"
    USER ||--o{ PUSH_SUBSCRIPTION : "registers"
    USER ||--o{ AUDIT_LOG : "generates"
    USER ||--o{ TEACHER_PROGRAM_ASSIGNMENT : "assigned_to"
    PROGRAM ||--o{ TEACHER_PROGRAM_ASSIGNMENT : "scopes"

    STUDENT }o--|| DEPARTMENT : "belongs_to"
    STUDENT }o--|| PROGRAM : "enrolled_in"
    STUDENT }o--o| BATCH : "assigned_to"
    STUDENT ||--o{ ENROLLMENT : "tracks"
    STUDENT ||--o{ PROGRESSION_RECORD : "advances"
    STUDENT ||--o{ STUDENT_ID_CARD : "issued"
    STUDENT ||--o{ TRANSCRIPT : "issued"
    STUDENT ||--o{ CERTIFICATE : "issued"
    STUDENT ||--o| GRADUATION_EVALUATION : "evaluated"

    COURSE_OFFERING }o--|| COURSE : "delivers"
    COURSE_OFFERING }o--|| PROGRAM : "serves"
    COURSE_OFFERING }o--|| ACADEMIC_YEAR : "scheduled_in"
    COURSE_OFFERING }o--o| BATCH : "targets"
    COURSE_OFFERING }o--o| USER : "taught_by"

    COURSE_OFFERING ||--o{ COURSE_REGISTRATION : "enrolls"
    STUDENT ||--o{ COURSE_REGISTRATION : "registers_for"

    COURSE_OFFERING ||--o| COURSE_MARK_POLICY : "configures"
    COURSE_OFFERING ||--o{ ATTENDANCE_SHEET : "records"
    ATTENDANCE_SHEET ||--o{ ATTENDANCE_RECORD : "details"
    STUDENT ||--o{ ATTENDANCE_RECORD : "tracked_in"

    COURSE_OFFERING ||--o{ ASSESSMENT : "assigns"
    ASSESSMENT ||--o{ ASSESSMENT_SUBMISSION : "collects"
    STUDENT ||--o{ ASSESSMENT_SUBMISSION : "submits"

    COURSE_OFFERING ||--o{ QUIZ : "schedules"
    QUIZ ||--o{ QUIZ_ATTEMPT : "records"
    STUDENT ||--o{ QUIZ_ATTEMPT : "attempts"

    COURSE_OFFERING ||--o{ RESULT : "produces"
    STUDENT ||--o{ RESULT : "earns"

    PAYMENT_CYCLE ||--o{ STUDENT_CHARGE : "generates"
    STUDENT ||--o{ STUDENT_CHARGE : "billed"
    STUDENT_CHARGE ||--o{ PAYMENT : "settled_by"
    STUDENT_CHARGE ||--o{ PAYMENT_ATTEMPT : "tracks_gateway"
    STUDENT_CHARGE ||--o{ WAIVER : "adjusted_by"
    STUDENT_CHARGE ||--o{ DEADLINE_EXTENSION : "extended_by"
    STUDENT ||--o{ AWARD_PAYMENT : "receives"
```

## Domain Grouping & Data Ownership

| Domain | Primary Entities | Data Owner | Notes |
|---|---|---|---|
| **Identity & Security** | `User`, `Session`, `KnownDevice`, `VerificationCode`, `AuditLog`, `Notification`, `PushSubscription`, `SystemSetting` | Administrator / Auth Service | Enforces 2-device limit, 24h idle expiry, and session state lifecycle (`active`, `logged_out`, `expired`, `revoked`). |
| **Academic Structure** | `Department`, `Program`, `Course`, `AcademicYear`, `AcademicTerm`, `CalendarEvent`, `Batch`, `CurriculumPlan`, `CurriculumCourse` | Registrar | Immutable structural references tie offerings, transcripts, and rankings to consistent academic periods. |
| **Student Records** | `Student`, `Enrollment`, `ProgressionRecord`, `StudentApplication`, `RegistrationPortal`, `GraduationEvaluation` | Registrar | Tracks student lifecycle from online application through active enrollment, progression, and graduation. |
| **Course Delivery** | `CourseOffering`, `CourseRegistration`, `TeacherProgramAssignment`, `Material`, `CourseResource`, `CourseAssignment` | Registrar / Teacher | `CourseOffering` binds course, programme, academic year, term, level, batch, and assigned teacher. |
| **Assessments & Grading** | `CourseMarkPolicy`, `AttendanceSheet`, `AttendanceRecord`, `Assessment`, `AssessmentSubmission`, `Quiz`, `QuizAttempt`, `Result`, `GradingPolicy` | Teacher / Registrar | `CourseMarkPolicy` components sum to 100%; `QuizAttempt` enforces a unique `{ quiz, student }` index. |
| **Official Documents** | `CertificateTemplate`, `Certificate`, `Transcript`, `StudentIdCard` | Registrar | Opaque verification IDs enable public document authentication without exposing contact records. |
| **Finance & Billing** | `PaymentCycle`, `StudentCharge`, `Payment`, `PaymentAttempt`, `Waiver`, `DeadlineExtension`, `StudentNotification`, `AwardPayment` | Accountant | Supports cash/manual review, CBE receipt verification, Chapa gateway checkout, and 13-month Ethiopian calendar reporting. |

## Key Integrity Constraints

- **One Attempt per Exam:** Compound unique index on `QuizAttempt { quiz: 1, student: 1 }`.
- **Unique Public Quiz Slug:** Unique uppercase index on `Quiz { publicCode: 1 }`.
- **Unique Registration per Offering:** Compound unique index on `CourseRegistration { student: 1, offering: 1 }`.
- **One Offering per Academic Cohort:** Unique compound index on `CourseOffering { course, program, academicYear, term, level, batch, category }`.
- **Single Mark Policy per Offering:** Unique index on `CourseMarkPolicy { offering: 1 }` with pre-validation ensuring component weights equal `100`.
- **Historical Snapshots:** `QuizAttempt` stores randomized question/option snapshots and grading outcomes so archived quizzes never corrupt past student results.
