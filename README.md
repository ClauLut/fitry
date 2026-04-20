# How to run this project
## Install dependencies
- run `yarn` from root, which installs all node_modules required by the repos

## React native
- go into ios folder and run `pod install`
- start metro from packages/nativeApp directory `npx react-native start`
- open xcode workspace-file with xcode and build and run project 

## Web
- use node version > 14 and < 18
- `yarn start` in packages/webApp 
- open http://localhost:8080/


# Storybook
## How to run storybook
- cd packages/common
- yarn run storybook

## Add new story
- create new folder for component
- create file [filename].stories.tsx


# Deployment
- branch Develop: git push github 




# Development
## Start development server for web
1. go into packages/webApp
2. run `yarn run dev`

## Supabase
### Generating database types
1. go into packages/common
2. run `sudo npx supabase gen types typescript --db-url 'postgresql://postgres:[DB_PASSWORD]@db.cxrcpkovqfzoftimftgx.supabase.co:5432/postgres' --schema public > database/supabase.ts --debug` and replace [DB_PASSWORD] with database password used in supabase
3. make sure `docker ps` command is available
### Subscription and Realtime
- to enable realtime for a table - you have to add a publication for your table, f.e if you want to add a subscription for table "message", run the following command in SQL-Editor on the Supabase Web interface
```sql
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
```
- then you can fetch postgres changes with the function `.channel().on().subcribe()` provided by supabase API
- if you want to listen to "DELETE" and "UPDATE" functions, you have to run the following sql query 

```sql 
    alter table
  posting_receiver replica identity full;
```
- for DELETE functions, only the primary key will be returned in "payload.old", to return other keys --> set them in database as primary key

### Dumping projects
1. install supabase CLI and postgres
2. ```supabase login```
3. ```supabase init```
4. get project ID with ```supabase projects list```
5. ```supabase link --project-ref <project-id>```
6. run command of section "Migrate your project" at https://supabase.com/docs/guides/platform/migrating-and-upgrading-projects


## Adding Icons
1. add new image to common/assets/icons folder in root directory
2. add Icon to IconDefinitions in common/util/Icon.ts
3. use icon by passing the type to the <Icon> Component

## Adding new routes
1. open file: common/routes/RootStackParamList.ts and add new route definition to RootStackParamList variable
2. open file: common/routes/NavigationRouterType and add information about this new route to the Screens variable
3. open file: common/routes/RouteComponentMapping.tsx and add native and web component to the variable for the route

## Routing to page
- add <Link> component from @common/components/essentials/Link/link
- add to attribute: either one of the defined Screens in "RootStackParamList" or "back"
- optionally you can add a text or icon
- you can also style the Link Component with styled-components
- but NEVER use "className" or "style" prop to style the Link-component, only use styled-components method

# Jest
## Unit Tests
- add Test to Component: create __tests__ under components directory (e.g PrimaryButton), then add test with [*].test.tsx extension
- run unit tests in root-directory with `yarn run test`

# Cypress
## End to End Tests
- go into webApp folder and then run `yarn run dev` to start the development server
- open another console tab and go into root directory, run e2e tests with `yarn run test:e2e` 
  --> if this command doesn't work for you try: `npx cypress run --browser electron`
- to write a new test: create *.cy.ts file in /cypress/e2e folder
- use cy.login(email, password) function to test user features
- to write your own global function, use the /cypress/support/commands.ts file and create your own function, see example "login" 
