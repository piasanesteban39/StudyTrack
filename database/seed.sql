-- Demo records for Supabase/PostgreSQL. Run only after supabase_schema.sql.
-- These demo accounts use placeholder password values; do not use for login.
INSERT INTO users (user_id, full_name, email, password_hash, role) VALUES
(1, 'Demo Student', 'student@example.test', 'placeholder-not-for-auth', 'student'),
(2, 'Demo Admin', 'admin@example.test', 'placeholder-not-for-auth', 'admin')
ON CONFLICT (user_id) DO NOTHING;
INSERT INTO subjects (subject_id, user_id, subject_name, subject_code) VALUES
(1, 1, 'Web Systems and Technologies', 'WS1'),
(2, 1, 'Database Management', 'DB1'),
(3, 1, 'Human Computer Interaction', 'HCI')
ON CONFLICT (subject_id) DO NOTHING;
INSERT INTO tasks (subject_id, task_title, description, due_date, status) VALUES
(1, 'Week 14 Design Package', 'Prepare assignment files', '2026-11-30', 'In Progress'),
(1, 'Responsive List Page', 'HTML and CSS practice', '2026-12-02', 'Pending'),
(2, 'ERD Review', 'Review keys and relationships', '2026-12-03', 'Pending'),
(3, 'Prototype Evaluation', 'Review usability', '2026-12-05', 'In Progress'),
(2, 'SQL Practice', 'Practice queries', '2026-12-07', 'Completed');

-- Keep identity counters above the manually inserted demo IDs.
SELECT setval(pg_get_serial_sequence('users', 'user_id'), COALESCE((SELECT MAX(user_id) FROM users), 1));
SELECT setval(pg_get_serial_sequence('subjects', 'subject_id'), COALESCE((SELECT MAX(subject_id) FROM subjects), 1));
SELECT setval(pg_get_serial_sequence('tasks', 'task_id'), COALESCE((SELECT MAX(task_id) FROM tasks), 1));
