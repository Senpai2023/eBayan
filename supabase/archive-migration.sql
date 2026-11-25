alter table residents add column if not exists archived boolean not null default false;
alter table transactions add column if not exists archived boolean not null default false;
alter table certificates add column if not exists archived boolean not null default false;
alter table complaints add column if not exists archived boolean not null default false;
alter table permits add column if not exists archived boolean not null default false;

update certificates
set control_number = certificate_code
where coalesce(control_number, '') = '';

notify pgrst, 'reload schema';
