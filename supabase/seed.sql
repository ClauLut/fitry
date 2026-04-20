INSERT INTO "public"."exercise" ("exercise_id", "created_at", "exercise_name", "picture_url", "creator_id") VALUES (2, '2023-02-27 08:57:07.177874+00', 'Plank', NULL, NULL);
INSERT INTO "public"."exercise" ("exercise_id", "created_at", "exercise_name", "picture_url", "creator_id") VALUES (3, '2023-02-27 08:57:56.905666+00', 'Russian Twist', NULL, NULL);
INSERT INTO "public"."exercise" ("exercise_id", "created_at", "exercise_name", "picture_url", "creator_id") VALUES (4, '2023-02-27 08:58:40.385764+00', 'Hammer Curl', NULL, NULL);
INSERT INTO "public"."exercise" ("exercise_id", "created_at", "exercise_name", "picture_url", "creator_id") VALUES (5, '2023-02-27 09:03:05.228777+00', 'Triceps Pushdowns', NULL, NULL);
INSERT INTO "public"."exercise" ("exercise_id", "created_at", "exercise_name", "picture_url", "creator_id") VALUES (6, '2023-02-27 09:03:47.144764+00', 'Single-Arm Row', NULL, NULL);
INSERT INTO "public"."exercise" ("exercise_id", "created_at", "exercise_name", "picture_url", "creator_id") VALUES (7, '2023-02-27 09:03:58.701169+00', 'Bent-over Row', NULL, NULL);
INSERT INTO "public"."exercise" ("exercise_id", "created_at", "exercise_name", "picture_url", "creator_id") VALUES (9, '2023-02-27 09:05:28.775277+00', 'Kickback', NULL, NULL);
INSERT INTO "public"."exercise" ("exercise_id", "created_at", "exercise_name", "picture_url", "creator_id") VALUES (10, '2023-02-27 09:06:23.634783+00', 'Seated Chest Press', NULL, NULL);
INSERT INTO "public"."exercise" ("exercise_id", "created_at", "exercise_name", "picture_url", "creator_id") VALUES (11, '2023-02-27 09:06:42.455882+00', 'Push-up', NULL, NULL);
INSERT INTO "public"."exercise" ("exercise_id", "created_at", "exercise_name", "picture_url", "creator_id") VALUES (12, '2023-02-27 09:08:23.764894+00', 'Power Clean', NULL, NULL);
INSERT INTO "public"."exercise" ("exercise_id", "created_at", "exercise_name", "picture_url", "creator_id") VALUES (13, '2023-02-27 09:09:10.11764+00', 'Forward Linear Jumps', NULL, NULL);
INSERT INTO "public"."exercise" ("exercise_id", "created_at", "exercise_name", "picture_url", "creator_id") VALUES (14, '2023-02-27 09:10:38.712645+00', 'Incline Leg Press', NULL, NULL);
INSERT INTO "public"."exercise" ("exercise_id", "created_at", "exercise_name", "picture_url", "creator_id") VALUES (15, '2023-02-27 09:10:51.905769+00', 'Calf Raise', NULL, NULL);
INSERT INTO "public"."exercise" ("exercise_id", "created_at", "exercise_name", "picture_url", "creator_id") VALUES (16, '2023-02-27 09:11:44.531222+00', 'Lateral Neck Flexion', NULL, NULL);
INSERT INTO "public"."exercise" ("exercise_id", "created_at", "exercise_name", "picture_url", "creator_id") VALUES (17, '2023-02-27 09:12:22.296292+00', 'Seated Shoulder Press', NULL, NULL);
INSERT INTO "public"."exercise" ("exercise_id", "created_at", "exercise_name", "picture_url", "creator_id") VALUES (18, '2023-02-27 09:12:41.733498+00', 'Lying Chest Fly', NULL, NULL);
INSERT INTO "public"."exercise" ("exercise_id", "created_at", "exercise_name", "picture_url", "creator_id") VALUES (8, '2023-02-27 09:04:51.293232+00', 'Back Squat', NULL, NULL);

