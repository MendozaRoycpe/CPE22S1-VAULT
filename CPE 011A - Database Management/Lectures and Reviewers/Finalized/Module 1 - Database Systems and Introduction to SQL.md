---
type: lecture
course: CPE 011A
topic: Module 1 - Database Systems and Introduction to SQL
date: not provided
syllabus-week: 1
tags: [cpe011a, lecture, database, sql, module-1]
---
# Module 1: Database Systems and Introduction to SQL

> [!info] Source
> Module 1 slides "Introduction to Database Management Systems" by Engr. Jonathan V. Taylar (33 slides) and the textbook sections 1.1.1 to 1.3.3 of Coronel & Morris (2019), *Database Systems Design, Implementation, and Management*. The class date was not provided, so the note has no date prefix. Rename it to `YYYY-MM-DD Module 1 ...` when you know the date.

Course: [[CPE 011A Index]] | Slides: [[Module 1 - Introduction to Database Management Systems.pdf]]

## Objectives (from the slides)
1. Explain why databases matter, the types of databases, and the main functions and advantages of a DBMS
2. Compare manual and computerized file systems when designing database systems
3. Analyze how the systems and database development life cycles apply to designing database systems
4. Create, modify and delete a database
5. Insert, update and delete records

## Key Concepts
| Term | Definition | Example |
|---|---|---|
| Data | Raw facts that have not been processed to show their meaning | A table of student grades |
| Information | Data after processing, so that its meaning shows | How many students passed this semester |
| Knowledge | Familiarity and understanding of an environment, built from data and information | A business using pass/fail trends to decide |
| Database | A shared, integrated structure that stores end-user data and metadata | A school's student records |
| Metadata | Data about data; it lets the end-user data be integrated and managed | Column names and relationships in the data dictionary |
| DBMS | Programs that manage the database structure and control access to its data | MySQL, Microsoft Access, SQL Server, Oracle Database |
| Query | A specific request sent to the DBMS to read or change data | `SELECT ...`, `UPDATE ...` |
| SQL | Structured Query Language; the standard language relational databases use to query, manipulate and define data and control access | `CREATE TABLE Persons (...)` |
| Database design | Activities that plan the structure used to store and manage end-user data | Splitting one wide table into related tables |
| Data dictionary | The DBMS's store of data definitions and relationships | Table and column definitions |

## 1. Why Databases
- Data is everywhere. A person creates and uses data from a birth certificate to a death certificate.
- Databases store, manage and retrieve data very quickly, keep it persistent, and share it securely.
- The slides use a day in the life of "Suzan" to show how many databases one person touches in a day.
- Applications named: sales, accounting, human resources, manufacturing and online retail (enterprise information); banking, credit card transactions and finance; universities; airlines (among the first to use databases spread across several locations); telecommunications.

## 2. Data vs Information
Data must be formatted properly for storage, processing and presentation (for example, one date format). Raw grades tell little. Processing them answers questions such as how many passed, which course has the most failures, and who retook a course and now passed.

## 3. What a DBMS Does
The database is stored as files, and the DBMS is the only way to reach them. It sits between users or application programs and the data, translates requests into the operations needed, and hides internal complexity. Application programs can be written in languages such as Visual Basic, .NET, Java, C# or Python, or built with a DBMS utility.

**Advantages**
| Advantage | What it means |
|---|---|
| Improved data sharing | Users get better access to better-managed data |
| Improved data security | A framework to enforce privacy and security policies as more users access data |
| Better data integration | A wider, integrated view of the organization |
| Minimized data inconsistency | Different versions of the same data do not appear in different places |
| Improved data access | Quick answers to ad hoc queries |
| Improved decision making | Better-managed data gives better-quality information |
| Increased end-user productivity | Data plus tools lets users decide quickly |

**Functions**
| Function | Purpose |
|---|---|
| Data dictionary management | Stores definitions of data elements and relationships, so programs do not have to code them |
| Data storage management | Creates and manages the structures for storage, including forms, reports, validation rules and media |
| Data transformation and presentation | Converts entered data to the required structures and presents it in the user's logical format |
| Security management | Controls who can access which data and which operations (read, add, delete, modify) |
| Multiuser access control | Lets many users work at once without breaking integrity |
| Backup and recovery management | Keeps data safe and recoverable; the DBA runs backup and restore utilities |
| Data integrity management | Enforces integrity rules to cut redundancy and keep data consistent |
| Access languages and APIs | Provides a nonprocedural query language (SQL): say what to do, not how |
| Communication interfaces | Accepts requests over networks, such as web forms, published reports, and email links to other systems |

