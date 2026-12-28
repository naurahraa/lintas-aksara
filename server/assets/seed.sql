-- Sample data. All names, emails, and phone numbers are made up.
insert into classes (language, level, teacher, room, days, start_time, end_time, starts_on, price, capacity, reserved_seats) values
  ('inggris', 1, 'Rani Oktaviani', 'Ruang 1', '{1,3}', '18:30', '20:00', '2027-02-01', 1200000, 8, 2),
  ('inggris', 1, 'Bima Santosa',   'Ruang 2', '{6}',   '09:00', '12:00', '2027-02-06', 1200000, 8, 0),
  ('inggris', 2, 'Bima Santosa',   'Ruang 1', '{2,4}', '18:30', '20:00', '2027-02-02', 1350000, 8, 5),
  ('inggris', 3, 'Rani Oktaviani', 'Online',  '{2,5}', '16:00', '17:30', '2027-02-02', 1500000, 8, 3),
  ('jepang',  1, 'Haruka Lestari', 'Ruang 3', '{2,4}', '16:00', '17:30', '2027-02-02', 1300000, 8, 1),
  ('jepang',  1, 'Dimas Prasetyo', 'Ruang 1', '{6}',   '09:00', '12:00', '2027-02-06', 1300000, 8, 8),
  ('jepang',  2, 'Haruka Lestari', 'Ruang 3', '{1,3}', '16:00', '17:30', '2027-02-01', 1450000, 8, 4),
  ('jepang',  3, 'Dimas Prasetyo', 'Online',  '{4,5}', '18:30', '20:00', '2027-02-04', 1600000, 8, 5),
  ('korea',   1, 'Minji Saraswati', 'Ruang 2', '{1,3}', '16:00', '17:30', '2027-02-01', 1300000, 8, 1),
  ('korea',   2, 'Minji Saraswati', 'Ruang 2', '{2,5}', '18:30', '20:00', '2027-02-02', 1450000, 8, 6),
  ('korea',   3, 'Galih Nugroho',  'Online',  '{6}',   '13:00', '16:00', '2027-02-06', 1600000, 8, 3);

insert into placement_results (id, language, level, score, total) values
  ('11111111-1111-4111-8111-111111111111', 'inggris', 2, 5, 8),
  ('22222222-2222-4222-8222-222222222222', 'jepang', 1, 2, 8),
  ('33333333-3333-4333-8333-333333333333', 'korea', 2, 6, 8),
  ('44444444-4444-4444-8444-444444444444', 'jepang', 3, 7, 8);

insert into registrations (code, class_id, placement_id, name, email, phone, goal, status, is_sample, created_at) values
  ('LA-7KQ2MX', 1, null, 'Sekar Wulandari', 'sekar@example.com', '081200000001', 'Persiapan kerja di hotel.', 'baru', true, '2026-12-27 19:12+07'),
  ('LA-P4TN8C', 9, null, 'Yoga Firmansyah', 'yoga@example.com', '081200000002', '', 'baru', true, '2026-12-27 16:40+07'),
  ('LA-3HWR6D', 3, '11111111-1111-4111-8111-111111111111', 'Citra Maharani', 'citra@example.com', '081200000003', 'Mau lanjut S2 di luar negeri.', 'baru', true, '2026-12-27 10:05+07'),
  ('LA-X9FJ2V', 5, '22222222-2222-4222-8222-222222222222', 'Reza Alfarizi', 'reza@example.com', '081200000004', 'Suka baca manga dan mau baca versi aslinya.', 'dihubungi', true, '2026-12-26 20:31+07'),
  ('LA-M6BY4K', 10, '33333333-3333-4333-8333-333333333333', 'Nadya Puspita', 'nadya@example.com', '081200000005', '', 'dihubungi', true, '2026-12-26 13:22+07'),
  ('LA-T2GD7R', 8, '44444444-4444-4444-8444-444444444444', 'Arif Kurniawan', 'arif@example.com', '081200000006', 'Mau kerja di Jepang.', 'diterima', true, '2026-12-24 09:18+07'),
  ('LA-C8VP5N', 5, null, 'Laras Ayuningtyas', 'laras@example.com', '081200000007', '', 'diterima', true, '2026-12-23 15:47+07'),
  ('LA-H3XK9W', 2, null, 'Fajar Hidayat', 'fajar@example.com', '081200000008', 'Bisanya cuma hari Sabtu.', 'diterima', true, '2026-12-22 11:03+07'),
  ('LA-R5NC3T', 7, null, 'Intan Permata', 'intan@example.com', '081200000009', '', 'batal', true, '2026-12-21 18:55+07');
