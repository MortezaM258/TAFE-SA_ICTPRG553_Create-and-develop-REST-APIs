Contents

Database, models, and migrations 2

Create the database 2

Create the api database user 2

Configure the lucid package 3

Edit the .env file with our new connection details 4

Database driver configuration 4

Creating the model and migration files 4

Completing the model 5

Appendix 9

Database driver code 9

# Database, models, and migrations

## Create the database

Make sure that you have MySQL installed on your machine

Open the MySQL command line client or MySQL Workbench, whichever you prefer

You need to create a database for our api to use. Enter the command:

create database sps\_db;

Enter show databases; to see the list of databases that exist. Sps\_db should be in the list.

show databases;

**![A screenshot of a computer Description automatically generated](./Database%20Setup%20lab%20Version%206%20(2)_images/image-001.png)**

## Create the api database user

To ensure that we don’t use root for our connection to the database, create a new user to allow our api to connect to the newly created database. On the MySQL command line, enter:

CREATE USER ‘spsuser’@’localhost’ IDENTIFIED BY ‘Password1’;

Now give spsuser full access to our newly created sps\_db database:

grant all privileges on sps\_db.\* to ‘spsuser’@’localhost’ with grant option;

## NOTE: If this worked when you were creating the project then you won’t have to do this again

## Configure the lucid package

We will now go through the configuration wizard for lucid which will let us choose the database driver and connection settings.

node ace configure @adonisjs/lucid

You will be asked to choose the database driver you want to use:

![A screen shot of a computer Description automatically generated](./Database%20Setup%20lab%20Version%206%20(2)_images/image-002.png)

Select mysql by using the keyboard. Press enter to move to the next step

Enter y to install additional packages needed.

![](./Database%20Setup%20lab%20Version%206%20(2)_images/image-003.png)

In your project files, the .env file will have your database connection settings:

![](./Database%20Setup%20lab%20Version%206%20(2)_images/image-004.png)

## Edit the .env file with our new connection details

We can now edit our .env file to use our new database connection details with the spsuser.

The DB\_USER should be spsuser

DB\_PASSWORD should be Password1

DB\_DATABASE should be sps\_db

![A screenshot of a computer program Description automatically generated](./Database%20Setup%20lab%20Version%206%20(2)_images/image-005.png)

## Database driver configuration

Check the database driver file at config > database.ts

There should be a connection for ‘mysql’ using the ‘mysql2’ client. If this driver configuration is not in the file and you only see the sqlite configuration then use the code from the appendix of this document to edit your database.ts file.

## Creating the model and migration files

Migration files allow us to create and alter our database schema over time.  
The recommendation is for encapsulating the database interactions to objects or classes.

Each database table gets its model. Having data models cleans up database interactions since you can encode most of the behaviour inside the models.

We can create our model by using the command:

node ace make:model Lecturer -m

![A computer screen with white text Description automatically generated](./Database%20Setup%20lab%20Version%206%20(2)_images/image-006.png)

the -m option will create the lecturer’s migration file as well at the same time.

\================================

**NOTE: If you get the error:**

![](./Database%20Setup%20lab%20Version%206%20(2)_images/image-007.png)

You will need to enter the command:

npm install strtok3@8.0.1

![](./Database%20Setup%20lab%20Version%206%20(2)_images/image-008.png)

\================================

We can see the Model file under app > Models > Lecturer

![A screenshot of a computer Description automatically generated](./Database%20Setup%20lab%20Version%206%20(2)_images/image-009.png)

The migration is under app > database > migrations

![A screenshot of a computer Description automatically generated](./Database%20Setup%20lab%20Version%206%20(2)_images/image-010.png)

## Completing the model

Create your data model in the Lecturer.ts file, it should replicate the table layout you want in your database. You can use the ITWorks ERD that is provided on [Learn](https://learn.tafesa.edu.au/pluginfile.php/2083537/mod_book/chapter/501207/ITWorks_DB_ERD_190531.pdf?time=1660171767161).

![](./Database%20Setup%20lab%20Version%206%20(2)_images/image-011.png)

![A screenshot of a computer Description automatically generated](./Database%20Setup%20lab%20Version%206%20(2)_images/image-012.png)Lecturer table

Create the required columns in the model file:

![](./Database%20Setup%20lab%20Version%206%20(2)_images/image-013.png)

Edit your lecturer migration file as well to include the required database columns

table.string(‘fieldname’, fieldlength)

![A screen shot of a computer program Description automatically generated](./Database%20Setup%20lab%20Version%206%20(2)_images/image-014.png)

Testing our Model, migration and database connection

We can see if the new migration will work by using the command in the visual studio code terminal:

node ace migration:status

If all has gone well you should see:

![A screenshot of a computer program Description automatically generated](./Database%20Setup%20lab%20Version%206%20(2)_images/image-015.png)

Complete the migration

node ace migration:run

![A screenshot of a computer program Description automatically generated](./Database%20Setup%20lab%20Version%206%20(2)_images/image-016.png)

# Appendix

## Database driver code

import env from '#start/env'

import app from '@adonisjs/core/services/app'

import { defineConfig } from '@adonisjs/lucid'

const dbConfig = defineConfig({

  connection: 'mysql',

  connections: {

    /\*

    |--------------------------------------------------------------------------

    | MySQL config

    |--------------------------------------------------------------------------

    |

    | Configuration for MySQL database. Make sure to install the driver

    | from npm when using this connection

    |

    | npm i mysql

    |

    \*/

    mysql: {

      client: 'mysql2',

      connection: {

        host: env.get('DB\_HOST'),

        port: 3306,

        user: env.get('DB\_USER'),

        password: env.get('DB\_PASSWORD', ''),

        database: env.get('DB\_DATABASE'),

      },

      migrations: {

        naturalSort: true,

      },

      healthCheck: false,

      debug: false,

    },

  },

})

/\* const dbConfig = defineConfig({

  connection: 'sqlite',

  connections: {

    sqlite: {

      client: 'better-sqlite3',

      connection: {

        filename: app.tmpPath('db.sqlite3'),

      },

      useNullAsDefault: true,

      migrations: {

        naturalSort: true,

        paths: \['database/migrations'\],

      },

    },

  },

}) \*/

export default dbConfig