## 4. Types of Databases
| Classified by | Type | Description |
|---|---|---|
| Number of users | Single-user | One user at a time; others wait |
| | Multiuser | Many users at once. **Workgroup**: fewer than about 50 users or one department. **Enterprise**: more than 50, often hundreds, across departments |
| Location | Centralized | Data at a single site |
| | Distributed | Data spread across several sites |
| | Cloud | Created and maintained through cloud services such as Microsoft Azure or Amazon AWS |
| Type of data | General-purpose | Wide variety of data for many disciplines (census data, LexisNexis, ProQuest) |
| | Discipline-specific | Focused on a subject area (financial data, GIS, medical databases) |
| Intended use | Operational (transactional, OLTP, production) | Supports day-to-day operations; transactions are recorded accurately and immediately |
| | Analytical | Historical data and business metrics for tactical or strategic decisions |
| Structure of data | Unstructured | Raw state, as collected |
| | Structured | Formatted for storage, use and information generation |
| | Semi-structured | Partly processed, such as a web page; XML and JSON are common formats |

**XML vs JSON.** XML uses tags to group data. JSON (JavaScript Object Notation) uses key-value pairs, can be treated like a Python dictionary, and is widely used for web pages and NoSQL databases.

**Big data and NoSQL.** Social media produces data that grows exponentially. NoSQL ("Not only SQL") databases are not based on the traditional relational model and are built for large volume, variety and velocity of data.

**Database vs spreadsheet (slides).** Spreadsheets were designed for one user or a few users with little complex manipulation. Databases hold much larger organized collections and let many users query them at once, securely, with complex logic. The two differ in how data is stored and manipulated, who can access it, and how much it can hold.

## 5. Importance of Database Design
- Users of spreadsheets and desktop databases tend to copy their narrow view of data into one two-dimensional table. That is a poor design choice.
- Design must be careful: even a good DBMS performs poorly on a badly designed database.
- Easy-to-use DBMSs give a false sense of confidence; users can create objects but produce flawed, oversimplified structures that store data incorrectly.

![Figure 1.4 poor design](<../Raw/Module 1 Figures/Figure 1.4 Employee Skills Certification in a Poor Design.png>)

**Problems with the poor design (Figure 1.4)**
| Problem | Why |
|---|---|
| Alphabetical listing by last name is hard | Name is one column |
| Counting employees with a skill needs a custom program | The skill can sit in Skill1, Skill2 or Skill3, so each column must be counted and added |
| Inconsistent spelling | "Basic Database Manipulation" is also typed "Basic DB manipulation" |
| Adding a fourth or fifth skill changes the table structure | A new column is needed each time |
| Blank rows (rows 9 and 10) and many empty cells | Skills stored with no employee; unused columns |

**Good design (Figure 1.5):** split the data into three related tables, EMPLOYEE, SKILL and CERTIFIED. Skill names are consistent, employees sort alphabetically, and normalization (a later module) explains how to get there.

![Figure 1.5 good design](<../Raw/Module 1 Figures/Figure 1.5 Employee Skill Certifications in a Good Design.png>)

## 6. Problems with File System Data Processing
- **Manual systems:** paper files and cabinets. Fine for small data, but slow as organizations and reports grew.
- **Computerized file systems:** a data processing (DP) specialist wrote programs that tracked data and produced reports. The files copied the manual ones, each file had its own application program, and each file belonged to the person or department that ordered it.
- **Two views:** the DP specialist saw computer files built like manual files; end users felt cut off from their data and waited for the specialist to write programs for each new report.

| Problem (slides) | Meaning |
|---|---|
| Lengthy development times | Each new request needs new programs |
| Difficulty of getting quick answers | Ad hoc questions wait for programmers |
| Complex system administration | Many separate files and programs |
| Lack of security and limited data sharing | Files are owned and kept separately |
| Extensive programming | Every task is hand-coded |
| Structural and data dependence | Programs depend on how files are laid out |
| Data redundancy and inconsistency | The same data repeated and different in different files |
| Data-entry and integrity errors | No central rules to prevent them |
| Data anomalies | Update, insertion and deletion anomalies |

Databases do not remove these problems automatically; they make it easier to design solutions that avoid them. The slides also list the database system environment, the SDLC (systems development life cycle) and the DBLC (database life cycle), and database career opportunities.

## 7. Introduction to SQL
SQL was first developed at IBM in the 1970s, with Oracle as a major contributor, which led to the ANSI SQL standard. Companies such as IBM, Oracle and Microsoft added extensions.

| SQL category | Purpose |
|---|---|
| DDL, Data Definition Language | Create and change database objects (tables, indexes, views) and define access rights |
| DML, Data Manipulation Language | Insert, update, delete and retrieve data |
| TCL, Transaction Control Language | Control transactions |
| DCL, Data Control Language | Control access |

### 7.1 DDL commands
| Command | Use |
|---|---|
| `CREATE` | Create a database or object (table, index, function, view, stored procedure, trigger) |
| `DROP` | Delete an object |
| `ALTER` | Change the structure |
| `TRUNCATE` | Remove all records from a table, including the space they used, but keep the table |
| `COMMENT` | Add comments to the data dictionary |
| `RENAME` | Rename an existing object |