INSERT INTO "public"."request_status" ("id", "request_status") VALUES (1, 'pending');
INSERT INTO "public"."request_status" ("id", "request_status") VALUES (2, 'accepted');
INSERT INTO "public"."request_status" ("id", "request_status") VALUES (3, 'declined');

INSERT INTO "public"."muscle_group" ("muscle_group_id", "created_at", "muscle_group_name") VALUES (1, '2023-02-27 08:44:07.742587+00', 'Abs');
INSERT INTO "public"."muscle_group" ("muscle_group_id", "created_at", "muscle_group_name") VALUES (2, '2023-02-27 08:44:29.80221+00', 'Arms');
INSERT INTO "public"."muscle_group" ("muscle_group_id", "created_at", "muscle_group_name") VALUES (3, '2023-02-27 08:44:36.197791+00', 'Back');
INSERT INTO "public"."muscle_group" ("muscle_group_id", "created_at", "muscle_group_name") VALUES (4, '2023-02-27 08:44:52.579623+00', 'Butt/Hips');
INSERT INTO "public"."muscle_group" ("muscle_group_id", "created_at", "muscle_group_name") VALUES (5, '2023-02-27 08:44:58.838681+00', 'Chest');
INSERT INTO "public"."muscle_group" ("muscle_group_id", "created_at", "muscle_group_name") VALUES (6, '2023-02-27 08:45:11.641748+00', 'Full Body/Integrated');
INSERT INTO "public"."muscle_group" ("muscle_group_id", "created_at", "muscle_group_name") VALUES (7, '2023-02-27 08:45:29.538435+00', 'Legs');
INSERT INTO "public"."muscle_group" ("muscle_group_id", "created_at", "muscle_group_name") VALUES (8, '2023-02-27 08:45:38.082599+00', 'Neck');
INSERT INTO "public"."muscle_group" ("muscle_group_id", "created_at", "muscle_group_name") VALUES (9, '2023-02-27 08:45:46.4564+00', 'Shoulders');
INSERT INTO "public"."muscle_group" ("muscle_group_id", "created_at", "muscle_group_name") VALUES (10, '2023-03-30 08:17:42.683656+00', 'Triceps');
INSERT INTO "public"."muscle_group" ("muscle_group_id", "created_at", "muscle_group_name") VALUES (11, '2023-03-30 08:17:49.899864+00', 'Biceps');

INSERT INTO "public"."notification_type" ("notification_type_id", "notification_name") VALUES (1, 'like');
INSERT INTO "public"."notification_type" ("notification_type_id", "notification_name") VALUES (2, 'comment');
INSERT INTO "public"."notification_type" ("notification_type_id", "notification_name") VALUES (3, 'shared_plan');
INSERT INTO "public"."notification_type" ("notification_type_id", "notification_name") VALUES (4, 'gymgroup_request');
INSERT INTO "public"."notification_type" ("notification_type_id", "notification_name") VALUES (5, 'friend_request');


INSERT INTO "public"."posting_type" ("posting_type_id", "created_at", "posting_type_name") VALUES (1, '2023-05-02 07:35:48.179691+00', 'photo');
INSERT INTO "public"."posting_type" ("posting_type_id", "created_at", "posting_type_name") VALUES (2, '2023-05-02 07:36:05.398887+00', 'before_after');
INSERT INTO "public"."posting_type" ("posting_type_id", "created_at", "posting_type_name") VALUES (3, '2023-05-02 07:36:14.640052+00', 'status');

INSERT INTO "public"."training_type" ("training_type_id", "created_at", "training_type_name") VALUES (2, '2023-02-27 12:07:23.036661+00', 'sequential');
INSERT INTO "public"."training_type" ("training_type_id", "created_at", "training_type_name") VALUES (1, '2023-02-27 12:05:31.157065+00', 'weekdays');