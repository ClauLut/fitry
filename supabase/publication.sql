begin;

-- remove the supabase_realtime publication
drop
  publication if exists supabase_realtime;

-- re-create the supabase_realtime publication with no tables
create publication supabase_realtime;

commit;

-- add a table called 'messages' to the publication
-- (update this to match your tables)
alter
  publication supabase_realtime add table message;
alter
  publication supabase_realtime add table workout_tracking;
alter
  publication supabase_realtime add table posting_receiver;
alter
  publication supabase_realtime add table notification;
alter
  publication supabase_realtime add table friend_request;
  
alter
  publication supabase_realtime add table gymgroup_request;

alter table
  posting_receiver replica identity full;
alter table
  notification replica identity full;