```sql
-- Databases
CREATE DATABASE databasename;
CREATE DATABASE IF NOT EXISTS testdb
  CHARACTER SET utf8mb4;          -- MySQL options: IF NOT EXISTS, CHARACTER SET, COLLATE
DROP DATABASE databasename;

-- Tables
CREATE TABLE Persons (
    PersonID int,
    LastName varchar(255),
    FirstName varchar(255),
    Address varchar(255),
    City varchar(255)
);
CREATE TABLE TestTable AS          -- copy of an existing table, filled with its values
    SELECT customername, contactname FROM customers;
DROP TABLE table_name;
TRUNCATE TABLE table_name;         -- deletes the data, keeps the table

-- Change a table
ALTER TABLE Customers ADD Email varchar(255);
ALTER TABLE Customers DROP COLUMN Email;                    -- some systems do not allow this
ALTER TABLE table_name MODIFY COLUMN column_name datatype;  -- change a column's data type
```

**MySQL client steps (textbook 1.3.1)**
1. Log in with an account that has the `CREATE DATABASE` privilege: `mysql -u root -p`, then type the password
2. Optional: `SHOW DATABASES;` lists databases on the server
3. `CREATE DATABASE testdb;` returns `Query OK, 1 row affected`
4. `SHOW CREATE DATABASE testdb;` shows the name, character set and collation
5. `USE testdb;` selects it (`Database changed`)
6. `exit` leaves the client

The database name must be unique on the server; creating an existing name gives an error unless `IF NOT EXISTS` is used. Without `CHARACTER SET` and `COLLATE`, the server defaults apply.

### 7.2 DML commands
```sql
INSERT INTO table_name (column1, column2, column3)
VALUES (value1, value2, value3);

INSERT INTO table_name              -- values for ALL columns, in column order
VALUES (value1, value2, value3);

UPDATE Customers
SET ContactName = 'Alfred Schmidt', City = 'Frankfurt'
WHERE CustomerID = 1;

DELETE FROM Customers WHERE CustomerName = 'Alfreds Futterkiste';
DELETE FROM Customers;              -- all rows deleted; table, attributes and indexes stay
```
Always include `WHERE` on `UPDATE` and `DELETE` unless you mean to change or remove every row.

## Worked Example: Counting a skill in each design
**Given:** Figures 1.4 and 1.5. In Figure 1.4, employee 09382 has "Basic Database Manipulation" in Skill2 and employee 06234 has "Basic DB manipulation" in Skill3. In Figure 1.5, Skill_ID 210 is Basic Database Manipulation, and the CERTIFIED table lists 210 for employees 06234 and 09382.

**Required:** the number of employees certified in Basic Database Manipulation.

**Solution:**
1. Poor design: an exact text match on the skill name finds only the row spelled in full, so the count is 1. A match must also cover "Basic DB manipulation", and it must be repeated for Skill1, Skill2 and Skill3.
2. Good design: one query on the CERTIFIED table, joined to SKILL.
```sql
SELECT COUNT(*)
FROM CERTIFIED c JOIN SKILL s ON s.Skill_ID = c.Skill_ID
WHERE s.Skill_Name = 'Basic Database Manipulation';
```
I ran this on the two matching rows from Figure 1.5 and it returns 2.

**Answer:** 2 employees. The good design gives the right count with one simple query, and the poor design undercounts.

> [!note] Figure data
> The two figures show different names for employee number 09382 (Susan Mathis in Figure 1.4, Jessica Johnson in Figure 1.5). This note uses employee numbers only.

## Persons, Dates, and Events
| Person or body | Date | What happened |
|---|---|---|
| Engr. Jonathan V. Taylar | Syllabus effective 1st Sem SY 2022-2023 | Faculty member who prepared the CPE 011 syllabus and the Module 1 slides |
| Coronel, C. & Morris, S. | 2019 | Authors of the textbook used for the figures and sections |
| IBM, with Oracle as a major contributor | 1970s | Developed SQL, which led to the ANSI SQL standard |
| Twitter | 2015 | Over 500 million tweets a day; its MySQL database for user content was often overloaded |
| Facebook | Not stated | Took in over 500 terabytes a day, stored over 100 petabytes in one file system, and scanned over 200 terabytes an hour |
| "Suzan" (slide example) | Not applicable | Illustrative person used to show one day of interaction with databases |

## Questions for Next Class
- How are the DBLC phases different from the SDLC phases?
- When is an XML or JSON store better than a relational table?
- What exactly makes an update, insertion or deletion anomaly?

## Summary
1. A DBMS sits between users and data, and gives sharing, security, integration and consistency that file systems lack.
2. Good database design (several related tables) prevents the counting, spelling and structure problems of a single wide table.
3. SQL is split into DDL (structure) and DML (data); `CREATE`, `ALTER`, `DROP`, `INSERT`, `UPDATE` and `DELETE` are the core commands of this module.
