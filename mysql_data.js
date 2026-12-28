/* MySQL roadmap. Fields: name, desc, qa, code, output, children (all optional except name). */
window.mysqlData = { "name": "The Ultimate MySQL Roadmap", "children": [
  { "name": "Introduction and Setup", "children": [
    { "name": "What is MySQL? Overview and RDBMS concepts", "children": [
      { "name": "A popular open-source Relational Database Management System (RDBMS)" },
      { "name": "It uses Structured Query Language (SQL) to manage data." }
    ] },
    { "name": "MySQL Editions (Community, Standard, Enterprise)", "code": "SELECT VERSION(), @@version_comment;   -- which edition and version am I on?", "output": "MySQL 8.0\n+-------------------------+-------------------+\n| VERSION()               | @@version_comment |\n+-------------------------+-------------------+\n| 8.0.46-0ubuntu0.24.04.6 | (Ubuntu)          |\n+-------------------------+-------------------+", "children": [
      { "name": "Community: Free, open-source version, ideal for learning & most apps." },
      { "name": "Enterprise: Paid, includes 24/7 support & advanced security features." }
    ] },
    { "name": "Install MySQL server & MySQL Workbench (or CLI)", "children": [
      { "name": "sudo apt install mysql-server", "children": [
        { "name": "# Installs on Debian/Ubuntu systems" },
        { "name": "# Then run: sudo mysql_secure_installation (root uses socket auth by default)" }
      ] },
      { "name": "brew install mysql", "code": "brew update && brew install mysql\nbrew services start mysql\nmysql_secure_installation", "children": [
        { "name": "# Installs on macOS via Homebrew" },
        { "name": "# Run `brew update` first for latest version" }
      ] },
      { "name": "Download MySQL installer (Windows)", "code": "winget install Oracle.MySQL\nmysql -u root -p", "children": [
        { "name": "# Use the official MySQL Installer from dev.mysql.com" },
        { "name": "# Workbench is often bundled" }
      ] }
    ] },
    { "name": "Connect to MySQL server", "children": [
      { "name": "mysql -u username -p", "children": [
        { "name": "mysql -u root -p" },
        { "name": "mysql -u app_user -p" }
      ] },
      { "name": "mysql -u username -p -h host -P 3306", "children": [
        { "name": "mysql -u admin -p -h db.example.com" },
        { "name": "mysql -u user1 -p -h 127.0.0.1 -P 3307" }
      ] },
      { "name": "mysql --protocol=socket -u root -p", "code": "mysql --protocol=socket -S /var/run/mysqld/mysqld.sock -u root -p", "children": [
        { "name": "# Connects via Unix socket file for local connections" },
        { "name": "# Faster than TCP/IP for local access" }
      ] }
    ] },
    { "name": "Basic client commands", "children": [
      { "name": "exit;", "children": [
        { "name": "# Closes the MySQL client session" },
        { "name": "mysql> exit;" }
      ] },
      { "name": "quit;", "children": [
        { "name": "# Also closes the session, synonym for exit" },
        { "name": "mysql> quit;" }
      ] },
      { "name": "\\? or help", "code": "help SELECT;\nhelp 'string functions';", "children": [
        { "name": "help;" },
        { "name": "help contents;" }
      ] },
      { "name": "status;", "code": "status;\nSELECT CONNECTION_ID(), CURRENT_USER(), DATABASE();", "children": [
        { "name": "# Shows server status, connection info, etc." },
        { "name": "status;" }
      ] },
      { "name": "\\s", "code": "\\s", "children": [
        { "name": "# Short command for status" },
        { "name": "\\s" }
      ] },
      { "name": "source file.sql;", "code": "source /path/to/file.sql;\nmysql -u root -p mydb < file.sql", "children": [
        { "name": "source /home/user/schema.sql;" },
        { "name": "source C:\\Users\\Admin\\Desktop\\data.sql;" }
      ] },
      { "name": "pager less -S", "code": "pager less -SFX\nSELECT * FROM information_schema.columns LIMIT 100;", "children": [
        { "name": "# Sets 'less' to handle long query outputs" },
        { "name": "# '-S' option disables line wrapping" }
      ] },
      { "name": "nopager;", "code": "nopager;", "children": [
        { "name": "# Disables the pager, prints all output" },
        { "name": "# Useful for scripting or small results" }
      ] }
    ] },
    { "name": "Server Configuration Files (my.cnf / my.ini)", "children": [
      { "name": "Main config file, located in /etc/mysql/my.cnf on Linux" },
      { "name": "Example: `innodb_buffer_pool_size = 2G` tunes memory usage." }
    ] },
    { "name": "Release model & versions", "desc": "MySQL ships LTS lines (8.4, 9.7) with fixes only, and Innovation releases with new features.", "children": [
      { "name": "MySQL 8.0", "desc": "Introduced CTEs, window functions, roles and the transactional data dictionary. Reached end of life in April 2026: plan an upgrade." },
      { "name": "MySQL 8.4 LTS", "desc": "First LTS line under the current model." },
      { "name": "MySQL 9.0 - 9.6 Innovation", "desc": "VECTOR type, JavaScript stored programs, JSON duality views; mysql_native_password removed in 9.0." },
      { "name": "MySQL 9.7 LTS", "desc": "Released April 2026. Hypergraph optimizer and JSON duality view DML reach Community Edition." },
      { "name": "MySQL 26.7 / 26.10 Innovation", "desc": "Calendar versioning (Year.Month.Patch) replaces 9.8 and later numbers." },
      { "name": "SELECT VERSION();", "desc": "Check the server version before using version-specific syntax.", "code": "SELECT VERSION(), @@version_comment;" }
    ] },
    { "name": "Run MySQL with Docker", "desc": "Fastest disposable learning environment.", "code": "docker run -d --name mysql-lab -e MYSQL_ROOT_PASSWORD='change-me' -p 3306:3306 mysql:9.7\ndocker exec -it mysql-lab mysql -u root -p" },
    { "name": "MySQL Shell (mysqlsh)", "desc": "Advanced client with SQL, JavaScript and Python modes plus dump, upgrade-check and cluster utilities.", "code": "mysqlsh root@localhost:3306 --sql" },
    { "name": "Secure a new installation", "desc": "Removes anonymous users and the test database, and sets root password policy.", "code": "sudo mysql_secure_installation" },
    { "name": "Server architecture", "desc": "Understand the path a query takes.", "code": "SHOW ENGINES;\nSHOW PROCESSLIST;\nSELECT @@default_storage_engine, @@innodb_buffer_pool_size, @@max_connections;", "output": "MySQL 8.0\n+--------------------+---------+----------------------------------------------------------------+--------------+------+------------+\n| Engine             | Support | Comment                                                        | Transactions | XA   | Savepoints |\n+--------------------+---------+----------------------------------------------------------------+--------------+------+------------+\n| ARCHIVE            | YES     | Archive storage engine                                         | NO           | NO   | NO         |\n| BLACKHOLE          | YES     | /dev/null storage engine (anything you write to it disappears) | NO           | NO   | NO         |\n| MRG_MYISAM         | YES     | Collection of identical MyISAM tables                          | NO           | NO   | NO         |\n| FEDERATED          | NO      | Federated MySQL storage engine                                 | NULL         | NULL | NULL       |\n| MyISAM             | YES     | MyISAM storage engine                                          | NO           | NO   | NO         |\n| PERFORMANCE_SCHEMA | YES     | Performance Schema                                             | NO           | NO   | NO         |\n| InnoDB             | DEFAULT | Supports transactions, row-level locking, and foreign keys     | YES          | YES  | YES        |\n| MEMORY             | YES     | Hash based, stored in memory, useful for temporary tables      | NO           | NO   | NO         |\n| CSV                | YES     | CSV storage engine                                             | NO           | NO   | NO         |\n+--------------------+---------+----------------------------------------------------------------+--------------+------+------------+\n+-----+-----------------+-----------+------+---------+------+------------------------+------------------+", "children": [
      { "name": "Connection layer", "desc": "Authentication, one thread per connection (or thread pool)." },
      { "name": "Parser & resolver", "desc": "Turns SQL text into a validated internal tree." },
      { "name": "Optimizer", "desc": "Chooses join order, access paths and join algorithms by estimated cost." },
      { "name": "Executor", "desc": "Iterator-based engine that runs the plan." },
      { "name": "Storage engine API", "desc": "InnoDB and others read and write the data." }
    ] }
  ] },
  { "name": "Basic Database Operations", "children": [
    { "name": "CREATE DATABASE", "children": [
      { "name": "CREATE DATABASE dbname;", "children": [
        { "name": "CREATE DATABASE sales_db;" },
        { "name": "CREATE DATABASE `user-management`;" }
      ] },
      { "name": "CREATE DATABASE IF NOT EXISTS dbname;", "children": [
        { "name": "CREATE DATABASE IF NOT EXISTS logs;" },
        { "name": "CREATE DATABASE IF NOT EXISTS staging_db;" }
      ] }
    ] },
    { "name": "SHOW DATABASES", "children": [
      { "name": "SHOW DATABASES;", "children": [
        { "name": "SHOW DATABASES;" },
        { "name": "SHOW SCHEMAS; /* Synonym */" }
      ] },
      { "name": "SHOW DATABASES LIKE 'pattern%';", "children": [
        { "name": "SHOW DATABASES LIKE 'prod%';" },
        { "name": "SHOW DATABASES LIKE '%db';" }
      ] }
    ] },
    { "name": "SHOW CREATE DATABASE", "children": [
      { "name": "SHOW CREATE DATABASE dbname;", "children": [
        { "name": "SHOW CREATE DATABASE sales_db;" },
        { "name": "SHOW CREATE DATABASE `user-management`;" }
      ] }
    ] },
    { "name": "USE database", "children": [
      { "name": "USE dbname;", "children": [
        { "name": "USE sales_db;" },
        { "name": "USE information_schema;" }
      ] },
      { "name": "SELECT DATABASE();", "children": [
        { "name": "-- To verify the currently selected database" },
        { "name": "SELECT DATABASE();" }
      ] }
    ] },
    { "name": "ALTER DATABASE", "children": [
      { "name": "ALTER DATABASE dbname CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;", "children": [
        { "name": "ALTER DATABASE sales_db CHARACTER SET = utf8mb4;" },
        { "name": "ALTER DATABASE logs COLLATE = utf8mb4_general_ci;" }
      ] }
    ] },
    { "name": "DROP DATABASE", "children": [
      { "name": "DROP DATABASE dbname;", "children": [
        { "name": "DROP DATABASE old_project;" },
        { "name": "DROP DATABASE test_db;" }
      ] },
      { "name": "DROP DATABASE IF EXISTS dbname;", "children": [
        { "name": "DROP DATABASE IF EXISTS temp_data;" },
        { "name": "DROP DATABASE IF EXISTS archived_logs;" }
      ] }
    ] }
  ] },
  { "name": "Table Basics", "children": [
    { "name": "CREATE TABLE", "children": [
      { "name": "CREATE TABLE tablename (col1 DATATYPE, col2 DATATYPE, ...);", "children": [
        { "name": "CREATE TABLE users (id INT, name VARCHAR(100));" },
        { "name": "CREATE TABLE products (sku VARCHAR(50), price DECIMAL(10,2));" }
      ] },
      { "name": "CREATE TABLE IF NOT EXISTS tablename (...);", "children": [
        { "name": "CREATE TABLE IF NOT EXISTS logs (msg TEXT, ts TIMESTAMP);" },
        { "name": "CREATE TABLE IF NOT EXISTS sessions (id VARCHAR(255), data BLOB);" }
      ] },
      { "name": "CREATE TABLE t AS SELECT ...;", "children": [
        { "name": "CREATE TABLE users_backup AS SELECT * FROM users;" },
        { "name": "CREATE TABLE high_value_orders AS SELECT * FROM orders WHERE amount > 1000;" }
      ] }
    ] },
    { "name": "SHOW TABLES", "children": [
      { "name": "SHOW TABLES;", "children": [
        { "name": "USE sales_db; SHOW TABLES;" },
        { "name": "SHOW TABLES FROM mysql;" }
      ] },
      { "name": "SHOW FULL TABLES;", "children": [
        { "name": "-- Shows table type (BASE TABLE or VIEW)" },
        { "name": "SHOW FULL TABLES FROM employees;" }
      ] }
    ] },
    { "name": "Describe Table Structure", "children": [
      { "name": "DESCRIBE tablename; (DESC)", "children": [
        { "name": "DESCRIBE users;" },
        { "name": "DESC products;" }
      ] },
      { "name": "SHOW CREATE TABLE tablename;", "children": [
        { "name": "SHOW CREATE TABLE users;" },
        { "name": "SHOW CREATE TABLE products;" }
      ] }
    ] },
    { "name": "ALTER TABLE (DDL changes)", "children": [
      { "name": "ADD COLUMN col DATATYPE", "children": [
        { "name": "ALTER TABLE users ADD COLUMN last_login_ip VARCHAR(45);" },
        { "name": "ALTER TABLE products ADD COLUMN weight_kg DECIMAL(5,2);" }
      ] },
      { "name": "DROP COLUMN col", "children": [
        { "name": "ALTER TABLE users DROP COLUMN old_address;" },
        { "name": "ALTER TABLE products DROP COLUMN temp_notes;" }
      ] },
      { "name": "MODIFY COLUMN col DATATYPE", "children": [
        { "name": "ALTER TABLE users MODIFY COLUMN name VARCHAR(150);" },
        { "name": "ALTER TABLE products MODIFY COLUMN price DECIMAL(12,2);" }
      ] },
      { "name": "CHANGE COLUMN old_name new_name DATATYPE", "children": [
        { "name": "ALTER TABLE users CHANGE COLUMN name full_name VARCHAR(150);" },
        { "name": "ALTER TABLE products CHANGE COLUMN sku product_sku VARCHAR(60);" }
      ] },
      { "name": "RENAME COLUMN old_name TO new_name (MySQL 8+)", "children": [
        { "name": "ALTER TABLE users RENAME COLUMN email TO email_address;" },
        { "name": "ALTER TABLE products RENAME COLUMN name TO product_name;" }
      ] },
      { "name": "RENAME TO new_table_name", "children": [
        { "name": "ALTER TABLE users RENAME TO customers;" },
        { "name": "ALTER TABLE products RENAME TO inventory;" }
      ] },
      { "name": "ADD CONSTRAINT ...", "children": [
        { "name": "ALTER TABLE orders ADD CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users(id);" },
        { "name": "ALTER TABLE products ADD CONSTRAINT chk_price CHECK (price > 0);" }
      ] },
      { "name": "DROP CONSTRAINT ...", "children": [
        { "name": "ALTER TABLE orders DROP FOREIGN KEY fk_user;" },
        { "name": "ALTER TABLE products DROP CHECK chk_price;" }
      ] }
    ] },
    { "name": "GENERATED COLUMNS (Stored/Virtual)", "children": [
      { "name": "fullName VARCHAR(255) AS (CONCAT(firstName, ' ', lastName))" },
      { "name": "priceWithTax DECIMAL(10,2) AS (price * 1.05) STORED" }
    ] },
    { "name": "DROP TABLE", "children": [
      { "name": "DROP TABLE tablename;", "children": [
        { "name": "DROP TABLE temp_users;" },
        { "name": "DROP TABLE old_logs;" }
      ] },
      { "name": "DROP TABLE IF EXISTS tablename;", "children": [
        { "name": "DROP TABLE IF EXISTS customers_backup;" },
        { "name": "DROP TABLE IF EXISTS `2023_sales_archive`;" }
      ] }
    ] },
    { "name": "TRUNCATE TABLE", "children": [
      { "name": "TRUNCATE TABLE tablename;", "children": [
        { "name": "TRUNCATE TABLE staging_uploads;" },
        { "name": "TRUNCATE TABLE logs;" }
      ] }
    ] }
  ] },
  { "name": "Data Types Overview", "children": [
    { "name": "Numeric types", "children": [
      { "name": "Integer Types", "children": [
        { "name": "INT / INTEGER", "code": "CREATE TABLE t_int (id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, qty INT NOT NULL DEFAULT 0);", "children": [
          { "name": "user_id INT PRIMARY KEY" },
          { "name": "product_count INTEGER DEFAULT 0" }
        ] },
        { "name": "TINYINT", "children": [
          { "name": "is_active TINYINT(1)" },
          { "name": "age TINYINT UNSIGNED /* 0 to 255 */" }
        ] },
        { "name": "SMALLINT", "code": "CREATE TABLE t_small (year_founded SMALLINT UNSIGNED);", "children": [
          { "name": "category_id SMALLINT" },
          { "name": "year_published SMALLINT UNSIGNED" }
        ] },
        { "name": "MEDIUMINT", "code": "CREATE TABLE t_medium (city_population MEDIUMINT UNSIGNED);", "children": [
          { "name": "view_count MEDIUMINT" },
          { "name": "zip_code MEDIUMINT UNSIGNED" }
        ] },
        { "name": "BIGINT", "code": "CREATE TABLE t_big (event_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY);", "children": [
          { "name": "world_population BIGINT" },
          { "name": "transaction_id BIGINT UNSIGNED" }
        ] }
      ] },
      { "name": "DECIMAL(precision,scale)", "children": [
        { "name": "price DECIMAL(10, 2)" },
        { "name": "latitude DECIMAL(9, 6)" }
      ] },
      { "name": "Floating-Point Types", "children": [
        { "name": "FLOAT", "children": [
          { "name": "score FLOAT" },
          { "name": "avg_rating DECIMAL(3,2) /* FLOAT(M,D) is deprecated */" }
        ] },
        { "name": "DOUBLE", "code": "CREATE TABLE t_double (reading DOUBLE);\nSELECT 0.1E0 + 0.2E0 = 0.3E0 AS approx_equal, 0.1 + 0.2 = 0.3 AS exact_equal;", "output": "MySQL 8.0\n+--------------+-------------+\n| approx_equal | exact_equal |\n+--------------+-------------+\n|            0 |           1 |\n+--------------+-------------+", "children": [
          { "name": "measurement DOUBLE" },
          { "name": "scientific_value DOUBLE PRECISION" }
        ] }
      ] },
      { "name": "BIT(n)", "children": [
        { "name": "flags BIT(8) /* for 8 flags */" },
        { "name": "is_active BIT(1)" }
      ] }
    ] },
    { "name": "String types", "children": [
      { "name": "CHAR(n)", "children": [
        { "name": "country_code CHAR(2)" },
        { "name": "state CHAR(2)" }
      ] },
      { "name": "VARCHAR(n)", "children": [
        { "name": "name VARCHAR(100)" },
        { "name": "email VARCHAR(255)" }
      ] },
      { "name": "Large Text Types", "children": [
        { "name": "TINYTEXT", "code": "CREATE TABLE t_tt (note TINYTEXT);  -- up to 255 bytes", "children": [
          { "name": "short_comment TINYTEXT /* Max 255 chars */" },
          { "name": "tweet TINYTEXT" }
        ] },
        { "name": "TEXT", "code": "CREATE TABLE t_tx (body TEXT, INDEX (body(100)));  -- up to 64 KB, prefix index", "children": [
          { "name": "blog_post TEXT /* Max 64KB */" },
          { "name": "article_body TEXT" }
        ] },
        { "name": "MEDIUMTEXT", "code": "CREATE TABLE t_mt (article MEDIUMTEXT);  -- up to 16 MB", "children": [
          { "name": "book_chapter MEDIUMTEXT /* Max 16MB */" },
          { "name": "session_data MEDIUMTEXT" }
        ] },
        { "name": "LONGTEXT", "code": "CREATE TABLE t_lt (dump LONGTEXT);  -- up to 4 GB", "children": [
          { "name": "legal_document LONGTEXT /* Max 4GB */" },
          { "name": "full_log_data LONGTEXT" }
        ] }
      ] },
      { "name": "ENUM('val1', 'val2', ...)", "children": [
        { "name": "status ENUM('pending', 'approved', 'rejected')" },
        { "name": "priority ENUM('low', 'medium', 'high')" }
      ] },
      { "name": "SET('val1', 'val2', ...)", "children": [
        { "name": "permissions SET('read', 'write', 'execute')" },
        { "name": "toppings SET('cheese', 'pepperoni', 'mushrooms')" }
      ] }
    ] },
    { "name": "Date and Time types", "children": [
      { "name": "DATE", "code": "CREATE TABLE t_date (dob DATE);\nINSERT INTO t_date VALUES ('1998-07-21');\nSELECT dob, TIMESTAMPDIFF(YEAR, dob, CURDATE()) AS age FROM t_date;", "output": "MySQL 8.0\n+------------+------+\n| dob        | age  |\n+------------+------+\n| 1998-07-21 |   28 |\n+------------+------+", "children": [
        { "name": "birth_date DATE" },
        { "name": "order_date DATE" }
      ] },
      { "name": "DATETIME", "code": "CREATE TABLE t_dt (created DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3), updated DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3));", "children": [
        { "name": "event_start DATETIME" },
        { "name": "created_at DATETIME" }
      ] },
      { "name": "TIMESTAMP (auto-updating)", "children": [
        { "name": "last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP" },
        { "name": "created_at TIMESTAMP DEFAULT NOW()" }
      ] },
      { "name": "TIME", "code": "CREATE TABLE t_time (duration TIME);\nINSERT INTO t_time VALUES ('36:15:00');\nSELECT TIME_TO_SEC(duration) FROM t_time;", "output": "MySQL 8.0\n+-----------------------+\n| TIME_TO_SEC(duration) |\n+-----------------------+\n|                130500 |\n+-----------------------+", "children": [
        { "name": "opening_hour TIME" },
        { "name": "appointment_time TIME" }
      ] },
      { "name": "YEAR", "code": "CREATE TABLE t_year (model_year YEAR);", "children": [
        { "name": "model_year YEAR" },
        { "name": "publication_year YEAR" }
      ] }
    ] },
    { "name": "Binary & Other types", "children": [
      { "name": "BOOLEAN or TINYINT(1)", "children": [
        { "name": "is_active BOOLEAN" },
        { "name": "has_paid TINYINT(1)" }
      ] },
      { "name": "Binary Large Objects (BLOBs)", "children": [
        { "name": "TINYBLOB", "code": "CREATE TABLE t_tb (token TINYBLOB);  -- up to 255 bytes", "children": [
          { "name": "thumbnail TINYBLOB /* Max 255 bytes */" },
          { "name": "small_icon TINYBLOB" }
        ] },
        { "name": "BLOB", "code": "CREATE TABLE t_b (payload BLOB);  -- up to 64 KB", "children": [
          { "name": "profile_picture BLOB /* Max 64KB */" },
          { "name": "medium_image BLOB" }
        ] },
        { "name": "MEDIUMBLOB", "code": "CREATE TABLE t_mb (image MEDIUMBLOB);  -- up to 16 MB", "children": [
          { "name": "audio_file MEDIUMBLOB /* Max 16MB */" },
          { "name": "short_video MEDIUMBLOB" }
        ] },
        { "name": "LONGBLOB", "code": "CREATE TABLE t_lb (video LONGBLOB);  -- up to 4 GB", "children": [
          { "name": "file_content LONGBLOB /* Max 4GB */" },
          { "name": "backup_data LONGBLOB" }
        ] }
      ] }
    ] },
    { "name": "JSON data type (MySQL 5.7+)", "children": [
      { "name": "COLUMN json_col JSON", "code": "CREATE TABLE t_json (id INT PRIMARY KEY, doc JSON, city VARCHAR(30) AS (doc->>'$.city') STORED, INDEX (city));\nINSERT INTO t_json (id, doc) VALUES (1, '{\"city\":\"Pune\",\"tags\":[\"a\"]}');\nSELECT city, doc->'$.tags[0]' FROM t_json;", "output": "MySQL 8.0\n+------+------------------+\n| city | doc->'$.tags[0]' |\n+------+------------------+\n| Pune | \"a\"              |\n+------+------------------+", "children": [
        { "name": "attributes JSON" },
        { "name": "metadata JSON" }
      ] }
    ] },
    { "name": "Spatial data types (GIS)", "children": [
      { "name": "GEOMETRY", "code": "CREATE TABLE t_geo (g GEOMETRY NOT NULL SRID 4326, SPATIAL INDEX (g));", "children": [
        { "name": "shape GEOMETRY" },
        { "name": "area GEOMETRY" }
      ] },
      { "name": "POINT", "code": "CREATE TABLE t_pt (loc POINT NOT NULL SRID 4326, SPATIAL INDEX (loc));\nINSERT INTO t_pt VALUES (ST_SRID(POINT(77.59, 12.97), 4326));\nSELECT ST_Latitude(loc), ST_Longitude(loc) FROM t_pt;", "output": "MySQL 8.0\n+------------------+-------------------+\n| ST_Latitude(loc) | ST_Longitude(loc) |\n+------------------+-------------------+\n|            12.97 |             77.59 |\n+------------------+-------------------+", "children": [
        { "name": "location POINT" },
        { "name": "store_coords POINT" }
      ] },
      { "name": "LINESTRING", "code": "SELECT ST_Length(ST_GeomFromText('LINESTRING(0 0, 3 4)')) AS len;", "output": "MySQL 8.0\n+------+\n| len  |\n+------+\n|    5 |\n+------+", "children": [
        { "name": "route LINESTRING" },
        { "name": "river_path LINESTRING" }
      ] },
      { "name": "POLYGON", "code": "SELECT ST_Contains(ST_GeomFromText('POLYGON((0 0,10 0,10 10,0 10,0 0))'), POINT(5,5)) AS inside;", "output": "MySQL 8.0\n+--------+\n| inside |\n+--------+\n|      1 |\n+--------+", "children": [
        { "name": "delivery_zone POLYGON" },
        { "name": "property_boundary POLYGON" }
      ] }
    ] },
    { "name": "Character Sets and Collations", "children": [
      { "name": "Character Set (e.g. utf8mb4)", "children": [
        { "name": "-- Handles full Unicode, including emojis" },
        { "name": "CREATE DATABASE db CHARACTER SET utf8mb4;" }
      ] },
      { "name": "Collation (e.g. utf8mb4_unicode_ci)", "children": [
        { "name": "-- `_ci` means case-insensitive sorting" },
        { "name": "CREATE TABLE t (col VARCHAR(255) COLLATE utf8mb4_bin); /* binary/case-sensitive */" }
      ] },
      { "name": "Setting on server, db, table, column", "code": "CREATE DATABASE IF NOT EXISTS app CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;\nCREATE TABLE app.u (name VARCHAR(50) COLLATE utf8mb4_0900_as_cs) DEFAULT CHARSET=utf8mb4;\nSHOW VARIABLES LIKE 'character_set%';", "output": "MySQL 8.0\n+--------------------------+----------------------------+\n| Variable_name            | Value                      |\n+--------------------------+----------------------------+\n| character_set_client     | utf8mb4                    |\n| character_set_connection | utf8mb4                    |\n| character_set_database   | utf8mb4                    |\n| character_set_filesystem | binary                     |\n| character_set_results    | utf8mb4                    |\n| character_set_server     | utf8mb4                    |\n| character_set_system     | utf8mb3                    |\n| character_sets_dir       | /usr/share/mysql/charsets/ |\n+--------------------------+----------------------------+", "children": [
        { "name": "-- Best practice: Set at database level" },
        { "name": "-- Override at column level for specific needs" }
      ] }
    ] },
    { "name": "VECTOR (9.0+)", "desc": "Stores float embeddings for AI similarity search. InnoDB only.", "children": [
      { "name": "Define and load", "desc": "STRING_TO_VECTOR converts text such as '[1,2,3]' to VECTOR.", "code": "CREATE TABLE docs (id BIGINT PRIMARY KEY, embedding VECTOR(3));\nINSERT INTO docs VALUES (1, STRING_TO_VECTOR('[0.1,0.2,0.3]'));" },
      { "name": "Inspect", "desc": "VECTOR_TO_STRING and VECTOR_DIM read vectors back.", "code": "SELECT VECTOR_TO_STRING(embedding), VECTOR_DIM(embedding) FROM docs;" },
      { "name": "Distance functions", "desc": "DISTANCE() / VECTOR_DISTANCE() is limited to HeatWave and Enterprise offerings, not Community." }
    ] },
    { "name": "Choosing types well", "desc": "Use the smallest type that fits: DECIMAL for money, DATETIME for wall-clock time, TIMESTAMP for instants (range ends in 2038).", "code": "CREATE TABLE good_types (\n  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,\n  price DECIMAL(12,2) NOT NULL,          -- money: never FLOAT\n  status ENUM('new','paid','shipped') NOT NULL,\n  is_active BOOLEAN NOT NULL DEFAULT TRUE,\n  created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)\n);" },
    { "name": "FLOAT(M,D) is deprecated", "desc": "Declare FLOAT or DOUBLE without digits, or use DECIMAL(M,D).", "code": "-- avoid: price FLOAT(10,2)\nCREATE TABLE t_dec (price DECIMAL(10,2), ratio FLOAT);" }
  ] },
  { "name": "Basic Data Manipulation (DML)", "children": [
    { "name": "INSERT", "children": [
      { "name": "INSERT INTO tablename (col1, col2) VALUES (val1, val2);", "children": [
        { "name": "INSERT INTO users (name, email) VALUES ('John Doe', 'john.doe@example.com');" },
        { "name": "INSERT INTO products (sku, price) VALUES ('A-123', 99.99);" }
      ] },
      { "name": "INSERT INTO tablename VALUES (val1, val2, ...);", "children": [
        { "name": "INSERT INTO users VALUES (1, 'Jane Smith', 'jane.s@example.com', NOW());" },
        { "name": "-- Requires values for ALL columns in order" }
      ] },
      { "name": "INSERT INTO t (c1, c2) SELECT cA, cB FROM other;", "children": [
        { "name": "INSERT INTO customers (name) SELECT user_name FROM old_users;" },
        { "name": "INSERT INTO archive (id, data) SELECT id, data FROM logs WHERE date < '2023-01-01';" }
      ] },
      { "name": "INSERT IGNORE ...", "children": [
        { "name": "-- Prevents errors on duplicate unique keys, just skips the row" },
        { "name": "INSERT IGNORE INTO emails (email) VALUES ('test@example.com');" }
      ] },
      { "name": "REPLACE INTO ...", "children": [
        { "name": "-- Deletes and re-inserts a row if a unique key matches" },
        { "name": "REPLACE INTO user_settings (user_id, theme) VALUES (1, 'dark');" }
      ] },
      { "name": "INSERT ... ON DUPLICATE KEY UPDATE ...", "children": [
        { "name": "INSERT INTO scores (user_id, score) VALUES(1, 100) ON DUPLICATE KEY UPDATE score = score + 100;" },
        { "name": "-- Preferred way to upsert data" }
      ] },
      { "name": "Row alias upsert (8.0.20+)", "desc": "Replaces the deprecated VALUES() function in ON DUPLICATE KEY UPDATE.", "code": "INSERT INTO scores (user_id, score) VALUES (1, 100) AS new\nON DUPLICATE KEY UPDATE score = scores.score + new.score;" },
      { "name": "Multi-row insert", "desc": "Far faster than one statement per row.", "code": "INSERT INTO t (a, b) VALUES (1,'x'), (2,'y'), (3,'z');" }
    ] },
    { "name": "SELECT", "children": [
      { "name": "SELECT * FROM tablename;", "children": [
        { "name": "SELECT * FROM users;" },
        { "name": "SELECT * FROM products;" }
      ] },
      { "name": "SELECT col1, col2 FROM tablename WHERE ...;", "children": [
        { "name": "SELECT name, email FROM users WHERE id = 1;" },
        { "name": "SELECT sku, price FROM products WHERE is_active = TRUE;" }
      ] },
      { "name": "SELECT DISTINCT col FROM tablename;", "children": [
        { "name": "SELECT DISTINCT country FROM users;" },
        { "name": "SELECT DISTINCT category FROM products;" }
      ] }
    ] },
    { "name": "UPDATE", "children": [
      { "name": "UPDATE tablename SET col1 = val1 WHERE condition;", "children": [
        { "name": "UPDATE users SET email = 'new.email@example.com' WHERE id = 1;" },
        { "name": "UPDATE products SET price = 49.99 WHERE sku = 'B-456';" }
      ] },
      { "name": "UPDATE tablename SET col = col + 1 WHERE ...;", "children": [
        { "name": "UPDATE products SET stock = stock - 1 WHERE id = 10;" },
        { "name": "UPDATE users SET login_count = login_count + 1 WHERE id = 5;" }
      ] }
    ] },
    { "name": "DELETE vs TRUNCATE", "children": [
      { "name": "DELETE FROM tablename WHERE condition;", "children": [
        { "name": "DELETE FROM logs WHERE log_date < '2024-01-01';" },
        { "name": "DELETE FROM users WHERE is_active = 0;" }
      ] },
      { "name": "TRUNCATE TABLE tablename; (faster, resets auto-increment)", "children": [
        { "name": "TRUNCATE TABLE staging_data;" },
        { "name": "TRUNCATE TABLE sessions;" }
      ] }
    ] },
    { "name": "Multi-table UPDATE and DELETE", "desc": "Change rows using a join.", "code": "UPDATE orders o JOIN customers c ON c.id = o.customer_id\nSET o.priority = 1 WHERE c.tier = 'gold';\nDELETE o FROM orders o LEFT JOIN customers c ON c.id = o.customer_id WHERE c.id IS NULL;" },
    { "name": "Delete in batches", "desc": "Keeps transactions, locks and replication lag small.", "code": "DELETE FROM logs WHERE created_at < '2026-01-01' ORDER BY id LIMIT 10000;" }
  ] },
  { "name": "Filtering and Sorting Data", "children": [
    { "name": "WHERE clause", "children": [
      { "name": "SELECT * FROM t WHERE col = 1;", "children": [
        { "name": "SELECT * FROM products WHERE category_id = 5;" },
        { "name": "SELECT * FROM users WHERE status = 'active';" }
      ] },
      { "name": "SELECT * FROM t WHERE col <> 1 OR col != 1;", "children": [
        { "name": "SELECT * FROM users WHERE country <> 'USA';" },
        { "name": "SELECT * FROM orders WHERE status != 'shipped';" }
      ] }
    ] },
    { "name": "Comparison Operators", "children": [
      { "name": "= (Equal)", "children": [
        { "name": "WHERE status = 'shipped'" },
        { "name": "WHERE user_id = 101" }
      ] },
      { "name": "<> or != (Not Equal)", "children": [
        { "name": "WHERE status <> 'shipped'" },
        { "name": "WHERE user_id != 101" }
      ] },
      { "name": "> (Greater than)", "code": "SELECT name, salary FROM emp WHERE salary > 80000;", "output": "MySQL 8.0\n+-------+--------+\n| name  | salary |\n+-------+--------+\n| Asha  | 120000 |\n| Bilal |  90000 |\n| Chen  |  90000 |\n| Gopal |  95000 |\n+-------+--------+", "children": [
        { "name": "WHERE price > 99.99" },
        { "name": "WHERE quantity > 0" }
      ] },
      { "name": "< (Less than)", "code": "SELECT name, salary FROM emp WHERE salary < 70000;", "output": "MySQL 8.0\n+------+--------+\n| name | salary |\n+------+--------+\n| Eli  |  65000 |\n| Hana |  50000 |\n+------+--------+", "children": [
        { "name": "WHERE price < 10.00" },
        { "name": "WHERE stock < 5" }
      ] },
      { "name": ">= (Greater than or equal)", "children": [
        { "name": "WHERE price >= 50.00" },
        { "name": "WHERE rating >= 4.5" }
      ] },
      { "name": "<= (Less than or equal)", "children": [
        { "name": "WHERE price <= 100.00" },
        { "name": "WHERE discount <= 0.5" }
      ] }
    ] },
    { "name": "Value Range & Set Operators", "children": [
      { "name": "BETWEEN", "code": "SELECT name FROM emp WHERE salary BETWEEN 65000 AND 90000;   -- both ends included", "output": "MySQL 8.0\n+-------+\n| name  |\n+-------+\n| Bilal |\n| Chen  |\n| Dina  |\n| Eli   |\n| Farah |\n+-------+", "children": [
        { "name": "WHERE price BETWEEN 50 AND 100;" },
        { "name": "WHERE order_date BETWEEN '2024-01-01' AND '2024-01-31';" }
      ] },
      { "name": "NOT BETWEEN", "code": "SELECT name FROM emp WHERE salary NOT BETWEEN 65000 AND 90000;", "output": "MySQL 8.0\n+-------+\n| name  |\n+-------+\n| Asha  |\n| Gopal |\n| Hana  |\n+-------+", "children": [
        { "name": "WHERE price NOT BETWEEN 50 AND 100;" },
        { "name": "WHERE user_id NOT BETWEEN 1000 AND 2000;" }
      ] },
      { "name": "IN (...)", "children": [
        { "name": "WHERE category IN ('electronics', 'books', 'home');" },
        { "name": "WHERE user_id IN (1, 5, 12);" }
      ] },
      { "name": "NOT IN (...)", "children": [
        { "name": "WHERE category NOT IN ('clothing', 'toys');" },
        { "name": "WHERE status NOT IN ('cancelled', 'returned');" }
      ] }
    ] },
    { "name": "Pattern Matching Operators", "children": [
      { "name": "LIKE (Wildcards: %, _)", "code": "SELECT name FROM emp WHERE name LIKE 'A%';\nSELECT name FROM emp WHERE name LIKE '_h%';\nSELECT '50%' LIKE '50\\%' AS literal_percent;", "output": "MySQL 8.0\n+------+\n| name |\n+------+\n| Asha |\n+------+\n+------+\n| name |\n+------+\n| Chen |\n+------+\n+-----------------+\n| literal_percent |\n+-----------------+\n|               1 |", "children": [
        { "name": "WHERE email LIKE '%@gmail.com';" },
        { "name": "WHERE sku LIKE 'AB-___-X';" }
      ] },
      { "name": "REGEXP 'regex'", "children": [
        { "name": "WHERE phone_number REGEXP '^[0-9]{10}$';" },
        { "name": "WHERE name REGEXP '^J(a|o)ne?';" }
      ] },
      { "name": "SOUNDS LIKE", "code": "SELECT name FROM emp WHERE name SOUNDS LIKE 'Asha';", "output": "MySQL 8.0\n+------+\n| name |\n+------+\n| Asha |\n+------+", "children": [
        { "name": "WHERE last_name SOUNDS LIKE 'Smith'; /* Matches Smyth */" },
        { "name": "WHERE first_name SOUNDS LIKE 'Jon';" }
      ] }
    ] },
    { "name": "NULL Value Operators", "children": [
      { "name": "IS NULL", "code": "SELECT name FROM emp WHERE dept_id IS NULL;", "output": "MySQL 8.0\n+------+\n| name |\n+------+\n| Hana |\n+------+", "children": [
        { "name": "WHERE shipped_date IS NULL;" },
        { "name": "WHERE middle_name IS NULL;" }
      ] },
      { "name": "IS NOT NULL", "code": "SELECT name FROM emp WHERE manager_id IS NOT NULL;", "output": "MySQL 8.0\n+-------+\n| name  |\n+-------+\n| Bilal |\n| Chen  |\n| Dina  |\n| Eli   |\n| Farah |\n| Gopal |\n| Hana  |\n+-------+", "children": [
        { "name": "WHERE email IS NOT NULL;" },
        { "name": "WHERE updated_at IS NOT NULL;" }
      ] }
    ] },
    { "name": "Logical operators", "children": [
      { "name": "AND", "children": [
        { "name": "WHERE country = 'USA' AND state = 'CA';" },
        { "name": "WHERE price > 100 AND stock > 0;" }
      ] },
      { "name": "OR", "children": [
        { "name": "WHERE is_admin = 1 OR is_editor = 1;" },
        { "name": "WHERE status = 'shipped' OR status = 'delivered';" }
      ] },
      { "name": "NOT", "children": [
        { "name": "WHERE NOT country = 'USA';" },
        { "name": "WHERE email IS NOT NULL;" }
      ] },
      { "name": "XOR", "children": [
        { "name": "-- Logical exclusive OR" },
        { "name": "SELECT 1 XOR 1, 1 XOR 0, 0 XOR 1, 0 XOR 0; /* 0, 1, 1, 0 */" }
      ] }
    ] },
    { "name": "ORDER BY", "children": [
      { "name": "ORDER BY col1 ASC, col2 DESC", "code": "SELECT name, dept_id, salary FROM emp ORDER BY dept_id IS NULL, dept_id ASC, salary DESC;", "output": "MySQL 8.0\n+-------+---------+--------+\n| name  | dept_id | salary |\n+-------+---------+--------+\n| Asha  |       1 | 120000 |\n| Bilal |       1 |  90000 |\n| Chen  |       1 |  90000 |\n| Dina  |       2 |  70000 |\n| Eli   |       2 |  65000 |\n| Gopal |       3 |  95000 |\n| Farah |       3 |  80000 |\n| Hana  |    NULL |  50000 |\n+-------+---------+--------+", "children": [
        { "name": "ORDER BY last_name ASC, first_name ASC;" },
        { "name": "ORDER BY order_date DESC, total_price DESC;" }
      ] },
      { "name": "ORDER BY FIELD(col, 'v1', 'v2', ...)", "children": [
        { "name": "ORDER BY FIELD(status, 'pending', 'processing', 'shipped');" },
        { "name": "ORDER BY FIELD(priority, 'high', 'medium', 'low');" }
      ] }
    ] },
    { "name": "LIMIT and OFFSET", "children": [
      { "name": "LIMIT n", "children": [
        { "name": "SELECT * FROM products ORDER BY price DESC LIMIT 10;" },
        { "name": "SELECT * FROM articles ORDER BY published_date DESC LIMIT 5;" }
      ] },
      { "name": "LIMIT n OFFSET x", "children": [
        { "name": "-- For pagination: page 3 with 10 items per page" },
        { "name": "SELECT * FROM logs LIMIT 10 OFFSET 20;" }
      ] },
      { "name": "LIMIT x, n", "children": [
        { "name": "-- Alternative syntax for LIMIT...OFFSET" },
        { "name": "SELECT * FROM logs LIMIT 20, 10;" }
      ] }
    ] }
  ] },
  { "name": "Aggregate Functions and Grouping", "children": [
    { "name": "Aggregate functions", "children": [
      { "name": "COUNT(col) / COUNT(*)", "children": [
        { "name": "SELECT COUNT(*) FROM users;" },
        { "name": "SELECT COUNT(DISTINCT country) FROM users;" }
      ] },
      { "name": "SUM(col)", "children": [
        { "name": "SELECT SUM(amount) FROM orders;" },
        { "name": "SELECT SUM(quantity) FROM order_items WHERE product_id = 5;" }
      ] },
      { "name": "AVG(col)", "children": [
        { "name": "SELECT AVG(price) FROM products;" },
        { "name": "SELECT AVG(score) FROM user_ratings;" }
      ] },
      { "name": "MIN(col)", "children": [
        { "name": "SELECT MIN(order_date) FROM orders;" },
        { "name": "SELECT MIN(price) FROM products WHERE category = 'books';" }
      ] },
      { "name": "MAX(col)", "children": [
        { "name": "SELECT MAX(order_date) FROM orders;" },
        { "name": "SELECT MAX(price) FROM products;" }
      ] },
      { "name": "GROUP_CONCAT(col)", "children": [
        { "name": "SELECT GROUP_CONCAT(product_name) FROM products GROUP BY category;" },
        { "name": "SELECT GROUP_CONCAT(tag SEPARATOR ' | ') FROM tags;" }
      ] },
      { "name": "STDDEV(col)", "children": [
        { "name": "SELECT STDDEV(price) FROM products;" },
        { "name": "SELECT STD(order_total) FROM orders;" }
      ] },
      { "name": "VARIANCE(col)", "children": [
        { "name": "SELECT VARIANCE(price) FROM products;" },
        { "name": "SELECT VARIANCE(order_total) FROM orders;" }
      ] }
    ] },
    { "name": "GROUP BY", "children": [
      { "name": "GROUP BY col1, col2", "children": [
        { "name": "SELECT country, COUNT(*) FROM users GROUP BY country;" },
        { "name": "SELECT category, AVG(price) FROM products GROUP BY category;" }
      ] },
      { "name": "GROUP BY col WITH ROLLUP", "children": [
        { "name": "-- Adds a summary row with the grand total" },
        { "name": "SELECT country, COUNT(*) FROM users GROUP BY country WITH ROLLUP;" }
      ] }
    ] },
    { "name": "HAVING", "children": [
      { "name": "HAVING COUNT(*) > 1", "children": [
        { "name": "SELECT email FROM users GROUP BY email HAVING COUNT(*) > 1;" },
        { "name": "SELECT category, AVG(price) FROM products GROUP BY category HAVING AVG(price) > 100;" }
      ] }
    ] },
    { "name": "DISTINCT", "children": [
      { "name": "SELECT DISTINCT col FROM t", "children": [
        { "name": "SELECT DISTINCT city FROM customers;" },
        { "name": "SELECT COUNT(DISTINCT user_id) FROM logs;" }
      ] }
    ] },
    { "name": "Conditional aggregation", "desc": "Pivot rows into columns in one pass.", "code": "SELECT region,\n  SUM(CASE WHEN yr = 2025 THEN amount ELSE 0 END) AS y2025,\n  SUM(CASE WHEN yr = 2026 THEN amount ELSE 0 END) AS y2026\nFROM sales GROUP BY region;" },
    { "name": "GROUPING()", "desc": "Tells ROLLUP summary rows apart from real NULLs.", "code": "SELECT IF(GROUPING(country), 'ALL', country) AS c, COUNT(*) FROM users GROUP BY country WITH ROLLUP;" },
    { "name": "JSON_ARRAYAGG / JSON_OBJECTAGG", "desc": "Aggregate rows into JSON.", "code": "SELECT dept, JSON_ARRAYAGG(name) FROM emp GROUP BY dept;" }
  ] },
  { "name": "Advanced SELECT Statements", "children": [
    { "name": "Aliases", "children": [
      { "name": "SELECT col AS alias FROM t AS t1", "children": [
        { "name": "SELECT u.id, u.name FROM users AS u;" },
        { "name": "SELECT p.product_name AS name, p.price AS cost FROM products p;" }
      ] }
    ] },
    { "name": "Joins", "children": [
      { "name": "INNER JOIN", "children": [
        { "name": "SELECT * FROM a INNER JOIN b ON a.id = b.a_id;", "children": [
          { "name": "SELECT u.name, o.id FROM users u INNER JOIN orders o ON u.id = o.user_id;" },
          { "name": "-- Get products and their category names" }
        ] },
        { "name": "SELECT * FROM a JOIN b USING(common_col);", "children": [
          { "name": "SELECT * FROM products JOIN categories USING(category_id);" },
          { "name": "-- Requires columns to have the same name" }
        ] }
      ] },
      { "name": "LEFT JOIN (LEFT OUTER JOIN)", "children": [
        { "name": "-- Select all users and any orders they may have" },
        { "name": "SELECT u.name, o.id FROM users u LEFT JOIN orders o ON u.id = o.user_id;" }
      ] },
      { "name": "RIGHT JOIN (RIGHT OUTER JOIN)", "children": [
        { "name": "-- Select all orders and the user who placed them (if any)" },
        { "name": "SELECT u.name, o.id FROM users u RIGHT JOIN orders o ON u.id = o.user_id;" }
      ] },
      { "name": "FULL OUTER JOIN (via UNION)", "children": [
        { "name": "-- Not natively supported, emulated with LEFT and RIGHT JOINs" },
        { "name": "SELECT ... FROM a LEFT JOIN b ... UNION SELECT ... FROM a RIGHT JOIN b ...;" }
      ] },
      { "name": "CROSS JOIN", "children": [
        { "name": "-- Cartesian product: every row from table A with every row from table B" },
        { "name": "SELECT u.name, p.name FROM users u CROSS JOIN products p;" }
      ] },
      { "name": "NATURAL JOIN", "children": [
        { "name": "-- Joins on all columns with the same name, generally avoided" },
        { "name": "SELECT * FROM products NATURAL JOIN categories;" }
      ] },
      { "name": "SELF JOIN", "children": [
        { "name": "-- Find employees and their managers from the same table" },
        { "name": "SELECT e.name, m.name FROM employees e JOIN employees m ON e.manager_id = m.id;" }
      ] }
    ] },
    { "name": "Subqueries", "children": [
      { "name": "Scalar subquery", "children": [
        { "name": "SELECT name, (SELECT MAX(price) FROM products) FROM users;" },
        { "name": "-- A subquery that returns a single value" }
      ] },
      { "name": "Subquery in WHERE (IN, NOT IN, ANY, ALL)", "children": [
        { "name": "SELECT * FROM users WHERE id IN (SELECT user_id FROM orders);" },
        { "name": "SELECT * FROM products WHERE price > ALL (SELECT price FROM products WHERE category = 'books');" }
      ] },
      { "name": "Correlated subquery", "children": [
        { "name": "-- Find products with a price higher than the average for their category" },
        { "name": "SELECT * FROM products p1 WHERE price > (SELECT AVG(price) FROM products p2 WHERE p2.category_id = p1.category_id);" }
      ] },
      { "name": "EXISTS", "children": [
        { "name": "SELECT name FROM users u WHERE EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id);" },
        { "name": "-- The optimizer often treats IN and EXISTS alike; check EXPLAIN" }
      ] },
      { "name": "NOT EXISTS", "children": [
        { "name": "-- Find users who have NOT placed any orders" },
        { "name": "SELECT name FROM users u WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id);" }
      ] }
    ] },
    { "name": "UNION and UNION ALL", "children": [
      { "name": "SELECT col FROM a UNION SELECT col FROM b;", "children": [
        { "name": "-- Combines results and removes duplicates" },
        { "name": "SELECT email FROM customers UNION SELECT email FROM prospects;" }
      ] },
      { "name": "SELECT col FROM a UNION ALL SELECT col FROM b;", "children": [
        { "name": "-- Combines results and keeps all duplicates" },
        { "name": "SELECT city FROM suppliers UNION ALL SELECT city FROM customers;" }
      ] }
    ] },
    { "name": "INTERSECT and EXCEPT (8.0.31+)", "desc": "MySQL has no MINUS keyword; use EXCEPT.", "children": [
      { "name": "SELECT id FROM a INTERSECT SELECT id FROM b;" },
      { "name": "SELECT id FROM a EXCEPT SELECT id FROM b;" }
    ] },
    { "name": "Common Table Expressions (CTEs)", "children": [
      { "name": "Basic CTE: WITH cte AS (...)", "children": [
        { "name": "WITH active_users AS (SELECT * FROM users WHERE status = 'active') SELECT * FROM active_users;" },
        { "name": "-- Improves readability of complex queries" }
      ] },
      { "name": "Multiple CTEs", "children": [
        { "name": "WITH cte1 AS (...), cte2 AS (...) SELECT * FROM cte1 JOIN cte2 ...;" },
        { "name": "-- Chain multiple CTEs together" }
      ] },
      { "name": "Recursive CTE: WITH RECURSIVE ...", "children": [
        { "name": "-- Used for hierarchical data, like org charts" },
        { "name": "WITH RECURSIVE employee_path (id, name, path) AS (...)" }
      ] }
    ] },
    { "name": "LATERAL derived tables (8.0.14+)", "desc": "A subquery in FROM that can reference earlier tables. Ideal for top-N per group.", "code": "SELECT c.name, o.total FROM customers c\nJOIN LATERAL (SELECT total FROM orders WHERE customer_id = c.id ORDER BY total DESC LIMIT 3) o ON TRUE;" },
    { "name": "Query patterns", "desc": "Interview and production staples.", "children": [
      { "name": "Nth highest value", "desc": "DENSE_RANK handles ties correctly.", "code": "WITH r AS (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) rk FROM emp)\nSELECT DISTINCT salary FROM r WHERE rk = 3;" },
      { "name": "Top N per group", "desc": "Rank inside each partition, then filter.", "code": "SELECT * FROM (SELECT e.*, ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC) rn FROM emp e) x WHERE rn <= 3;" },
      { "name": "Remove duplicates", "desc": "Keep the lowest id per email.", "code": "DELETE u1 FROM users u1 JOIN users u2 ON u1.email = u2.email AND u1.id > u2.id;" },
      { "name": "Gaps and islands", "desc": "Consecutive dates share the same date minus row number.", "code": "WITH g AS (SELECT user_id, d, DATE_SUB(d, INTERVAL ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY d) DAY) grp FROM logins)\nSELECT user_id, MIN(d), MAX(d), COUNT(*) FROM g GROUP BY user_id, grp;" },
      { "name": "Running total and moving average", "desc": "Explicit frames make intent clear.", "code": "SELECT d, SUM(amt) OVER (ORDER BY d ROWS UNBOUNDED PRECEDING) AS running,\n  AVG(amt) OVER (ORDER BY d ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS avg7\nFROM daily;" },
      { "name": "Keyset pagination", "desc": "Stays fast on deep pages, unlike large OFFSET.", "code": "SELECT * FROM posts WHERE (created_at, id) < (?, ?) ORDER BY created_at DESC, id DESC LIMIT 20;" },
      { "name": "Recursive date series", "desc": "Fill missing days in reports.", "code": "WITH RECURSIVE d AS (SELECT DATE '2026-01-01' AS day UNION ALL SELECT day + INTERVAL 1 DAY FROM d WHERE day < '2026-01-31')\nSELECT * FROM d;" }
    ] }
  ] },
  { "name": "Keys and Indexes", "children": [
    { "name": "Primary Key", "children": [
      { "name": "PRIMARY KEY (id)", "code": "CREATE TABLE t_pk (id INT, PRIMARY KEY (id));\nCREATE TABLE t_cpk (order_id INT, line_no INT, PRIMARY KEY (order_id, line_no));", "children": [
        { "name": "id INT PRIMARY KEY AUTO_INCREMENT" },
        { "name": "-- Uniquely identifies each row, cannot be NULL" }
      ] },
      { "name": "Composite Primary Key (col1, col2)", "children": [
        { "name": "PRIMARY KEY (order_id, product_id)" },
        { "name": "-- Uniqueness is determined by the combination of columns" }
      ] }
    ] },
    { "name": "Foreign Key", "children": [
      { "name": "FOREIGN KEY (col) REFERENCES othertable(id) ON DELETE CASCADE ON UPDATE CASCADE", "children": [
        { "name": "FOREIGN KEY (user_id) REFERENCES users(id)" },
        { "name": "-- Enforces referential integrity (links between tables)" }
      ] }
    ] },
    { "name": "Unique Key", "children": [
      { "name": "UNIQUE KEY (col)", "children": [
        { "name": "email VARCHAR(255) UNIQUE" },
        { "name": "-- Values must be unique; multiple NULLs are allowed" }
      ] },
      { "name": "CREATE UNIQUE INDEX idx_name ON t(col);", "children": [
        { "name": "CREATE UNIQUE INDEX idx_email ON users(email);" },
        { "name": "-- Another way to create a unique constraint" }
      ] }
    ] },
    { "name": "Index Concepts", "children": [
      { "name": "B-Tree (Default)", "children": [
        { "name": "-- Efficient for range queries (>, <, BETWEEN)" },
        { "name": "-- Used by default to speed up data retrieval" }
      ] },
      { "name": "Hash Indexes (Memory Engine)", "children": [
        { "name": "-- Only useful for exact equality lookups (=)" },
        { "name": "-- Not used for range queries" }
      ] },
      { "name": "Full-text Indexes", "children": [
        { "name": "MATCH() ... AGAINST()", "children": [
          { "name": "MATCH(article_body) AGAINST('database performance');" },
          { "name": "-- Used for natural language searches in text" }
        ] }
      ] },
      { "name": "Spatial Indexes (R-Tree)", "children": [
        { "name": "-- Used for indexing geospatial data (points, polygons)" },
        { "name": "-- Speeds up queries like 'find all points within this polygon'" }
      ] }
    ] },
    { "name": "Index creation & management", "children": [
      { "name": "CREATE INDEX idx_name ON tablename(column);", "children": [
        { "name": "CREATE INDEX idx_lastname ON users(last_name);" },
        { "name": "CREATE INDEX idx_product_category ON products(product_id, category_id);" }
      ] },
      { "name": "DROP INDEX idx_name ON tablename;", "children": [
        { "name": "DROP INDEX idx_lastname ON users;" },
        { "name": "ALTER TABLE products DROP INDEX idx_product_category;" }
      ] },
      { "name": "SHOW INDEX FROM tablename;", "children": [
        { "name": "SHOW INDEX FROM users;" },
        { "name": "SHOW KEYS FROM products;" }
      ] }
    ] },
    { "name": "Advanced Index Types", "children": [
      { "name": "Invisible indexes", "children": [
        { "name": "ALTER TABLE users ALTER INDEX idx_email INVISIBLE;" },
        { "name": "-- Optimizer ignores it, useful for testing index removal impact" }
      ] },
      { "name": "Functional / Expression indexes", "children": [
        { "name": "CREATE INDEX idx_lower_email ON users((LOWER(email)));" },
        { "name": "-- Index the result of a function or expression" }
      ] },
      { "name": "Descending Indexes (MySQL 8+)", "children": [
        { "name": "CREATE INDEX idx_date_desc ON orders(order_date DESC);" },
        { "name": "-- Optimizes queries that sort in descending order" }
      ] },
      { "name": "Multi-column index", "children": [
        { "name": "CREATE INDEX idx_name ON users(last_name, first_name);" },
        { "name": "-- Order of columns is very important for performance" }
      ] },
      { "name": "Covering index", "children": [
        { "name": "-- An index containing all columns needed for a query" },
        { "name": "-- Allows answering the query from the index alone (very fast)" }
      ] }
    ] },
    { "name": "How InnoDB indexes work", "code": "CREATE INDEX ix_sal ON emp (salary);\nEXPLAIN SELECT * FROM emp WHERE salary = 90000;      -- secondary index, then clustered lookup\nEXPLAIN SELECT id FROM emp WHERE salary = 90000;     -- covering: PK is stored in the index", "output": "MySQL 8.0\n+----+-------------+-------+------------+------+---------------+--------+---------+-------+------+----------+-------+\n| id | select_type | table | partitions | type | possible_keys | key    | key_len | ref   | rows | filtered | Extra |\n+----+-------------+-------+------------+------+---------------+--------+---------+-------+------+----------+-------+\n|  1 | SIMPLE      | emp   | NULL       | ref  | ix_sal        | ix_sal | 5       | const |    2 |   100.00 | NULL  |\n+----+-------------+-------+------------+------+---------------+--------+---------+-------+------+----------+-------+\n+----+-------------+-------+------------+------+---------------+--------+---------+-------+------+----------+-------------+\n| id | select_type | table | partitions | type | possible_keys | key    | key_len | ref   | rows | filtered | Extra       |\n+----+-------------+-------+------------+------+---------------+--------+---------+-------+------+----------+-------------+\n|  1 | SIMPLE      | emp   | NULL       | ref  | ix_sal        | ix_sal | 5       | const |    2 |   100.00 | Using index |\n+----+-------------+-------+------------+------+---------------+--------+---------+-------+------+----------+-------------+", "children": [
      { "name": "Clustered index", "desc": "The table itself, ordered by primary key." },
      { "name": "Secondary index", "desc": "Stores indexed columns plus the primary key; other columns need a second lookup." },
      { "name": "Leftmost prefix rule", "desc": "An index on (a,b,c) serves a, (a,b) and (a,b,c), but not b alone (except via skip scan)." },
      { "name": "Selectivity and cardinality", "desc": "Indexes help most when they filter out most rows." }
    ] },
    { "name": "Prefix index", "desc": "Index the first N characters of long strings.", "code": "CREATE INDEX idx_url ON pages (url(64));" },
    { "name": "Multi-valued index (8.0.17+)", "desc": "Index elements of a JSON array.", "code": "CREATE TABLE c (j JSON, INDEX zips ((CAST(j->'$.zips' AS UNSIGNED ARRAY))));\nSELECT * FROM c WHERE 94507 MEMBER OF (j->'$.zips');" },
    { "name": "Index condition pushdown", "desc": "Filters rows inside the engine before reading the full row.", "code": "CREATE INDEX ix_ds ON emp (dept_id, name);\nEXPLAIN SELECT * FROM emp WHERE dept_id = 1 AND name LIKE '%a%';   -- look for \"Using index condition\"", "output": "MySQL 8.0\n+----+-------------+-------+------------+------+---------------+-------+---------+-------+------+----------+-----------------------+\n| id | select_type | table | partitions | type | possible_keys | key   | key_len | ref   | rows | filtered | Extra                 |\n+----+-------------+-------+------------+------+---------------+-------+---------+-------+------+----------+-----------------------+\n|  1 | SIMPLE      | emp   | NULL       | ref  | ix_ds         | ix_ds | 5       | const |    3 |    12.50 | Using index condition |\n+----+-------------+-------+------------+------+---------------+-------+---------+-------+------+----------+-----------------------+" },
    { "name": "Index skip scan", "desc": "Lets a composite index be used when the leading column is not filtered.", "code": "CREATE INDEX ix_dh ON emp (dept_id, salary);\nEXPLAIN SELECT /*+ SKIP_SCAN(emp) */ dept_id, salary FROM emp WHERE salary > 90000;", "output": "MySQL 8.0\n+----+-------------+-------+------------+-------+---------------+-------+---------+------+------+----------+----------------------------------------+\n| id | select_type | table | partitions | type  | possible_keys | key   | key_len | ref  | rows | filtered | Extra                                  |\n+----+-------------+-------+------------+-------+---------------+-------+---------+------+------+----------+----------------------------------------+\n|  1 | SIMPLE      | emp   | NULL       | range | ix_dh         | ix_dh | 10      | NULL |    4 |   100.00 | Using where; Using index for skip scan |\n+----+-------------+-------+------------+-------+---------------+-------+---------+------+------+----------+----------------------------------------+" },
    { "name": "Find unused indexes", "code": "SELECT * FROM sys.schema_unused_indexes;\nSELECT * FROM sys.schema_redundant_indexes;" }
  ] },
  { "name": "Data Integrity and Constraints", "children": [
    { "name": "NOT NULL", "children": [
      { "name": "email VARCHAR(255) NOT NULL" },
      { "name": "-- Ensures a column cannot have a NULL value" }
    ] },
    { "name": "DEFAULT value", "children": [
      { "name": "status VARCHAR(20) DEFAULT 'pending'" },
      { "name": "created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP" }
    ] },
    { "name": "CHECK constraints (Enforced in 8.0.16+)", "children": [
      { "name": "price DECIMAL(10,2) CHECK (price > 0)" },
      { "name": "age INT CHECK (age >= 18)" }
    ] },
    { "name": "AUTO_INCREMENT", "code": "CREATE TABLE t_ai (id INT AUTO_INCREMENT PRIMARY KEY, v INT) AUTO_INCREMENT = 100;\nINSERT INTO t_ai (v) VALUES (1),(2);\nSELECT * FROM t_ai; SELECT LAST_INSERT_ID();", "output": "MySQL 8.0\n+-----+------+\n| id  | v    |\n+-----+------+\n| 100 |    1 |\n| 101 |    2 |\n+-----+------+\n+------------------+\n| LAST_INSERT_ID() |\n+------------------+\n|              100 |\n+------------------+", "children": [
      { "name": "id INT PRIMARY KEY AUTO_INCREMENT" },
      { "name": "-- Generates a unique number automatically for new rows" }
    ] },
    { "name": "Foreign key cascading options", "children": [
      { "name": "ON DELETE CASCADE | SET NULL | RESTRICT | NO ACTION", "code": "CREATE TABLE p (id INT PRIMARY KEY);\nCREATE TABLE c (id INT PRIMARY KEY, p_id INT, FOREIGN KEY (p_id) REFERENCES p(id) ON DELETE CASCADE ON UPDATE CASCADE);\nINSERT INTO p VALUES (1); INSERT INTO c VALUES (10,1);\nDELETE FROM p WHERE id = 1; SELECT COUNT(*) AS children_left FROM c;", "output": "MySQL 8.0\n+---------------+\n| children_left |\n+---------------+\n|             0 |\n+---------------+", "children": [
        { "name": "ON DELETE CASCADE /* Deletes child rows */" },
        { "name": "ON DELETE SET NULL /* Sets foreign key in child to NULL */" }
      ] }
    ] }
  ] },
  { "name": "Views and Stored Routines", "children": [
    { "name": "Views", "children": [
      { "name": "CREATE VIEW viewname AS SELECT ...;", "children": [
        { "name": "CREATE VIEW active_users AS SELECT id, name FROM users WHERE status = 'active';" },
        { "name": "-- A stored query that can be used like a table" }
      ] },
      { "name": "CREATE OR REPLACE VIEW ...", "children": [
        { "name": "CREATE OR REPLACE VIEW user_summary AS SELECT ...;" },
        { "name": "-- Updates a view if it already exists" }
      ] },
      { "name": "WITH CHECK OPTION", "children": [
        { "name": "-- Prevents inserts/updates through the view that don't match its WHERE clause" },
        { "name": "CREATE VIEW ca_customers AS ... WHERE state = 'CA' WITH CHECK OPTION;" }
      ] },
      { "name": "DROP VIEW viewname;", "children": [
        { "name": "DROP VIEW active_users;" },
        { "name": "DROP VIEW IF EXISTS user_summary;" }
      ] }
    ] },
    { "name": "Stored Procedures", "children": [
      { "name": "CREATE PROCEDURE (IN, OUT, INOUT params)", "children": [
        { "name": "CREATE PROCEDURE GetUser(IN user_id INT) BEGIN ... END;" },
        { "name": "CREATE PROCEDURE UpdateStats(OUT total INT) BEGIN ... END;" }
      ] },
      { "name": "CALL procname(...);", "children": [
        { "name": "CALL GetUser(123);" },
        { "name": "CALL CalculateDailySales();" }
      ] },
      { "name": "SHOW CREATE PROCEDURE procname;", "children": [
        { "name": "SHOW CREATE PROCEDURE GetUser;" },
        { "name": "-- Shows the SQL needed to recreate the procedure" }
      ] },
      { "name": "DROP PROCEDURE procname;", "children": [
        { "name": "DROP PROCEDURE GetUser;" },
        { "name": "DROP PROCEDURE IF EXISTS CalculateDailySales;" }
      ] }
    ] },
    { "name": "Stored Functions", "children": [
      { "name": "CREATE FUNCTION ... RETURNS ...", "children": [
        { "name": "CREATE FUNCTION GetUserLevel(xp INT) RETURNS VARCHAR(20) ...;" },
        { "name": "-- Can be used in SQL queries like built-in functions" }
      ] },
      { "name": "SELECT funcname(col) FROM t;", "children": [
        { "name": "SELECT name, GetUserLevel(experience_points) FROM users;" },
        { "name": "SELECT price, CalculateTax(price) FROM products;" }
      ] },
      { "name": "SHOW CREATE FUNCTION funcname;", "children": [
        { "name": "SHOW CREATE FUNCTION GetUserLevel;" },
        { "name": "-- Shows the function's definition" }
      ] },
      { "name": "DROP FUNCTION funcname;", "children": [
        { "name": "DROP FUNCTION GetUserLevel;" },
        { "name": "DROP FUNCTION IF EXISTS CalculateTax;" }
      ] }
    ] },
    { "name": "Variables & Cursors", "children": [
      { "name": "DECLARE variable;", "children": [
        { "name": "DECLARE user_count INT DEFAULT 0;" },
        { "name": "DECLARE customer_name VARCHAR(100);" }
      ] },
      { "name": "SET @uservar = val;", "children": [
        { "name": "SET @last_user_id = 50;" },
        { "name": "SELECT @last_user_id;" }
      ] },
      { "name": "DECLARE cursor FOR SELECT ...", "children": [
        { "name": "DECLARE user_cursor CURSOR FOR SELECT id, email FROM users;" },
        { "name": "-- Used to iterate through a result set row by row" }
      ] },
      { "name": "OPEN / FETCH / CLOSE cursor", "children": [
        { "name": "OPEN user_cursor; FETCH user_cursor INTO @id, @email; CLOSE user_cursor;" },
        { "name": "-- Standard cursor operations inside a procedure" }
      ] },
      { "name": "Error Handling (DECLARE HANDLER)", "children": [
        { "name": "DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = 1;" },
        { "name": "DECLARE EXIT HANDLER FOR SQLEXCEPTION BEGIN ROLLBACK; END;" }
      ] }
    ] },
    { "name": "Flow control in routines", "children": [
      { "name": "IF ... THEN ... ELSEIF ... END IF;", "children": [
        { "name": "IF user_score > 100 THEN SET user_level = 'expert'; END IF;" },
        { "name": "-- Conditional logic inside procedures/functions" }
      ] },
      { "name": "CASE ...", "children": [
        { "name": "CASE status WHEN 'a' THEN SET result = 'Active'; ELSE SET result = 'Inactive'; END CASE;" },
        { "name": "-- Multi-branch conditional logic" }
      ] },
      { "name": "LOOP / WHILE / REPEAT", "children": [
        { "name": "WHILE i < 10 DO ... SET i = i + 1; END WHILE;" },
        { "name": "-- Different ways to loop inside routines" }
      ] },
      { "name": "LEAVE / ITERATE", "code": "DELIMITER //\nCREATE PROCEDURE odd_sum(IN n INT)\nBEGIN\n  DECLARE i INT DEFAULT 0; DECLARE s INT DEFAULT 0;\n  lp: LOOP\n    SET i = i + 1;\n    IF i > n THEN LEAVE lp; END IF;\n    IF i % 2 = 0 THEN ITERATE lp; END IF;\n    SET s = s + i;\n  END LOOP;\n  SELECT s AS total;\nEND //\nDELIMITER ;\nCALL odd_sum(10);", "output": "MySQL 8.0\n+-------+\n| total |\n+-------+\n|    25 |\n+-------+", "children": [
        { "name": "LEAVE my_loop; /* Exits the loop */" },
        { "name": "ITERATE my_loop; /* Skips to the next iteration */" }
      ] }
    ] },
    { "name": "View algorithms", "desc": "MERGE folds the view into the outer query; TEMPTABLE materializes it.", "code": "CREATE ALGORITHM=MERGE VIEW v_rich AS SELECT * FROM emp WHERE salary > 80000 WITH CHECK OPTION;\nCREATE ALGORITHM=TEMPTABLE VIEW v_avg AS SELECT dept_id, AVG(salary) a FROM emp GROUP BY dept_id;\nSELECT * FROM v_rich;", "output": "MySQL 8.0\n+----+-------+---------+------------+--------+------------+\n| id | name  | dept_id | manager_id | salary | hired      |\n+----+-------+---------+------------+--------+------------+\n|  1 | Asha  |       1 |       NULL | 120000 | 2020-01-10 |\n|  2 | Bilal |       1 |          1 |  90000 | 2021-03-15 |\n|  3 | Chen  |       1 |          1 |  90000 | 2022-07-01 |\n|  7 | Gopal |       3 |          6 |  95000 | 2024-01-08 |\n+----+-------+---------+------------+--------+------------+" },
    { "name": "SIGNAL and RESIGNAL", "desc": "Raise or re-raise your own errors.", "code": "IF qty < 0 THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'qty must be positive'; END IF;" },
    { "name": "GET DIAGNOSTICS", "desc": "Read error details inside a handler.", "code": "GET DIAGNOSTICS CONDITION 1 @state = RETURNED_SQLSTATE, @msg = MESSAGE_TEXT;" },
    { "name": "Complete procedure example", "desc": "Transaction with error handling.", "code": "DELIMITER //\nCREATE PROCEDURE transfer(IN p_from INT, IN p_to INT, IN p_amt DECIMAL(10,2))\nBEGIN\n  DECLARE EXIT HANDLER FOR SQLEXCEPTION BEGIN ROLLBACK; RESIGNAL; END;\n  START TRANSACTION;\n  UPDATE accounts SET balance = balance - p_amt WHERE id = p_from AND balance >= p_amt;\n  IF ROW_COUNT() <> 1 THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Insufficient funds'; END IF;\n  UPDATE accounts SET balance = balance + p_amt WHERE id = p_to;\n  IF ROW_COUNT() <> 1 THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Unknown target'; END IF;\n  COMMIT;\nEND //\nDELIMITER ;" },
    { "name": "Prepared statements", "desc": "Parameters are sent separately from SQL, which prevents injection.", "code": "PREPARE s FROM 'SELECT * FROM users WHERE id = ?';\nSET @id = 5; EXECUTE s USING @id; DEALLOCATE PREPARE s;" },
    { "name": "JavaScript stored programs", "desc": "Available from 9.0 through the MLE component, initially Enterprise Edition only.", "code": "-- 9.0+, Enterprise/HeatWave (not run here)\nCREATE FUNCTION js_add(a INT, b INT) RETURNS INT LANGUAGE JAVASCRIPT AS $$ return a + b; $$;" }
  ] },
  { "name": "Transaction Management", "children": [
    { "name": "Basic transaction commands", "children": [
      { "name": "START TRANSACTION;", "children": [
        { "name": "START TRANSACTION; UPDATE accounts SET balance=balance-100 WHERE id=1;" },
        { "name": "-- Begins a block of work" }
      ] },
      { "name": "COMMIT;", "children": [
        { "name": "COMMIT;" },
        { "name": "-- Saves all changes made during the transaction" }
      ] },
      { "name": "ROLLBACK;", "children": [
        { "name": "ROLLBACK;" },
        { "name": "-- Discards all changes made during the transaction" }
      ] }
    ] },
    { "name": "Savepoints", "children": [
      { "name": "SAVEPOINT sp1;", "children": [
        { "name": "SAVEPOINT before_delete;" },
        { "name": "-- Creates a point within a transaction to roll back to" }
      ] },
      { "name": "ROLLBACK TO SAVEPOINT sp1;", "children": [
        { "name": "ROLLBACK TO SAVEPOINT before_delete;" },
        { "name": "-- Reverts changes made after the savepoint" }
      ] }
    ] },
    { "name": "ACID properties (Atomicity, Consistency, Isolation, Durability)", "code": "CREATE TABLE acct (id INT PRIMARY KEY, bal INT CHECK (bal >= 0));\nINSERT INTO acct VALUES (1,500),(2,100);\nSTART TRANSACTION;\nUPDATE acct SET bal = bal - 200 WHERE id = 1;\nUPDATE acct SET bal = bal + 200 WHERE id = 2;\nCOMMIT;\nSELECT * FROM acct;", "output": "MySQL 8.0\n+----+------+\n| id | bal  |\n+----+------+\n|  1 |  300 |\n|  2 |  300 |\n+----+------+", "children": [
      { "name": "Atomicity: All operations in a transaction succeed or none do." },
      { "name": "Consistency: The DB is in a valid state before and after the transaction." },
      { "name": "Isolation: Concurrent transactions do not affect each other's execution." },
      { "name": "Durability: Once a transaction is committed, its changes are permanent." }
    ] },
    { "name": "Autocommit Setting", "children": [
      { "name": "SET autocommit = 0; (off)", "code": "SET autocommit = 0;\nUPDATE emp SET salary = salary + 1 WHERE id = 1;\nROLLBACK;\nSET autocommit = 1;\nSELECT salary FROM emp WHERE id = 1;", "output": "MySQL 8.0\n+--------+\n| salary |\n+--------+\n| 120000 |\n+--------+", "children": [
        { "name": "-- Every statement will not be committed automatically" },
        { "name": "-- Requires explicit COMMIT or ROLLBACK" }
      ] },
      { "name": "SET autocommit = 1; (on)", "children": [
        { "name": "-- Default mode, every statement is its own transaction" },
        { "name": "SET autocommit = 1;" }
      ] }
    ] },
    { "name": "Isolation levels", "children": [
      { "name": "READ UNCOMMITTED", "children": [
        { "name": "SET TRANSACTION ISOLATION LEVEL READ UNCOMMITTED;" },
        { "name": "-- Allows dirty reads, rarely used" }
      ] },
      { "name": "READ COMMITTED", "children": [
        { "name": "SET TRANSACTION ISOLATION LEVEL READ COMMITTED;" },
        { "name": "-- Prevents dirty reads" }
      ] },
      { "name": "REPEATABLE READ (Default)", "children": [
        { "name": "SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;" },
        { "name": "-- Prevents non-repeatable reads and dirty reads" }
      ] },
      { "name": "SERIALIZABLE", "children": [
        { "name": "SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;" },
        { "name": "-- Highest isolation, prevents phantom reads" }
      ] }
    ] },
    { "name": "Locking", "children": [
      { "name": "SELECT ... FOR UPDATE;", "children": [
        { "name": "SELECT * FROM products WHERE id = 1 FOR UPDATE;" },
        { "name": "-- Acquires an exclusive lock on the selected rows" }
      ] },
      { "name": "SELECT ... LOCK IN SHARE MODE;", "desc": "Older syntax. Prefer SELECT ... FOR SHARE on MySQL 8.0+.", "children": [
        { "name": "SELECT * FROM products WHERE id = 1 LOCK IN SHARE MODE;" },
        { "name": "-- Acquires a shared lock, allows others to read but not write" }
      ] },
      { "name": "LOCK TABLES t WRITE;", "children": [
        { "name": "LOCK TABLES products WRITE, categories READ;" },
        { "name": "UNLOCK TABLES;" }
      ] }
    ] },
    { "name": "MVCC", "desc": "Readers see a consistent snapshot built from undo logs, so plain SELECTs do not block writers.", "code": "-- session A\nSET SESSION TRANSACTION ISOLATION LEVEL REPEATABLE READ;\nSTART TRANSACTION WITH CONSISTENT SNAPSHOT;\nSELECT salary FROM emp WHERE id = 1;   -- same result until COMMIT, even if session B updates it\nCOMMIT;", "output": "MySQL 8.0\n+--------+\n| salary |\n+--------+\n| 120000 |\n+--------+" },
    { "name": "InnoDB lock types", "children": [
      { "name": "Record lock", "desc": "Locks one index record." },
      { "name": "Gap lock", "desc": "Locks the space between records to block phantom inserts." },
      { "name": "Next-key lock", "desc": "Record lock plus the gap before it; default at REPEATABLE READ." },
      { "name": "Intention locks", "desc": "Table-level flags showing row locks are planned." },
      { "name": "Metadata lock (MDL)", "desc": "Protects table definitions; a long transaction can stall ALTER TABLE." }
    ] },
    { "name": "SKIP LOCKED and NOWAIT", "desc": "Build job queues without workers blocking each other.", "code": "START TRANSACTION;\nSELECT id FROM jobs WHERE status = 'new' ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED;" },
    { "name": "SELECT ... FOR SHARE", "desc": "Modern syntax for LOCK IN SHARE MODE.", "code": "START TRANSACTION;\nSELECT * FROM dept WHERE dept_id = 1 FOR SHARE;   -- others can read, not change\nCOMMIT;", "output": "MySQL 8.0\n+---------+-------+\n| dept_id | dname |\n+---------+-------+\n|       1 | IT    |\n+---------+-------+" },
    { "name": "Deadlocks", "desc": "InnoDB rolls back one transaction; the application should retry.", "children": [
      { "name": "Inspect the last deadlock", "code": "SHOW ENGINE INNODB STATUS\\G" },
      { "name": "Prevent deadlocks", "desc": "Touch rows in a consistent order, index your WHERE columns, keep transactions short." },
      { "name": "Current lock waits", "code": "SELECT * FROM sys.innodb_lock_waits\\G" }
    ] },
    { "name": "XA transactions", "desc": "Two-phase commit across resources.", "code": "XA START 'tx1';\nUPDATE emp SET salary = salary WHERE id = 1;\nXA END 'tx1';\nXA PREPARE 'tx1';\nXA COMMIT 'tx1';" }
  ] },
  { "name": "Triggers and Events", "children": [
    { "name": "Triggers", "children": [
      { "name": "CREATE TRIGGER ... BEFORE/AFTER INSERT/UPDATE/DELETE", "children": [
        { "name": "CREATE TRIGGER before_user_update BEFORE UPDATE ON users FOR EACH ROW ...;" },
        { "name": "-- Automatically execute code in response to DML events" }
      ] },
      { "name": "Accessing data with OLD.col and NEW.col", "children": [
        { "name": "SET NEW.updated_at = NOW();" },
        { "name": "INSERT INTO audit_log (old_value, new_value) VALUES (OLD.email, NEW.email);" }
      ] },
      { "name": "DROP TRIGGER trg_name;", "children": [
        { "name": "DROP TRIGGER before_user_update;" },
        { "name": "DROP TRIGGER IF EXISTS after_order_insert;" }
      ] }
    ] },
    { "name": "Scheduled Events", "children": [
      { "name": "CREATE EVENT ... ON SCHEDULE ...", "children": [
        { "name": "CREATE EVENT archive_logs ON SCHEDULE EVERY 1 DAY DO ...;" },
        { "name": "-- A task that runs on a schedule" }
      ] },
      { "name": "SHOW EVENTS;", "children": [
        { "name": "SHOW EVENTS;" },
        { "name": "SHOW EVENTS FROM sales_db;" }
      ] },
      { "name": "DROP EVENT event_name;", "children": [
        { "name": "DROP EVENT archive_logs;" },
        { "name": "DROP EVENT IF EXISTS monthly_report;" }
      ] },
      { "name": "SET GLOBAL event_scheduler = ON;", "children": [
        { "name": "-- Must be enabled for events to run" },
        { "name": "SET GLOBAL event_scheduler = OFF;" }
      ] }
    ] }
  ] },
  { "name": "Advanced SQL Functions and Operators", "children": [
    { "name": "String functions", "children": [
      { "name": "CONCAT()", "children": [
        { "name": "SELECT CONCAT(first_name, ' ', last_name) FROM users;" },
        { "name": "SELECT CONCAT('Order ID: ', id) FROM orders;" }
      ] },
      { "name": "CONCAT_WS()", "children": [
        { "name": "SELECT CONCAT_WS(', ', city, state, country) FROM addresses;" },
        { "name": "SELECT CONCAT_WS('-', year, month, day) FROM dates;" }
      ] },
      { "name": "SUBSTRING()", "children": [
        { "name": "SELECT SUBSTRING(description, 1, 50) FROM articles;" },
        { "name": "SELECT SUBSTRING(phone, -4) FROM contacts; /* Last 4 digits */" }
      ] },
      { "name": "CHAR_LENGTH()", "children": [
        { "name": "SELECT name FROM users WHERE CHAR_LENGTH(name) > 50;" },
        { "name": "-- Counts characters, safe for multi-byte strings" }
      ] },
      { "name": "LENGTH()", "children": [
        { "name": "SELECT LENGTH('€'); /* Returns 3 on UTF8 */" },
        { "name": "-- Counts bytes, can be misleading for Unicode" }
      ] },
      { "name": "REPLACE()", "children": [
        { "name": "SELECT REPLACE('abcde', 'cd', 'xy'); /* returns 'abxye' */" },
        { "name": "UPDATE products SET sku = REPLACE(sku, 'OLD-', 'NEW-');" }
      ] },
      { "name": "TRIM()", "children": [
        { "name": "SELECT TRIM('  hello  '); /* returns 'hello' */" },
        { "name": "SELECT TRIM(BOTH '-' FROM '--test--'); /* returns 'test' */" }
      ] },
      { "name": "LPAD()", "children": [
        { "name": "SELECT LPAD('hi', 5, '?'); /* returns '???hi' */" },
        { "name": "SELECT LPAD(id, 8, '0') FROM orders;" }
      ] },
      { "name": "RPAD()", "children": [
        { "name": "SELECT RPAD('hi', 5, '?'); /* returns 'hi???' */" },
        { "name": "SELECT RPAD(name, 20, '.') FROM users;" }
      ] },
      { "name": "LOWER()", "children": [
        { "name": "SELECT * FROM users WHERE LOWER(email) = 'test@example.com';" },
        { "name": "SELECT LOWER('Hello World');" }
      ] },
      { "name": "UPPER()", "children": [
        { "name": "SELECT UPPER(country_code) FROM countries;" },
        { "name": "SELECT UPPER('Hello World');" }
      ] },
      { "name": "INSTR()", "children": [
        { "name": "SELECT name FROM users WHERE INSTR(name, ' ') > 0; /* Has a space */" },
        { "name": "SELECT INSTR('foobar', 'bar'); /* Returns 4 */" }
      ] },
      { "name": "LOCATE()", "children": [
        { "name": "SELECT LOCATE('@', email) FROM users;" },
        { "name": "SELECT LOCATE('a', 'banana', 3); /* Starts search from pos 3, returns 4 */" }
      ] },
      { "name": "SOUNDEX()", "children": [
        { "name": "SELECT * FROM users WHERE SOUNDEX(last_name) = SOUNDEX('Smith');" },
        { "name": "-- Finds records that sound similar" }
      ] }
    ] },
    { "name": "Numeric functions", "children": [
      { "name": "ROUND()", "children": [
        { "name": "SELECT ROUND(price, 2) FROM products;" },
        { "name": "SELECT ROUND(123.456, 1); /* Returns 123.5 */" }
      ] },
      { "name": "TRUNCATE()", "children": [
        { "name": "SELECT TRUNCATE(123.4567, 2); /* Returns 123.45 */" },
        { "name": "SELECT TRUNCATE(123, -1); /* Returns 120 */" }
      ] },
      { "name": "CEIL()", "children": [
        { "name": "SELECT CEIL(AVG(quantity)) FROM order_items;" },
        { "name": "SELECT CEIL(9.1); /* Returns 10 */" }
      ] },
      { "name": "FLOOR()", "children": [
        { "name": "SELECT FLOOR(price) FROM products;" },
        { "name": "SELECT FLOOR(9.9); /* Returns 9 */" }
      ] },
      { "name": "ABS()", "children": [
        { "name": "SELECT ABS(balance) FROM accounts;" },
        { "name": "SELECT ABS(-25); /* Returns 25 */" }
      ] },
      { "name": "SIGN()", "children": [
        { "name": "SELECT SIGN(`change`) FROM stock_prices; /* CHANGE is reserved */" },
        { "name": "SELECT SIGN(-50); /* Returns -1 */" }
      ] },
      { "name": "MOD()", "children": [
        { "name": "SELECT * FROM users WHERE MOD(id, 2) = 0; /* Even IDs */" },
        { "name": "SELECT 10 MOD 3; /* Returns 1 */" }
      ] },
      { "name": "RAND()", "children": [
        { "name": "SELECT * FROM products ORDER BY RAND() LIMIT 1;" },
        { "name": "SELECT FLOOR(RAND() * 100) + 1; /* Random number 1-100 */" }
      ] }
    ] },
    { "name": "Date & time functions", "children": [
      { "name": "NOW()", "children": [
        { "name": "INSERT INTO logs (message, ts) VALUES ('User logged in', NOW());" },
        { "name": "SELECT NOW(); /* YYYY-MM-DD HH:MM:SS */" }
      ] },
      { "name": "CURDATE()", "children": [
        { "name": "SELECT * FROM events WHERE event_date = CURDATE();" },
        { "name": "SELECT CURDATE(); /* YYYY-MM-DD */" }
      ] },
      { "name": "CURTIME()", "children": [
        { "name": "SELECT * FROM shifts WHERE start_time > CURTIME();" },
        { "name": "SELECT CURTIME(); /* HH:MM:SS */" }
      ] },
      { "name": "DATE_ADD()", "children": [
        { "name": "SELECT DATE_ADD(NOW(), INTERVAL 30 DAY);" },
        { "name": "SELECT DATE_ADD('2024-01-01', INTERVAL 2 MONTH);" }
      ] },
      { "name": "DATE_SUB()", "children": [
        { "name": "SELECT DATE_SUB(order_date, INTERVAL 1 YEAR) FROM orders;" },
        { "name": "SELECT DATE_SUB('2024-01-01', INTERVAL 15 MINUTE);" }
      ] },
      { "name": "DATEDIFF()", "children": [
        { "name": "SELECT DATEDIFF('2025-12-31', CURDATE());" },
        { "name": "SELECT DATEDIFF(shipped_date, order_date) FROM orders;" }
      ] },
      { "name": "TIMEDIFF()", "children": [
        { "name": "SELECT TIMEDIFF(end_time, start_time) FROM events;" },
        { "name": "SELECT TIMEDIFF('14:30:00', '09:00:00');" }
      ] },
      { "name": "DATE_FORMAT()", "children": [
        { "name": "SELECT DATE_FORMAT(created_at, '%M %d, %Y') FROM posts;" },
        { "name": "SELECT DATE_FORMAT(NOW(), '%W, %b %e, %Y');" }
      ] },
      { "name": "STR_TO_DATE()", "children": [
        { "name": "SELECT STR_TO_DATE('01,5,2025', '%d,%m,%Y');" },
        { "name": "UPDATE events SET event_date = STR_TO_DATE('Aug 1, 2025', '%b %e, %Y');" }
      ] },
      { "name": "EXTRACT(unit FROM date)", "children": [
        { "name": "SELECT EXTRACT(YEAR FROM birth_date) FROM users;" },
        { "name": "SELECT * FROM orders WHERE EXTRACT(MONTH FROM order_date) = 12;" }
      ] },
      { "name": "UNIX_TIMESTAMP()", "children": [
        { "name": "SELECT UNIX_TIMESTAMP(NOW());" },
        { "name": "SELECT UNIX_TIMESTAMP('2024-01-01 00:00:00');" }
      ] },
      { "name": "FROM_UNIXTIME()", "children": [
        { "name": "SELECT FROM_UNIXTIME(1672531199);" },
        { "name": "SELECT FROM_UNIXTIME(ts_col) FROM logs;" }
      ] }
    ] },
    { "name": "Control flow functions", "children": [
      { "name": "IF(expr, true, false)", "children": [
        { "name": "SELECT IF(is_active, 'Active', 'Inactive') FROM users;" },
        { "name": "SELECT SUM(IF(amount > 0, amount, 0)) FROM transactions;" }
      ] },
      { "name": "IFNULL(a, b)", "children": [
        { "name": "SELECT IFNULL(nickname, first_name) FROM users;" },
        { "name": "SELECT IFNULL(shipped_date, 'Not Shipped') FROM orders;" }
      ] },
      { "name": "CASE WHEN ... THEN ... END", "children": [
        { "name": "SELECT CASE status WHEN 1 THEN 'Active' WHEN 0 THEN 'Banned' ELSE 'Pending' END FROM users;" },
        { "name": "-- Multi-condition logic within a query" }
      ] },
      { "name": "COALESCE(v1, v2, ...)", "children": [
        { "name": "SELECT COALESCE(phone_mobile, phone_work, phone_home) FROM contacts;" },
        { "name": "-- Returns the first non-NULL value in a list" }
      ] },
      { "name": "NULLIF(a, b)", "children": [
        { "name": "SELECT NULLIF(status, 'pending') FROM tasks;" },
        { "name": "-- Returns NULL if the two expressions are equal, otherwise returns the first" }
      ] }
    ] },
    { "name": "Window Ranking Functions", "children": [
      { "name": "ROW_NUMBER()", "children": [
        { "name": "ROW_NUMBER() OVER (ORDER BY salary DESC) as rank_num" },
        { "name": "-- Assigns a unique, sequential integer to each row" }
      ] },
      { "name": "RANK()", "children": [
        { "name": "RANK() OVER (PARTITION BY department ORDER BY salary DESC)" },
        { "name": "-- Assigns rank; leaves gaps for ties (1, 2, 2, 4)" }
      ] },
      { "name": "DENSE_RANK()", "children": [
        { "name": "DENSE_RANK() OVER (ORDER BY score DESC)" },
        { "name": "-- Assigns rank; does not leave gaps for ties (1, 2, 2, 3)" }
      ] }
    ] },
    { "name": "Window Value Functions", "children": [
      { "name": "LAG()", "children": [
        { "name": "LAG(sale_amount, 1, 0) OVER (ORDER BY sale_date)" },
        { "name": "-- Access data from a previous row" }
      ] },
      { "name": "LEAD()", "children": [
        { "name": "LEAD(sale_date, 1) OVER (PARTITION BY user_id ORDER BY sale_date)" },
        { "name": "-- Access data from a following row" }
      ] }
    ] },
    { "name": "Window Aggregate Functions", "children": [
      { "name": "SUM() OVER (...)", "children": [
        { "name": "SUM(amount) OVER (PARTITION BY user_id)" },
        { "name": "SUM(amount) OVER (ORDER BY date) as running_total" }
      ] },
      { "name": "COUNT() OVER (...)", "children": [
        { "name": "COUNT(*) OVER (PARTITION BY country)" },
        { "name": "-- Count rows within the window frame" }
      ] },
      { "name": "AVG() OVER (...)", "children": [
        { "name": "AVG(salary) OVER (PARTITION BY department)" },
        { "name": "-- Calculate average over the window frame" }
      ] }
    ] },
    { "name": "Advanced window functions", "children": [
      { "name": "FIRST_VALUE()", "children": [
        { "name": "FIRST_VALUE(product_name) OVER (PARTITION BY category ORDER BY price ASC)" },
        { "name": "-- Get the first value in an ordered window" }
      ] },
      { "name": "LAST_VALUE()", "children": [
        { "name": "LAST_VALUE(product_name) OVER (PARTITION BY category ORDER BY price ASC ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)" },
        { "name": "-- Get the last value in an ordered window" }
      ] },
      { "name": "NTH_VALUE()", "children": [
        { "name": "NTH_VALUE(product_name, 2) OVER (...)" },
        { "name": "-- Get the value from the Nth row in a window" }
      ] },
      { "name": "NTILE(n)", "children": [
        { "name": "NTILE(4) OVER (ORDER BY sales DESC) as sales_quartile" },
        { "name": "-- Divides rows into a specified number of ranked groups" }
      ] }
    ] },
    { "name": "Enhanced JSON support", "children": [
      { "name": "JSON Creation", "children": [
        { "name": "JSON_OBJECT()", "children": [
          { "name": "SELECT JSON_OBJECT('id', 1, 'name', 'John');" },
          { "name": "INSERT INTO logs (data) VALUES (JSON_OBJECT('level', 'error'));" }
        ] },
        { "name": "JSON_ARRAY()", "children": [
          { "name": "SELECT JSON_ARRAY(1, 'apple', true);" },
          { "name": "UPDATE products SET tags = JSON_ARRAY('electronics', 'new');" }
        ] }
      ] },
      { "name": "JSON Extraction", "children": [
        { "name": "JSON_EXTRACT()", "children": [
          { "name": "SELECT JSON_EXTRACT(data, '$.name') FROM users;" },
          { "name": "SELECT JSON_EXTRACT(data, '$.items[0]') FROM orders;" }
        ] },
        { "name": "-> (path operator)", "children": [
          { "name": "SELECT data->'$.name' FROM users;" },
          { "name": "-- shorthand for JSON_EXTRACT, returns JSON" }
        ] },
        { "name": "->> (unquoting path operator)", "children": [
          { "name": "SELECT data->>'$.name' FROM users;" },
          { "name": "-- extracts and unquotes the string value" }
        ] }
      ] },
      { "name": "JSON Modification", "children": [
        { "name": "JSON_SET()", "children": [
          { "name": "UPDATE users SET data = JSON_SET(data, '$.age', 30);" },
          { "name": "-- Replaces existing values, adds non-existing ones" }
        ] },
        { "name": "JSON_INSERT()", "children": [
          { "name": "UPDATE users SET data = JSON_INSERT(data, '$.active', true);" },
          { "name": "-- Only inserts if value does not exist" }
        ] },
        { "name": "JSON_REPLACE()", "children": [
          { "name": "UPDATE users SET data = JSON_REPLACE(data, '$.name', 'Jane');" },
          { "name": "-- Only replaces if value already exists" }
        ] },
        { "name": "JSON_REMOVE()", "children": [
          { "name": "UPDATE users SET data = JSON_REMOVE(data, '$.temp_key');" },
          { "name": "-- Removes a key-value pair from a JSON object" }
        ] }
      ] },
      { "name": "JSON Querying & Info", "children": [
        { "name": "JSON_CONTAINS()", "children": [
          { "name": "SELECT * FROM products WHERE JSON_CONTAINS(tags, '\"electronics\"');" },
          { "name": "-- Check if a value exists within a JSON document" }
        ] },
        { "name": "JSON_KEYS()", "children": [
          { "name": "SELECT JSON_KEYS(user_settings) FROM users;" },
          { "name": "-- Returns the top-level keys from a JSON object" }
        ] },
        { "name": "JSON_DEPTH()", "children": [
          { "name": "SELECT JSON_DEPTH('{\"a\": {\"b\": 1}}'); /* Returns 3 */" },
          { "name": "-- Returns the maximum depth of a JSON document" }
        ] }
      ] },
      { "name": "JSON_MERGE_PATCH()", "children": [
        { "name": "JSON_MERGE_PATCH('{\"a\":1}', '{\"b\":2}');" },
        { "name": "-- Merges two JSON objects" }
      ] },
      { "name": "JSON_TABLE()", "children": [
        { "name": "-- Turns JSON data into a relational table on the fly" },
        { "name": "SELECT * FROM JSON_TABLE(json_doc, '$.items[*]' COLUMNS(...)) AS jt;" }
      ] }
    ] },
    { "name": "Spatial Functions", "children": [
      { "name": "ST_Distance()", "children": [
        { "name": "SELECT ST_Distance(point1, point2) FROM locations;" },
        { "name": "-- Calculates the distance between two geometries" }
      ] },
      { "name": "ST_Contains()", "children": [
        { "name": "SELECT * FROM stores WHERE ST_Contains(delivery_zone, @customer_location);" },
        { "name": "-- Checks if one geometry contains another" }
      ] },
      { "name": "ST_AsText()", "children": [
        { "name": "SELECT ST_AsText(location) FROM stores;" },
        { "name": "-- Converts geometry data to its Well-Known Text (WKT) representation" }
      ] }
    ] }
  ] },
  { "name": "Modern MySQL Features (8.0+)", "children": [
    { "name": "Invisible Columns", "children": [
      { "name": "ALTER TABLE users ADD COLUMN internal_notes TEXT INVISIBLE;" },
      { "name": "-- Column doesn't show in `SELECT *`, must be selected explicitly" }
    ] },
    { "name": "Descending Indexes", "children": [
      { "name": "CREATE INDEX idx_date_desc ON events(event_date DESC);" },
      { "name": "-- Improves performance for queries with `ORDER BY ... DESC`" }
    ] },
    { "name": "Histograms for Optimizer", "children": [
      { "name": "ANALYZE TABLE t UPDATE HISTOGRAM ON col;" },
      { "name": "-- Provides the query optimizer with better data distribution stats" }
    ] },
    { "name": "Enhanced Authentication (caching_sha2_password)", "code": "CREATE USER IF NOT EXISTS 'demo'@'localhost' IDENTIFIED WITH caching_sha2_password BY 'Str0ng#Passw0rd!';\nSELECT user, plugin FROM mysql.user WHERE user = 'demo';", "output": "MySQL 8.0\n+------+-----------------------+\n| user | plugin                |\n+------+-----------------------+\n| demo | caching_sha2_password |\n+------+-----------------------+", "children": [
      { "name": "-- Default authentication plugin, more secure than the old one" },
      { "name": "-- Can require configuration in older clients" }
    ] },
    { "name": "Role-based access control", "children": [
      { "name": "CREATE ROLE 'app_read', 'app_write';" },
      { "name": "GRANT 'app_read' TO 'user1'@'localhost';" }
    ] },
    { "name": "RESTART command", "code": "RESTART;   -- needs SHUTDOWN privilege and a supervising process such as systemd", "children": [
      { "name": "RESTART;" },
      { "name": "-- A new, cleaner way to restart the MySQL server instance" }
    ] },
    { "name": "Security auditing", "code": "SET PERSIST general_log = OFF;\nSHOW VARIABLES LIKE 'general_log%';\n-- full audit trail: MySQL Enterprise Audit, or the audit plugins of community forks", "output": "MySQL 8.0\n+------------------+-----------------------+\n| Variable_name    | Value                 |\n+------------------+-----------------------+\n| general_log      | OFF                   |\n| general_log_file | /var/lib/mysql/vm.log |\n+------------------+-----------------------+", "children": [
      { "name": "-- MySQL Enterprise Audit provides robust logging of server activity" },
      { "name": "-- Can also use open-source alternatives like the Percona Audit Log Plugin" }
    ] },
    { "name": "Clone Plugin", "code": "INSTALL PLUGIN clone SONAME 'mysql_clone.so';\nCLONE LOCAL DATA DIRECTORY = '/var/lib/mysql-clone';", "children": [
      { "name": "CLONE INSTANCE FROM 'user'@'host':3306 IDENTIFIED BY '<password>';" },
      { "name": "-- A fast way to provision replicas by physically copying data" }
    ] },
    { "name": "TABLE Statement", "children": [
      { "name": "TABLE my_table ORDER BY col LIMIT 10;" },
      { "name": "-- A shorthand for `SELECT * FROM my_table ...`" }
    ] },
    { "name": "VALUES Statement", "children": [
      { "name": "VALUES ROW(1, 'a'), ROW(2, 'b');" },
      { "name": "-- Generates a table from literal values, useful in CTEs" }
    ] }
  ] },
  { "name": "Order of Execution of SQL Query", "children": [
    { "name": "1. FROM / JOINs", "code": "SELECT * FROM emp e JOIN dept d ON d.dept_id = e.dept_id;   -- builds the row set first", "output": "MySQL 8.0\n+----+-------+---------+------------+--------+------------+---------+-------+\n| id | name  | dept_id | manager_id | salary | hired      | dept_id | dname |\n+----+-------+---------+------------+--------+------------+---------+-------+\n|  1 | Asha  |       1 |       NULL | 120000 | 2020-01-10 |       1 | IT    |\n|  2 | Bilal |       1 |          1 |  90000 | 2021-03-15 |       1 | IT    |\n|  3 | Chen  |       1 |          1 |  90000 | 2022-07-01 |       1 | IT    |\n|  4 | Dina  |       2 |          1 |  70000 | 2019-11-20 |       2 | HR    |\n|  5 | Eli   |       2 |          4 |  65000 | 2023-02-05 |       2 | HR    |\n|  6 | Farah |       3 |          1 |  80000 | 2021-09-30 |       3 | Sales |\n|  7 | Gopal |       3 |          6 |  95000 | 2024-01-08 |       3 | Sales |\n+----+-------+---------+------------+--------+------------+---------+-------+", "children": [
      { "name": "All tables and joins are processed first to create the working dataset." }
    ] },
    { "name": "2. WHERE", "code": "SELECT * FROM emp WHERE salary > 60000;   -- cannot use SELECT aliases or aggregates here", "output": "MySQL 8.0\n+----+-------+---------+------------+--------+------------+\n| id | name  | dept_id | manager_id | salary | hired      |\n+----+-------+---------+------------+--------+------------+\n|  1 | Asha  |       1 |       NULL | 120000 | 2020-01-10 |\n|  2 | Bilal |       1 |          1 |  90000 | 2021-03-15 |\n|  3 | Chen  |       1 |          1 |  90000 | 2022-07-01 |\n|  4 | Dina  |       2 |          1 |  70000 | 2019-11-20 |\n|  5 | Eli   |       2 |          4 |  65000 | 2023-02-05 |\n|  6 | Farah |       3 |          1 |  80000 | 2021-09-30 |\n|  7 | Gopal |       3 |          6 |  95000 | 2024-01-08 |\n+----+-------+---------+------------+--------+------------+", "children": [
      { "name": "Rows that do not match the WHERE condition are filtered out." }
    ] },
    { "name": "3. GROUP BY", "code": "SELECT dept_id, COUNT(*) FROM emp GROUP BY dept_id;", "output": "MySQL 8.0\n+---------+----------+\n| dept_id | COUNT(*) |\n+---------+----------+\n|       1 |        3 |\n|       2 |        2 |\n|       3 |        2 |\n|    NULL |        1 |\n+---------+----------+", "children": [
      { "name": "The remaining rows are grouped based on common values in a column." }
    ] },
    { "name": "4. HAVING", "code": "SELECT dept_id, COUNT(*) AS n FROM emp GROUP BY dept_id HAVING n > 1;", "output": "MySQL 8.0\n+---------+---+\n| dept_id | n |\n+---------+---+\n|       1 | 3 |\n|       2 | 2 |\n|       3 | 2 |\n+---------+---+", "children": [
      { "name": "Groups that do not match the HAVING condition are filtered out." }
    ] },
    { "name": "5. SELECT", "code": "SELECT name, salary * 12 AS annual, RANK() OVER (ORDER BY salary DESC) AS r FROM emp;", "output": "MySQL 8.0\n+-------+---------+---+\n| name  | annual  | r |\n+-------+---------+---+\n| Asha  | 1440000 | 1 |\n| Gopal | 1140000 | 2 |\n| Bilal | 1080000 | 3 |\n| Chen  | 1080000 | 3 |\n| Farah |  960000 | 5 |\n| Dina  |  840000 | 6 |\n| Eli   |  780000 | 7 |\n| Hana  |  600000 | 8 |\n+-------+---------+---+", "children": [
      { "name": "The requested expressions/columns in the SELECT list are processed." }
    ] },
    { "name": "6. DISTINCT", "code": "SELECT DISTINCT dept_id FROM emp;", "output": "MySQL 8.0\n+---------+\n| dept_id |\n+---------+\n|       1 |\n|       2 |\n|       3 |\n|    NULL |\n+---------+", "children": [
      { "name": "Duplicate rows are removed from the result set." }
    ] },
    { "name": "7. ORDER BY", "code": "SELECT name, salary * 12 AS annual FROM emp ORDER BY annual DESC;   -- aliases allowed here", "output": "MySQL 8.0\n+-------+---------+\n| name  | annual  |\n+-------+---------+\n| Asha  | 1440000 |\n| Gopal | 1140000 |\n| Bilal | 1080000 |\n| Chen  | 1080000 |\n| Farah |  960000 |\n| Dina  |  840000 |\n| Eli   |  780000 |\n| Hana  |  600000 |\n+-------+---------+", "children": [
      { "name": "The result set is sorted according to the specified columns." }
    ] },
    { "name": "8. LIMIT / OFFSET", "code": "SELECT name FROM emp ORDER BY id LIMIT 3 OFFSET 2;", "output": "MySQL 8.0\n+------+\n| name |\n+------+\n| Chen |\n| Dina |\n| Eli  |\n+------+", "children": [
      { "name": "Finally, only the specified subset of rows is returned." }
    ] }
  ] },
  { "name": "Backup and Restore", "children": [
    { "name": "mysqldump utility", "children": [
      { "name": "mysqldump > dump.sql", "children": [
        { "name": "mysqldump -u root -p sales_db > sales_db_backup.sql;" },
        { "name": "-- Creates a logical backup (SQL statements)" }
      ] },
      { "name": "--single-transaction", "children": [
        { "name": "-- For InnoDB, creates a consistent snapshot without locking tables" },
        { "name": "mysqldump --single-transaction dbname > backup.sql;" }
      ] },
      { "name": "Include Stored Routines/Events", "children": [
        { "name": "--routines", "children": [
          { "name": "mysqldump --routines dbname > backup.sql;" },
          { "name": "-- Includes stored procedures and functions" }
        ] },
        { "name": "--triggers", "children": [
          { "name": "mysqldump --triggers dbname > backup.sql;" },
          { "name": "-- Includes triggers on tables" }
        ] },
        { "name": "--events", "children": [
          { "name": "mysqldump --events dbname > backup.sql;" },
          { "name": "-- Includes scheduled events" }
        ] }
      ] },
      { "name": "Data/Schema Control", "children": [
        { "name": "--no-data", "children": [
          { "name": "mysqldump --no-data dbname > schema.sql;" },
          { "name": "-- Dumps only the schema (CREATE TABLE statements)" }
        ] },
        { "name": "--no-create-info", "children": [
          { "name": "mysqldump --no-create-info dbname > data.sql;" },
          { "name": "-- Dumps only the data (INSERT statements)" }
        ] }
      ] }
    ] },
    { "name": "mysqlpump (removed in 8.4)", "desc": "Deprecated in 8.0.34 and removed in 8.4. Use MySQL Shell dump utilities or mysqldump.", "children": [
      { "name": "util.dumpSchemas(['sales','users'], '/backups/dump', {threads: 4})" },
      { "name": "-- MySQL Shell parallel dump" }
    ] },
    { "name": "Physical Backups (Percona XtraBackup)", "children": [
      { "name": "-- A very fast, non-blocking method for creating physical backups" },
      { "name": "xtrabackup --backup --target-dir=/backups/" }
    ] },
    { "name": "Import data", "children": [
      { "name": "mysql < dump.sql", "children": [
        { "name": "mysql -u root -p sales_db < sales_db_backup.sql;" },
        { "name": "-- Restores a backup from a mysqldump file" }
      ] },
      { "name": "SOURCE /path/to/dump.sql;", "code": "SOURCE /path/to/dump.sql;\nmysql -u root -p mydb < /path/to/dump.sql", "children": [
        { "name": "-- Can be run from within the MySQL client" },
        { "name": "SOURCE /backups/schema.sql;" }
      ] }
    ] },
    { "name": "Binary Logs (Point-in-Time Recovery)", "children": [
      { "name": "mysqlbinlog utility", "children": [
        { "name": "mysqlbinlog binlog.000001 > recovery.sql;" },
        { "name": "-- Used to inspect and apply binary log events for recovery" }
      ] },
      { "name": "SHOW BINARY LOGS;", "children": [
        { "name": "SHOW BINARY LOGS;" },
        { "name": "SHOW BINARY LOG STATUS; /* replaces SHOW MASTER STATUS (8.4+) */" }
      ] }
    ] },
    { "name": "CSV / Delimited data imports", "children": [
      { "name": "LOAD DATA INFILE ...", "children": [
        { "name": "LOAD DATA INFILE '/tmp/data.csv' INTO TABLE my_table FIELDS TERMINATED BY ',';" },
        { "name": "-- A very fast way to bulk-load data" }
      ] },
      { "name": "LOAD XML INFILE ...", "children": [
        { "name": "LOAD XML LOCAL INFILE '/tmp/data.xml' INTO TABLE my_table;" },
        { "name": "-- Bulk load from an XML file" }
      ] },
      { "name": "SELECT ... INTO OUTFILE ...", "children": [
        { "name": "SELECT * FROM users INTO OUTFILE '/tmp/users.csv' FIELDS TERMINATED BY ',';" },
        { "name": "-- Exports query results to a file on the server" }
      ] }
    ] },
    { "name": "MySQL Shell dump & load", "desc": "Parallel, compressed logical backups; the modern replacement for mysqlpump.", "code": "util.dumpInstance('/backups/full', {threads: 8})\nutil.loadDump('/backups/full', {threads: 8})" },
    { "name": "Point-in-time recovery walkthrough", "desc": "Restore the full backup, then replay binary logs up to just before the mistake.", "code": "mysqlbinlog --stop-datetime=\"2026-12-27 10:14:59\" binlog.000007 | mysql -u root -p" },
    { "name": "Test your restores", "desc": "A backup is only proven once you have restored it.", "code": "mysqldump --single-transaction --databases mydb > mydb.sql\nmysql -h restore-test-host -u root -p < mydb.sql\nmysql -h restore-test-host -e \"CHECK TABLE mydb.orders; SELECT COUNT(*) FROM mydb.orders;\"" }
  ] },
  { "name": "Security and User Management", "children": [
    { "name": "Create users", "children": [
      { "name": "CREATE USER 'u'@'h' IDENTIFIED BY 'p';", "children": [
        { "name": "CREATE USER 'webapp'@'localhost' IDENTIFIED BY 'secure_password';" },
        { "name": "CREATE USER 'reporter'@'%' IDENTIFIED BY 'another_password';" }
      ] }
    ] },
    { "name": "Manage users", "children": [
      { "name": "DROP USER 'u'@'h'", "children": [
        { "name": "DROP USER 'olduser'@'localhost';" },
        { "name": "DROP USER IF EXISTS 'temp_user'@'%';" }
      ] },
      { "name": "RENAME USER 'u'@'h' TO 'nu'@'h';", "children": [
        { "name": "RENAME USER 'webapp'@'localhost' TO 'app_user'@'localhost';" },
        { "name": "RENAME USER 'reporter'@'%' TO 'analyst'@'%';" }
      ] }
    ] },
    { "name": "Grant privileges", "children": [
      { "name": "GRANT SELECT, INSERT ON db.* TO 'u'@'h';", "children": [
        { "name": "GRANT SELECT, INSERT, UPDATE ON sales_db.* TO 'webapp'@'localhost';" },
        { "name": "GRANT SELECT ON reports_db.sales_summary TO 'reporter'@'%';" }
      ] },
      { "name": "GRANT ALL PRIVILEGES ...", "children": [
        { "name": "GRANT ALL PRIVILEGES ON *.* TO 'admin'@'localhost' WITH GRANT OPTION;" },
        { "name": "-- Use with extreme caution" }
      ] },
      { "name": "WITH GRANT OPTION", "children": [
        { "name": "-- Allows the user to grant their own privileges to other users" },
        { "name": "GRANT SELECT ON db.* TO 'team_lead'@'%' WITH GRANT OPTION;" }
      ] }
    ] },
    { "name": "Revoke privileges", "children": [
      { "name": "REVOKE SELECT ON db.* FROM 'u'@'h';", "children": [
        { "name": "REVOKE UPDATE, DELETE ON sales_db.* FROM 'webapp'@'localhost';" },
        { "name": "REVOKE ALL PRIVILEGES, GRANT OPTION FROM 'admin'@'localhost';" }
      ] }
    ] },
    { "name": "Password management", "children": [
      { "name": "ALTER USER ... IDENTIFIED BY ...", "children": [
        { "name": "ALTER USER 'webapp'@'localhost' IDENTIFIED BY 'new_strong_password';" },
        { "name": "ALTER USER 'root'@'localhost' IDENTIFIED WITH caching_sha2_password BY '...';" }
      ] },
      { "name": "Password Validation Component", "children": [
        { "name": "-- Enforces password policies (length, complexity)" },
        { "name": "INSTALL COMPONENT 'file://component_validate_password';" }
      ] },
      { "name": "SHOW GRANTS FOR 'u'@'h';", "children": [
        { "name": "SHOW GRANTS FOR 'webapp'@'localhost';" },
        { "name": "SHOW GRANTS FOR CURRENT_USER();" }
      ] }
    ] },
    { "name": "Secure Connections (SSL/TLS)", "children": [
      { "name": "-- Configure MySQL server with SSL certificates" },
      { "name": "ALTER USER 'user'@'%' REQUIRE SSL;" }
    ] },
    { "name": "Proxy Users", "children": [
      { "name": "-- Allows one user to impersonate another" },
      { "name": "GRANT PROXY ON 'real_user' TO 'proxy_user';" }
    ] },
    { "name": "Roles in depth", "code": "CREATE ROLE 'analyst';\nGRANT SELECT ON sales.* TO 'analyst';\nGRANT 'analyst' TO 'maya'@'%';\nSET DEFAULT ROLE 'analyst' TO 'maya'@'%';" },
    { "name": "Require TLS per account", "code": "ALTER USER 'webapp'@'%' REQUIRE SSL;" },
    { "name": "Authentication plugins", "desc": "caching_sha2_password is the default; mysql_native_password is gone from 9.0.", "code": "SELECT plugin_name, plugin_status FROM information_schema.plugins WHERE plugin_type = 'AUTHENTICATION';", "output": "MySQL 8.0\n+-----------------------+---------------+\n| plugin_name           | plugin_status |\n+-----------------------+---------------+\n| mysql_native_password | ACTIVE        |\n| sha256_password       | ACTIVE        |\n| caching_sha2_password | ACTIVE        |\n| auth_socket           | ACTIVE        |\n+-----------------------+---------------+" },
    { "name": "Multi-factor authentication", "desc": "Up to three factors per account.", "code": "-- MySQL 8.0.27+; second factor needs the matching plugin (not run here)\nALTER USER 'app'@'%' ADD 2 FACTOR IDENTIFIED WITH authentication_fido;" },
    { "name": "Dual passwords", "desc": "Rotate credentials without downtime.", "code": "ALTER USER 'app'@'%' IDENTIFIED BY '<new>' RETAIN CURRENT PASSWORD;\nALTER USER 'app'@'%' DISCARD OLD PASSWORD;" },
    { "name": "Lockout and expiry", "code": "ALTER USER 'app'@'%' FAILED_LOGIN_ATTEMPTS 5 PASSWORD_LOCK_TIME 1 PASSWORD EXPIRE INTERVAL 90 DAY;" },
    { "name": "Encryption at rest", "desc": "InnoDB tablespace, redo and undo encryption with a keyring.", "code": "ALTER TABLE secrets ENCRYPTION='Y';" },
    { "name": "SQL injection defense", "desc": "Use parameterized queries and least-privilege accounts; never concatenate user input into SQL.", "code": "PREPARE s FROM 'SELECT name FROM emp WHERE name = ?';\nSET @n = \"x' OR '1'='1\";\nEXECUTE s USING @n;   -- returns nothing: the input is data, not SQL\nDEALLOCATE PREPARE s;" },
    { "name": "Partial revokes", "desc": "With partial_revokes=ON, revoke a schema from a global grant.", "code": "SET PERSIST partial_revokes = ON;\nCREATE USER IF NOT EXISTS 'reader'@'localhost' IDENTIFIED BY 'Str0ng#Passw0rd!';\nGRANT SELECT ON *.* TO 'reader'@'localhost';\nREVOKE SELECT ON mysql.* FROM 'reader'@'localhost';\nSHOW GRANTS FOR 'reader'@'localhost';", "output": "MySQL 8.0\n+------------------------------------------------------+\n| Grants for reader@localhost                          |\n+------------------------------------------------------+\n| GRANT SELECT ON *.* TO `reader`@`localhost`          |\n| REVOKE SELECT ON `mysql`.* FROM `reader`@`localhost` |\n+------------------------------------------------------+" }
  ] },
  { "name": "Advanced Database Architecture", "children": [
    { "name": "Table Partitioning", "children": [
      { "name": "RANGE, HASH, LIST, KEY partitioning", "children": [
        { "name": "PARTITION BY RANGE (YEAR(order_date)) (...);" },
        { "name": "-- Breaks a large table into smaller, more manageable pieces" }
      ] },
      { "name": "Partition pruning", "desc": "Only relevant partitions are read when the filter uses the partition key.", "code": "CREATE TABLE ev (id BIGINT, d DATE, PRIMARY KEY (id, d))\nPARTITION BY RANGE COLUMNS (d) (\n  PARTITION p2025 VALUES LESS THAN ('2026-01-01'),\n  PARTITION p2026 VALUES LESS THAN ('2027-01-01'),\n  PARTITION pmax  VALUES LESS THAN (MAXVALUE));" },
      { "name": "Drop old data instantly", "code": "ALTER TABLE ev DROP PARTITION p2025;" },
      { "name": "Limitations", "desc": "Every unique key must include the partition columns; partitioned InnoDB tables do not support foreign keys.", "code": "-- every unique key must include the partitioning column; no foreign keys on partitioned InnoDB tables\nCREATE TABLE sales_p (id INT, d DATE, PRIMARY KEY (id, d))\nPARTITION BY RANGE COLUMNS (d) (PARTITION p2025 VALUES LESS THAN ('2026-01-01'), PARTITION pmax VALUES LESS THAN (MAXVALUE));\nEXPLAIN SELECT * FROM sales_p WHERE d = '2025-05-01';   -- partitions column shows pruning", "output": "MySQL 8.0\n+----+-------------+---------+------------+-------+---------------+---------+---------+------+------+----------+--------------------------+\n| id | select_type | table   | partitions | type  | possible_keys | key     | key_len | ref  | rows | filtered | Extra                    |\n+----+-------------+---------+------------+-------+---------------+---------+---------+------+------+----------+--------------------------+\n|  1 | SIMPLE      | sales_p | p2025      | index | PRIMARY       | PRIMARY | 7       | NULL |    1 |   100.00 | Using where; Using index |\n+----+-------------+---------+------------+-------+---------------+---------+---------+------+------+----------+--------------------------+" }
    ] },
    { "name": "Replication", "children": [
      { "name": "Source-Replica (Master-Slave)", "code": "-- on the replica\nCHANGE REPLICATION SOURCE TO SOURCE_HOST='src', SOURCE_USER='repl', SOURCE_PASSWORD='***', SOURCE_AUTO_POSITION=1, SOURCE_SSL=1;\nSTART REPLICA;\nSHOW REPLICA STATUS\\G", "children": [
        { "name": "-- For scaling reads and providing high availability" },
        { "name": "-- A replica server follows the changes from a source server" }
      ] },
      { "name": "Row-based vs Statement-based", "children": [
        { "name": "-- Row-based (default) is safer, logs the changed rows" },
        { "name": "-- Statement-based logs the SQL statements, can be non-deterministic" }
      ] },
      { "name": "GTID-based replication", "code": "# my.cnf on source and replica\ngtid_mode=ON\nenforce_gtid_consistency=ON\nserver_id=1        # unique per server", "children": [
        { "name": "-- Global Transaction Identifiers simplify failover" },
        { "name": "-- The preferred method in modern MySQL" }
      ] },
      { "name": "Group Replication", "code": "# my.cnf\nplugin_load_add='group_replication.so'\ngroup_replication_group_name=\"aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa\"\ngroup_replication_local_address=\"node1:33061\"\ngroup_replication_group_seeds=\"node1:33061,node2:33061,node3:33061\"", "children": [
        { "name": "-- Used for creating fault-tolerant clusters with multi-master updates" },
        { "name": "-- Forms the basis of InnoDB Cluster" }
      ] },
      { "name": "SHOW REPLICA STATUS;", "children": [
        { "name": "SHOW REPLICA STATUS\\G" },
        { "name": "-- The most important command for monitoring replication health" }
      ] },
      { "name": "Configure a replica", "desc": "Modern terminology and syntax.", "code": "CHANGE REPLICATION SOURCE TO SOURCE_HOST='src', SOURCE_USER='repl',\n  SOURCE_PASSWORD='<password>', SOURCE_AUTO_POSITION=1, SOURCE_SSL=1;\nSTART REPLICA;" },
      { "name": "Semisynchronous replication", "desc": "Commit waits until a replica has received the transaction.", "code": "INSTALL PLUGIN rpl_semi_sync_source SONAME 'semisync_source.so';\nSET GLOBAL rpl_semi_sync_source_enabled = 1;\nSHOW STATUS LIKE 'Rpl_semi_sync_source%';", "output": "MySQL 8.0\n+--------------------------------------------+-------+\n| Variable_name                              | Value |\n+--------------------------------------------+-------+\n| Rpl_semi_sync_source_clients               | 0     |\n| Rpl_semi_sync_source_net_avg_wait_time     | 0     |\n| Rpl_semi_sync_source_net_wait_time         | 0     |\n| Rpl_semi_sync_source_net_waits             | 0     |\n| Rpl_semi_sync_source_no_times              | 0     |\n| Rpl_semi_sync_source_no_tx                 | 0     |\n| Rpl_semi_sync_source_status                | ON    |\n| Rpl_semi_sync_source_timefunc_failures     | 0     |\n| Rpl_semi_sync_source_tx_avg_wait_time      | 0     |\n| Rpl_semi_sync_source_tx_wait_time          | 0     |\n| Rpl_semi_sync_source_tx_waits              | 0     |" },
      { "name": "Parallel applier", "desc": "Multiple workers apply transactions to reduce lag.", "code": "SHOW VARIABLES LIKE 'replica_parallel_workers';\nSELECT * FROM performance_schema.replication_applier_status_by_worker;", "output": "MySQL 8.0\n+--------------------------+-------+\n| Variable_name            | Value |\n+--------------------------+-------+\n| replica_parallel_workers | 4     |\n+--------------------------+-------+" },
      { "name": "Change Stream Applier (26.7)", "desc": "New opt-in per-channel replica applier.", "code": "-- new in 26.7 (not run here); monitor apply progress\nSELECT * FROM performance_schema.replication_applier_status;" },
      { "name": "Removed legacy syntax", "desc": "8.4 removed SHOW MASTER STATUS, CHANGE MASTER TO and START SLAVE.", "code": "-- old: CHANGE MASTER TO / START SLAVE / SHOW SLAVE STATUS\nCHANGE REPLICATION SOURCE TO SOURCE_HOST='src';\nSTART REPLICA;\nSHOW REPLICA STATUS;" }
    ] },
    { "name": "High Availability Concepts", "children": [
      { "name": "MySQL InnoDB Cluster", "code": "# MySQL Shell (JavaScript mode)\ndba.configureInstance('root@node1:3306')\nvar c = dba.createCluster('prod')\nc.addInstance('root@node2:3306', {recoveryMethod:'clone'})\nc.status()", "children": [
        { "name": "-- A complete HA solution from Oracle using Group Replication" },
        { "name": "-- Includes MySQL Router for automatic failover" }
      ] },
      { "name": "Failover and DR", "children": [
        { "name": "-- Promoting a replica to be the new source after failure" },
        { "name": "-- Disaster Recovery (DR) planning for data centers" }
      ] },
      { "name": "Load balancing", "code": "# MySQL Router: port 6446 = read/write, 6447 = read only\nmysqlrouter --bootstrap root@node1:3306 --user=mysqlrouter", "children": [
        { "name": "-- Distributing read queries among multiple replicas" },
        { "name": "-- Tools like ProxySQL or MySQL Router can handle this" }
      ] },
      { "name": "InnoDB ReplicaSet", "desc": "Managed asynchronous replication via MySQL Shell.", "code": "var rs = dba.createReplicaSet('rs1')\nrs.addInstance('root@node2:3306')\nrs.status()" },
      { "name": "InnoDB ClusterSet", "desc": "Links clusters across regions for disaster recovery.", "code": "var cs = dba.getCluster().createClusterSet('global')\ncs.createReplicaCluster('root@dr1:3306', 'dr')\ncs.status()" },
      { "name": "MySQL Router", "desc": "Routes application connections and can split reads from writes.", "code": "mysqlrouter --bootstrap root@node1:3306 --directory /opt/router\n/opt/router/start.sh\nmysql -h 127.0.0.1 -P 6446 -u app -p" },
      { "name": "RPO and RTO", "desc": "How much data you may lose, and how long recovery may take.", "code": "SHOW VARIABLES WHERE Variable_name IN ('sync_binlog','innodb_flush_log_at_trx_commit');   -- both 1 = no committed data lost on crash", "output": "MySQL 8.0\n+--------------------------------+-------+\n| Variable_name                  | Value |\n+--------------------------------+-------+\n| innodb_flush_log_at_trx_commit | 1     |\n| sync_binlog                    | 1     |\n+--------------------------------+-------+" }
    ] },
    { "name": "Sharding (Conceptual)", "children": [
      { "name": "Application-level Sharding", "code": "-- route by hash of the shard key\nSELECT CRC32('customer-42') % 4 AS shard_no;", "output": "MySQL 8.0\n+----------+\n| shard_no |\n+----------+\n|        1 |\n+----------+", "children": [
        { "name": "-- The application logic decides which database shard to connect to" },
        { "name": "-- Provides maximum control but is complex to implement" }
      ] },
      { "name": "Vitess / ProxySQL", "code": "-- ProxySQL admin interface (not run here): send SELECTs to the reader group\nINSERT INTO mysql_query_rules (rule_id, active, match_digest, destination_hostgroup, apply) VALUES (1,1,'^SELECT',20,1);\nLOAD MYSQL QUERY RULES TO RUNTIME;", "children": [
        { "name": "-- Middleware that sits between the app and MySQL to manage sharding" },
        { "name": "-- Used to scale databases horizontally for write-heavy loads" }
      ] }
    ] },
    { "name": "Storage engines", "children": [
      { "name": "SHOW ENGINES;", "children": [
        { "name": "SHOW ENGINES;" },
        { "name": "-- Lists available storage engines and their status" }
      ] },
      { "name": "InnoDB (Default, ACID)", "code": "CREATE TABLE t_inno (id INT PRIMARY KEY) ENGINE=InnoDB;", "children": [
        { "name": "-- Supports transactions, row-level locking, and foreign keys" },
        { "name": "-- The best choice for most applications" }
      ] },
      { "name": "MyISAM (Legacy)", "code": "CREATE TABLE t_myi (id INT PRIMARY KEY) ENGINE=MyISAM;   -- no transactions, table locks", "children": [
        { "name": "-- No transaction support, uses table-level locking" },
        { "name": "-- Generally only used for legacy systems" }
      ] },
      { "name": "MEMORY (In-memory cache)", "code": "CREATE TABLE t_mem (k VARCHAR(20) PRIMARY KEY, v VARCHAR(100)) ENGINE=MEMORY;   -- lost on restart", "children": [
        { "name": "-- All data is stored in RAM, very fast but not durable" },
        { "name": "-- Good for temporary tables or caching" }
      ] },
      { "name": "ARCHIVE (High compression)", "code": "CREATE TABLE t_arc (ts DATETIME, msg VARCHAR(200)) ENGINE=ARCHIVE;   -- insert and select only", "children": [
        { "name": "-- Stores data in a highly compressed format" },
        { "name": "-- Used for archiving data, only allows inserts and selects" }
      ] }
    ] },
    { "name": "Connection pooling", "desc": "Reuse connections in the application or a proxy.", "code": "SHOW STATUS LIKE 'Threads_%';\nSHOW VARIABLES LIKE 'max_connections';\n-- application side: keep a small pool (for example 10-30 per instance) and reuse connections", "output": "MySQL 8.0\n+-------------------+-------+\n| Variable_name     | Value |\n+-------------------+-------+\n| Threads_cached    | 0     |\n| Threads_connected | 1     |\n| Threads_created   | 1     |\n| Threads_running   | 2     |\n+-------------------+-------+\n+-----------------+-------+\n| Variable_name   | Value |\n+-----------------+-------+\n| max_connections | 151   |\n+-----------------+-------+" },
    { "name": "Thread pool", "desc": "Handles many connections with fewer threads; in Community from 26.7.", "code": "SHOW VARIABLES LIKE 'thread_handling';   -- the thread pool plugin is Enterprise", "output": "MySQL 8.0\n+-----------------+---------------------------+\n| Variable_name   | Value                     |\n+-----------------+---------------------------+\n| thread_handling | one-thread-per-connection |\n+-----------------+---------------------------+" },
    { "name": "Caching layer", "desc": "Cache-aside with Redis or Memcached for hot reads.", "code": "-- cache-aside: read cache, on miss run this, store with a TTL, delete the key after writes\nSELECT id, name, salary FROM emp WHERE id = 1;", "output": "MySQL 8.0\n+----+------+--------+\n| id | name | salary |\n+----+------+--------+\n|  1 | Asha | 120000 |\n+----+------+--------+" }
  ] },
  { "name": "Performance Tuning and Optimization", "children": [
    { "name": "Query profiling with EXPLAIN", "children": [
      { "name": "EXPLAIN SELECT ...;", "children": [
        { "name": "EXPLAIN SELECT * FROM users WHERE last_name = 'Smith';" },
        { "name": "-- Shows the query execution plan" }
      ] },
      { "name": "EXPLAIN FORMAT=JSON ...", "children": [
        { "name": "EXPLAIN FORMAT=JSON SELECT ...;" },
        { "name": "-- Provides much more detail than the standard tabular output" }
      ] },
      { "name": "Key Columns (type, key, rows, extra)", "code": "EXPLAIN SELECT e.name, d.dname FROM emp e JOIN dept d ON d.dept_id = e.dept_id WHERE e.id = 1;\nEXPLAIN FORMAT=TREE SELECT * FROM emp WHERE salary > 80000;", "output": "MySQL 8.0\n+----+-------------+-------+------------+-------+---------------+---------+---------+-------+------+----------+-------+\n| id | select_type | table | partitions | type  | possible_keys | key     | key_len | ref   | rows | filtered | Extra |\n+----+-------------+-------+------------+-------+---------------+---------+---------+-------+------+----------+-------+\n|  1 | SIMPLE      | e     | NULL       | const | PRIMARY       | PRIMARY | 4       | const |    1 |   100.00 | NULL  |\n|  1 | SIMPLE      | d     | NULL       | const | PRIMARY       | PRIMARY | 4       | const |    1 |   100.00 | NULL  |\n+----+-------------+-------+------------+-------+---------------+---------+---------+-------+------+----------+-------+\n+------------------------------------------------------------------------------------------------------+\n| EXPLAIN                                                                                              |\n+------------------------------------------------------------------------------------------------------+\n| -> Filter: (emp.salary > 80000)  (cost=1.05 rows=2.67)\n    -> Table scan on emp  (cost=1.05 rows=8)\n |\n+------------------------------------------------------------------------------------------------------+", "children": [
        { "name": "-- `type`: Most important, want `ref` or `range`, avoid `ALL`" },
        { "name": "-- `Extra`: Look for 'Using filesort' or 'Using temporary'" }
      ] }
    ] },
    { "name": "Index Optimization", "children": [
      { "name": "Using appropriate indexes", "code": "CREATE INDEX ix_emp_dept_sal ON emp (dept_id, salary DESC);\nEXPLAIN SELECT name FROM emp WHERE dept_id = 1 ORDER BY salary DESC LIMIT 2;", "output": "MySQL 8.0\n+----+-------------+-------+------------+------+-----------------+-----------------+---------+-------+------+----------+-------+\n| id | select_type | table | partitions | type | possible_keys   | key             | key_len | ref   | rows | filtered | Extra |\n+----+-------------+-------+------------+------+-----------------+-----------------+---------+-------+------+----------+-------+\n|  1 | SIMPLE      | emp   | NULL       | ref  | ix_emp_dept_sal | ix_emp_dept_sal | 5       | const |    3 |   100.00 | NULL  |\n+----+-------------+-------+------------+------+-----------------+-----------------+---------+-------+------+----------+-------+", "children": [
        { "name": "-- Add indexes for columns used in WHERE, JOIN, and ORDER BY clauses" },
        { "name": "-- Don't over-index, as it slows down writes" }
      ] },
      { "name": "Index hints (USE, FORCE, IGNORE)", "children": [
        { "name": "SELECT * FROM users USE INDEX (idx_lastname) ...;" },
        { "name": "-- A way to guide the optimizer, use as a last resort" }
      ] },
      { "name": "Avoid functions on indexed columns", "children": [
        { "name": "-- BAD: WHERE YEAR(order_date) = 2024" },
        { "name": "-- GOOD: WHERE order_date >= '2024-01-01' AND order_date < '2025-01-01'" }
      ] }
    ] },
    { "name": "Optimizer Hints (8.0+)", "children": [
      { "name": "SELECT /*+ MAX_EXECUTION_TIME(1000) */ ...;" },
      { "name": "SELECT /*+ SET_VAR(sort_buffer_size=16M) */ ...;" }
    ] },
    { "name": "Server Configuration (my.cnf)", "children": [
      { "name": "innodb_buffer_pool_size", "code": "SELECT @@innodb_buffer_pool_size/1024/1024 AS mb;\nSET PERSIST innodb_buffer_pool_size = 2147483648;   -- commonly 50-75% of RAM on a dedicated server", "output": "MySQL 8.0\n+--------------+\n| mb           |\n+--------------+\n| 128.00000000 |\n+--------------+", "children": [
        { "name": "-- Most critical setting for InnoDB performance" },
        { "name": "-- Typically set to 50-70% of available RAM" }
      ] },
      { "name": "max_connections", "code": "SHOW STATUS LIKE 'Max_used_connections';\nSET PERSIST max_connections = 500;", "output": "MySQL 8.0\n+----------------------+-------+\n| Variable_name        | Value |\n+----------------------+-------+\n| Max_used_connections | 1     |\n+----------------------+-------+", "children": [
        { "name": "-- The maximum number of concurrent client connections" },
        { "name": "-- Don't set too high, can exhaust memory" }
      ] },
      { "name": "query_cache_size (removed)", "code": "SHOW VARIABLES LIKE 'query_cache%';   -- the query cache was removed in 8.0", "children": [
        { "name": "-- Query cache was removed in MySQL 8.0" },
        { "name": "-- Was a major bottleneck" }
      ] }
    ] },
    { "name": "Performance monitoring tools", "children": [
      { "name": "SHOW PROCESSLIST;", "children": [
        { "name": "SHOW FULL PROCESSLIST;" },
        { "name": "-- Shows currently running queries and their state" }
      ] },
      { "name": "SHOW GLOBAL STATUS;", "children": [
        { "name": "SHOW GLOBAL STATUS LIKE 'Innodb%';" },
        { "name": "-- Provides hundreds of server metrics" }
      ] },
      { "name": "Performance Schema & Sys Schema", "code": "SELECT * FROM sys.statement_analysis LIMIT 3;\nSELECT * FROM sys.schema_unused_indexes LIMIT 3;\nSELECT * FROM sys.schema_tables_with_full_table_scans LIMIT 3;", "output": "MySQL 8.0\n+-------------------------------------------------------------------+------+-----------+------------+-----------+------------+---------------+-------------+----\n| query                                                             | db   | full_scan | exec_count | err_count | warn_count | total_latency | max_latency | avg\n+-------------------------------------------------------------------+------+-----------+------------+-----------+------------+---------------+-------------+----\n| DROP SCHEMA IF EXISTS `prep`                                      | NULL |           |         93 |         0 |          1 | 10.77 s       | 10.01 s     | 115\n| CREATE TABLE `emp` ( `id` INTE ... lary` INTEGER , `hired` DATE ) | prep |           |        112 |         0 |          0 | 425.78 ms     | 5.76 ms     | 3.8\n| CREATE TABLE `dept` ( `dept_id ... Y , `dname` VARCHARACTER (?) ) | prep |           |        112 |         0 |          0 | 417.01 ms     | 6.02 ms     | 3.7\n+-------------------------------------------------------------------+------+-----------+------------+-----------+------------+---------------+-------------+----\n+--------------------+--------------------------------------+------------+\n| object_schema      | object_name                          | index_name |\n+--------------------+--------------------------------------+------------+\n| performance_schema | replication_applier_status_by_worker | THREAD_ID  |\n+--------------------+--------------------------------------+------------+", "children": [
        { "name": "-- Powerful, low-level instrumentation framework" },
        { "name": "-- Use `sys` schema for user-friendly, summarized views" }
      ] },
      { "name": "pt-query-digest", "code": "pt-query-digest /var/log/mysql/slow.log > report.txt", "children": [
        { "name": "-- A command-line tool from Percona Toolkit for analyzing slow logs" },
        { "name": "pt-query-digest /var/log/mysql/slow.log" }
      ] }
    ] },
    { "name": "EXPLAIN ANALYZE (8.0.18+)", "desc": "Runs the query and reports actual rows and time per step.", "code": "EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 10;" },
    { "name": "EXPLAIN access types", "desc": "Best to worst.", "code": "-- best to worst: system, const, eq_ref, ref, range, index, ALL\nEXPLAIN SELECT * FROM emp WHERE id = 1;                -- const\nEXPLAIN SELECT * FROM emp WHERE id BETWEEN 2 AND 4;    -- range\nEXPLAIN SELECT * FROM emp WHERE name = 'Asha';         -- ALL", "output": "MySQL 8.0\n+----+-------------+-------+------------+-------+---------------+---------+---------+-------+------+----------+-------+\n| id | select_type | table | partitions | type  | possible_keys | key     | key_len | ref   | rows | filtered | Extra |\n+----+-------------+-------+------------+-------+---------------+---------+---------+-------+------+----------+-------+\n|  1 | SIMPLE      | emp   | NULL       | const | PRIMARY       | PRIMARY | 4       | const |    1 |   100.00 | NULL  |\n+----+-------------+-------+------------+-------+---------------+---------+---------+-------+------+----------+-------+\n+----+-------------+-------+------------+-------+---------------+---------+---------+------+------+----------+-------------+\n| id | select_type | table | partitions | type  | possible_keys | key     | key_len | ref  | rows | filtered | Extra       |\n+----+-------------+-------+------------+-------+---------------+---------+---------+------+------+----------+-------------+\n|  1 | SIMPLE      | emp   | NULL       | range | PRIMARY       | PRIMARY | 4       | NULL |    3 |   100.00 | Using where |\n+----+-------------+-------+------------+-------+---------------+---------+---------+------+------+----------+-------------+\n+----+-------------+-------+------------+------+---------------+------+---------+------+------+----------+-------------+\n| id | select_type | table | partitions | type | possible_keys | key  | key_len | ref  | rows | filtered | Extra       |\n+----+-------------+-------+------------+------+---------------+------+---------+------+------+----------+-------------+\n|  1 | SIMPLE      | emp   | NULL       | ALL  | NULL          | NULL | NULL    | NULL |    8 |    12.50 | Using where |", "children": [
      { "name": "system / const", "desc": "At most one row." },
      { "name": "eq_ref", "desc": "One row per join row via a unique key." },
      { "name": "ref", "desc": "Several rows from a non-unique index." },
      { "name": "range", "desc": "Bounded index scan." },
      { "name": "index", "desc": "Full index scan." },
      { "name": "ALL", "desc": "Full table scan." }
    ] },
    { "name": "Save a plan as JSON", "code": "EXPLAIN FORMAT=JSON INTO @plan SELECT * FROM t;" },
    { "name": "Hypergraph optimizer (9.7)", "desc": "Alternative join optimizer, now in Community Edition; test per query.", "code": "SET optimizer_switch = 'hypergraph_optimizer=on';" },
    { "name": "Join algorithms", "desc": "Nested-loop with index lookups, and hash join (8.0.18+) when no index helps.", "code": "EXPLAIN FORMAT=TREE SELECT /*+ NO_INDEX(d) */ * FROM emp e JOIN dept d ON d.dept_id = e.dept_id;   -- hash join", "output": "MySQL 8.0\n+---------------------------------------------------------------------------------------------------------------------------------------------------------------\n| EXPLAIN                                                                                                                                                       \n+---------------------------------------------------------------------------------------------------------------------------------------------------------------\n| -> Inner hash join (e.dept_id = d.dept_id)  (cost=4.1 rows=4)\n    -> Table scan on e  (cost=0.0876 rows=8)\n    -> Hash\n        -> Table scan on d  (cost=0.65 rows=4)\n |\n+---------------------------------------------------------------------------------------------------------------------------------------------------------------" },
    { "name": "Histograms", "desc": "Statistics for skewed, unindexed columns.", "code": "ANALYZE TABLE orders UPDATE HISTOGRAM ON status WITH 32 BUCKETS;" },
    { "name": "Optimizer trace", "desc": "Shows why a plan was chosen.", "code": "SET optimizer_trace = 'enabled=on';\nSELECT * FROM information_schema.OPTIMIZER_TRACE\\G" },
    { "name": "Slow query log", "code": "SET GLOBAL slow_query_log = ON;\nSET GLOBAL long_query_time = 1;" },
    { "name": "sys schema reports", "code": "SELECT * FROM sys.statement_analysis LIMIT 10;\nSELECT * FROM sys.statements_with_full_table_scans LIMIT 10;" },
    { "name": "Resource groups", "desc": "Assign threads to CPU sets and priorities.", "code": "CREATE RESOURCE GROUP reporting TYPE = USER VCPU = 0 THREAD_PRIORITY = 10;\nSELECT /*+ RESOURCE_GROUP(reporting) */ COUNT(*) FROM emp;", "output": "MySQL 8.0\n+----------+\n| COUNT(*) |\n+----------+\n|        8 |\n+----------+" }
  ] },
  { "name": "Miscellaneous Useful Commands", "children": [
    { "name": "Process Management", "children": [
      { "name": "SHOW FULL PROCESSLIST;", "children": [
        { "name": "-- See all currently executing queries" },
        { "name": "SHOW FULL PROCESSLIST;" }
      ] },
      { "name": "KILL QUERY <id>;", "children": [
        { "name": "KILL QUERY 12345;" },
        { "name": "-- Terminates a specific query without disconnecting the client" }
      ] },
      { "name": "KILL CONNECTION <id>;", "children": [
        { "name": "KILL CONNECTION 12345;" },
        { "name": "-- Kills the client's entire connection" }
      ] }
    ] },
    { "name": "Server Status & Variables", "children": [
      { "name": "SHOW GLOBAL STATUS LIKE '...';", "children": [
        { "name": "SHOW GLOBAL STATUS LIKE 'Threads_connected';" },
        { "name": "SHOW SESSION STATUS LIKE 'Uptime';" }
      ] },
      { "name": "SHOW VARIABLES LIKE '...';", "children": [
        { "name": "SHOW VARIABLES LIKE 'innodb_buffer_pool_size';" },
        { "name": "SHOW GLOBAL VARIABLES LIKE 'max_connections';" }
      ] }
    ] },
    { "name": "INFORMATION_SCHEMA (Metadata)", "children": [
      { "name": "Querying Server Metadata", "children": [
        { "name": "TABLES", "children": [
          { "name": "SELECT table_name, engine FROM INFORMATION_SCHEMA.TABLES;" },
          { "name": "-- Get info about tables in a database" }
        ] },
        { "name": "COLUMNS", "children": [
          { "name": "SELECT column_name, data_type FROM INFORMATION_SCHEMA.COLUMNS;" },
          { "name": "-- Get info about columns in a table" }
        ] },
        { "name": "STATISTICS", "children": [
          { "name": "SELECT index_name, column_name FROM INFORMATION_SCHEMA.STATISTICS;" },
          { "name": "-- Get info about indexes" }
        ] },
        { "name": "PROCESSLIST", "children": [
          { "name": "SELECT * FROM INFORMATION_SCHEMA.PROCESSLIST;" },
          { "name": "-- Alternative to SHOW PROCESSLIST" }
        ] }
      ] }
    ] },
    { "name": "FLUSH commands", "children": [
      { "name": "FLUSH PRIVILEGES;", "desc": "Deprecated since 9.2. GRANT and REVOKE take effect without it.", "children": [
        { "name": "-- Reloads the grant tables after manual edits (rarely needed)" },
        { "name": "FLUSH PRIVILEGES;", "desc": "Deprecated since 9.2. GRANT and REVOKE take effect without it." }
      ] },
      { "name": "FLUSH TABLES;", "children": [
        { "name": "-- Closes all open tables and forces tables to be reopened" },
        { "name": "FLUSH TABLES WITH READ LOCK;" }
      ] },
      { "name": "FLUSH LOGS;", "children": [
        { "name": "-- Closes and reopens log files (e.g., binary log, error log)" },
        { "name": "FLUSH BINARY LOGS;" }
      ] }
    ] },
    { "name": "Temporary tables", "children": [
      { "name": "CREATE TEMPORARY TABLE ...", "children": [
        { "name": "CREATE TEMPORARY TABLE temp_user_ids (id INT);" },
        { "name": "-- A table that exists only for the current session" }
      ] }
    ] },
    { "name": "Database maintenance", "children": [
      { "name": "REPAIR TABLE tablename;", "children": [
        { "name": "REPAIR TABLE my_isam_table;" },
        { "name": "-- For MyISAM tables only" }
      ] },
      { "name": "OPTIMIZE TABLE tablename;", "children": [
        { "name": "OPTIMIZE TABLE users;" },
        { "name": "-- Reclaims unused space and defragments the table data" }
      ] },
      { "name": "ANALYZE TABLE tablename;", "children": [
        { "name": "ANALYZE TABLE products;" },
        { "name": "-- Updates statistics about key distribution for the optimizer" }
      ] }
    ] }
  ] },
  { "name": "Database Design and Modeling", "children": [
    { "name": "Entity-Relationship modeling", "desc": "Identify entities, attributes and relationships before writing DDL.", "children": [
      { "name": "One-to-one", "desc": "Foreign key with a UNIQUE constraint." },
      { "name": "One-to-many", "desc": "Foreign key on the \"many\" side." },
      { "name": "Many-to-many", "desc": "Junction table with a composite primary key.", "code": "CREATE TABLE enrollment (\n  student_id BIGINT NOT NULL,\n  course_id  BIGINT NOT NULL,\n  PRIMARY KEY (student_id, course_id),\n  FOREIGN KEY (student_id) REFERENCES student(id),\n  FOREIGN KEY (course_id)  REFERENCES course(id)\n);" }
    ] },
    { "name": "Normalization", "desc": "Removes redundancy and update anomalies.", "code": "-- unnormalised: orders(order_id, customer_name, customer_city, product_names)\nCREATE TABLE cust (cust_id INT PRIMARY KEY, name VARCHAR(50), city VARCHAR(50));\nCREATE TABLE ord (order_id INT PRIMARY KEY, cust_id INT, FOREIGN KEY (cust_id) REFERENCES cust(cust_id));\nCREATE TABLE item (order_id INT, product_id INT, qty INT, PRIMARY KEY (order_id, product_id), FOREIGN KEY (order_id) REFERENCES ord(order_id));", "children": [
      { "name": "1NF", "desc": "Atomic column values, no repeating groups." },
      { "name": "2NF", "desc": "1NF, and no column depends on only part of a composite key." },
      { "name": "3NF", "desc": "2NF, and no non-key column depends on another non-key column." },
      { "name": "BCNF", "desc": "Every determinant is a candidate key." },
      { "name": "Denormalization", "desc": "Deliberate duplication to speed reads; you must keep the copies in sync." }
    ] },
    { "name": "Choosing primary keys", "desc": "InnoDB clusters rows by primary key, so keys should be short and increasing.", "children": [
      { "name": "BIGINT AUTO_INCREMENT", "desc": "Compact and append-friendly default." },
      { "name": "UUID as BINARY(16)", "desc": "UUID_TO_BIN(uuid, 1) reorders time bits for better insert locality.", "code": "CREATE TABLE t (id BINARY(16) PRIMARY KEY DEFAULT (UUID_TO_BIN(UUID(), 1)), v INT);\nSELECT BIN_TO_UUID(id, 1) FROM t;" },
      { "name": "Generated invisible primary key", "desc": "Server adds a hidden key to InnoDB tables created without one.", "code": "SET sql_generate_invisible_primary_key = ON;" }
    ] },
    { "name": "Star and snowflake schemas", "desc": "Fact tables plus dimension tables for analytics.", "code": "CREATE TABLE dim_date (date_key INT PRIMARY KEY, d DATE, month_no TINYINT, year_no SMALLINT);\nCREATE TABLE dim_product (product_key INT PRIMARY KEY, name VARCHAR(50), category VARCHAR(30));\nCREATE TABLE fact_sales (date_key INT, product_key INT, qty INT, amount DECIMAL(12,2), KEY (date_key), KEY (product_key));" }
  ] },
  { "name": "SQL Fundamentals", "children": [
    { "name": "Statement categories", "desc": "DDL defines, DML changes, DQL reads, DCL grants, TCL controls transactions.", "code": "CREATE TABLE cat_demo (id INT);              -- DDL\nINSERT INTO cat_demo VALUES (1);             -- DML\nSELECT * FROM cat_demo;                      -- DQL\nGRANT SELECT ON cat_demo TO CURRENT_USER;    -- DCL\nSTART TRANSACTION; COMMIT;                   -- TCL", "output": "MySQL 8.0\n+------+\n| id   |\n+------+\n|    1 |\n+------+" },
    { "name": "SQL modes", "desc": "Control strictness. Keep STRICT_TRANS_TABLES and ONLY_FULL_GROUP_BY on.", "code": "SELECT @@sql_mode;" },
    { "name": "NULL three-valued logic", "desc": "Comparisons with NULL give UNKNOWN. NOT IN with a NULL in the list returns no rows.", "code": "SELECT NULL = NULL, NULL <=> NULL;  -- NULL, 1\nSELECT * FROM a WHERE NOT EXISTS (SELECT 1 FROM b WHERE b.a_id = a.id);" },
    { "name": "Type conversion", "desc": "Comparing a string column to a number converts every row and can defeat indexes.", "code": "SELECT CAST('2026-01-31' AS DATE), CONVERT('42', UNSIGNED);" }
  ] },
  { "name": "JSON and Document Features", "children": [
    { "name": "JSON column indexing", "desc": "Index a generated column or functional expression.", "code": "ALTER TABLE t ADD city VARCHAR(80) AS (doc->>'$.city') STORED, ADD INDEX (city);" },
    { "name": "JSON_TABLE in practice", "desc": "Turn an array into rows.", "code": "SELECT j.* FROM orders o, JSON_TABLE(o.doc, '$.items[*]'\n  COLUMNS (sku VARCHAR(20) PATH '$.sku', qty INT PATH '$.qty')) AS j;" },
    { "name": "JSON_SCHEMA_VALID", "desc": "Enforce document structure with a CHECK constraint.", "code": "ALTER TABLE t ADD CHECK (JSON_SCHEMA_VALID('{\"type\":\"object\",\"required\":[\"name\"]}', doc));" },
    { "name": "MEMBER OF / JSON_OVERLAPS", "desc": "Test array membership or overlap.", "code": "SELECT JSON_OVERLAPS('[1,2]', '[2,3]');" },
    { "name": "JSON Relational Duality Views", "desc": "One set of relational tables exposed as JSON documents. DML in Community from 9.7.", "code": "CREATE JSON RELATIONAL DUALITY VIEW customer_dv AS\nSELECT JSON_DUALITY_OBJECT(WITH (INSERT, UPDATE, DELETE)\n  '_id': customer_id, 'name': name) FROM customers;" },
    { "name": "X DevAPI and Document Store", "desc": "Use MySQL as a document database over the X Protocol.", "code": "# MySQL Shell (JavaScript mode, X protocol port 33060)\nvar coll = db.createCollection('users')\ncoll.add({name:'Asha', city:'Pune'}).execute()\ncoll.find(\"city = :c\").bind('c','Pune').execute()" }
  ] },
  { "name": "InnoDB Internals", "children": [
    { "name": "Buffer pool", "desc": "Caches data and index pages; watch the hit ratio.", "code": "SHOW STATUS LIKE 'Innodb_buffer_pool_read%';   -- reads / read_requests = miss ratio", "output": "MySQL 8.0\n+---------------------------------------+--------+\n| Variable_name                         | Value  |\n+---------------------------------------+--------+\n| Innodb_buffer_pool_read_ahead_rnd     | 0      |\n| Innodb_buffer_pool_read_ahead         | 0      |\n| Innodb_buffer_pool_read_ahead_evicted | 0      |\n| Innodb_buffer_pool_read_requests      | 655730 |\n| Innodb_buffer_pool_reads              | 995    |\n+---------------------------------------+--------+" },
    { "name": "Redo log", "desc": "Write-ahead log for crash recovery. Size it with innodb_redo_log_capacity (8.0.30+).", "code": "SHOW VARIABLES LIKE 'innodb_redo_log_capacity';\nSHOW STATUS LIKE 'Innodb_redo_log%';", "output": "MySQL 8.0\n+--------------------------+-----------+\n| Variable_name            | Value     |\n+--------------------------+-----------+\n| innodb_redo_log_capacity | 104857600 |\n+--------------------------+-----------+\n+-------------------------------------+------------+\n| Variable_name                       | Value      |\n+-------------------------------------+------------+\n| Innodb_redo_log_read_only           | OFF        |\n| Innodb_redo_log_uuid                | 3214239735 |\n| Innodb_redo_log_checkpoint_lsn      | 29988521   |\n| Innodb_redo_log_current_lsn         | 32512738   |\n| Innodb_redo_log_flushed_to_disk_lsn | 32512738   |\n| Innodb_redo_log_logical_size        | 2524672    |" },
    { "name": "Undo log", "desc": "Old row versions for rollback and MVCC.", "code": "SELECT tablespace_name, file_name FROM information_schema.files WHERE file_type = 'UNDO LOG';", "output": "MySQL 8.0\n+-----------------+------------+\n| TABLESPACE_NAME | FILE_NAME  |\n+-----------------+------------+\n| innodb_undo_001 | ./undo_001 |\n| innodb_undo_002 | ./undo_002 |\n+-----------------+------------+" },
    { "name": "Doublewrite buffer", "desc": "Protects against partially written pages.", "code": "SHOW VARIABLES LIKE 'innodb_doublewrite%';", "output": "MySQL 8.0\n+-------------------------------+-------+\n| Variable_name                 | Value |\n+-------------------------------+-------+\n| innodb_doublewrite            | ON    |\n| innodb_doublewrite_batch_size | 0     |\n| innodb_doublewrite_dir        |       |\n| innodb_doublewrite_files      | 2     |\n| innodb_doublewrite_pages      | 4     |\n+-------------------------------+-------+" },
    { "name": "Change buffer", "desc": "Delays secondary index writes; off by default since 8.4.", "code": "SHOW VARIABLES LIKE 'innodb_change_buffer%';", "output": "MySQL 8.0\n+-------------------------------+-------+\n| Variable_name                 | Value |\n+-------------------------------+-------+\n| innodb_change_buffer_max_size | 25    |\n| innodb_change_buffering       | all   |\n+-------------------------------+-------+" },
    { "name": "Adaptive hash index", "desc": "In-memory hash over hot pages; off by default since 8.4.", "code": "SHOW VARIABLES LIKE 'innodb_adaptive_hash_index';", "output": "MySQL 8.0\n+----------------------------+-------+\n| Variable_name              | Value |\n+----------------------------+-------+\n| innodb_adaptive_hash_index | ON    |\n+----------------------------+-------+" },
    { "name": "Durability settings", "desc": "innodb_flush_log_at_trx_commit=1 and sync_binlog=1 give full durability.", "code": "SELECT @@innodb_flush_log_at_trx_commit, @@sync_binlog;   -- 1,1 = safest", "output": "MySQL 8.0\n+----------------------------------+---------------+\n| @@innodb_flush_log_at_trx_commit | @@sync_binlog |\n+----------------------------------+---------------+\n|                                1 |             1 |\n+----------------------------------+---------------+" },
    { "name": "Purge and history list length", "desc": "Long transactions stop old versions being cleaned up.", "code": "SELECT name, count FROM information_schema.innodb_metrics WHERE name = 'trx_rseg_history_len';", "output": "MySQL 8.0\n+----------------------+-------+\n| name                 | count |\n+----------------------+-------+\n| trx_rseg_history_len |    20 |\n+----------------------+-------+" }
  ] },
  { "name": "Online Schema Changes", "children": [
    { "name": "Instant DDL", "desc": "Metadata-only change such as adding or dropping many kinds of column.", "code": "ALTER TABLE t ADD COLUMN note VARCHAR(100), ALGORITHM=INSTANT;" },
    { "name": "In-place DDL", "desc": "Rebuilds inside the engine while allowing writes.", "code": "ALTER TABLE t ADD INDEX (created_at), ALGORITHM=INPLACE, LOCK=NONE;" },
    { "name": "Copy DDL", "desc": "Builds a new copy and blocks writes; avoid on big tables.", "code": "ALTER TABLE emp MODIFY name VARCHAR(100), ALGORITHM=COPY, LOCK=SHARED;" },
    { "name": "External tools", "desc": "pt-online-schema-change and gh-ost migrate with throttling.", "code": "gh-ost --alter=\"ADD COLUMN note VARCHAR(100)\" --database=shop --table=orders --execute\npt-online-schema-change --alter \"ADD COLUMN note VARCHAR(100)\" D=shop,t=orders --execute" },
    { "name": "Atomic DDL", "desc": "A DDL statement fully succeeds or fully rolls back.", "code": "CREATE TABLE a1 (i INT);\nDROP TABLE a1, missing_table;   -- fails as a whole in 8.0+: a1 is kept\nSHOW TABLES LIKE 'a1';" }
  ] },
  { "name": "What's New: 9.x to 26.x", "children": [
    { "name": "9.0 highlights", "desc": "VECTOR type, JavaScript stored programs (Enterprise), EXPLAIN ANALYZE JSON output, mysql_native_password removed.", "code": "CREATE TABLE emb (id INT PRIMARY KEY, v VECTOR(3));   -- 9.0+ (not run here)\nINSERT INTO emb VALUES (1, STRING_TO_VECTOR('[1,2,3]'));\nSELECT VECTOR_DIM(v), VECTOR_TO_STRING(v) FROM emb;" },
    { "name": "9.2", "desc": "FLUSH PRIVILEGES deprecated.", "code": "-- FLUSH PRIVILEGES deprecated: use account statements, which apply immediately\nCREATE USER 'u92'@'%' IDENTIFIED BY 'Str0ng#Passw0rd!';\nGRANT SELECT ON app.* TO 'u92'@'%';" },
    { "name": "9.3", "desc": "mysqldump gained --users.", "code": "SHOW VARIABLES LIKE 'version%';   -- check the release before relying on newer syntax", "output": "MySQL 8.0\n+-------------------------+-------------------------+\n| Variable_name           | Value                   |\n+-------------------------+-------------------------+\n| version                 | 8.0.46-0ubuntu0.24.04.6 |\n| version_comment         | (Ubuntu)                |\n| version_compile_machine | x86_64                  |\n| version_compile_os      | Linux                   |\n| version_compile_zlib    | 1.3                     |\n+-------------------------+-------------------------+" },
    { "name": "9.4", "desc": "JSON duality views introduced.", "code": "-- JSON duality views (not run here)\nCREATE JSON RELATIONAL DUALITY VIEW dept_dv AS SELECT JSON_DUALITY_OBJECT('_id': dept_id, 'name': dname) FROM dept;" },
    { "name": "9.7 LTS", "desc": "Hypergraph optimizer in Community, duality view DML, Group Replication observability, dynamic data masking (Enterprise).", "code": "SELECT VERSION();   -- 9.7 is a long-term support line", "output": "MySQL 8.0\n+-------------------------+\n| VERSION()               |\n+-------------------------+\n| 8.0.46-0ubuntu0.24.04.6 |\n+-------------------------+" },
    { "name": "26.7", "desc": "Calendar versioning, Change Stream Applier, post-quantum TLS options, thread pool in Community.", "code": "SELECT VERSION();   -- calendar versioning: year.month (26.7 = July 2026)", "output": "MySQL 8.0\n+-------------------------+\n| VERSION()               |\n+-------------------------+\n| 8.0.46-0ubuntu0.24.04.6 |\n+-------------------------+" },
    { "name": "26.10", "desc": "Health Monitor, REST service as a server component, partition pruning shown in EXPLAIN TREE, WebAuthn plugin in Community.", "code": "SELECT VERSION();   -- Innovation release, October 2026", "output": "MySQL 8.0\n+-------------------------+\n| VERSION()               |\n+-------------------------+\n| 8.0.46-0ubuntu0.24.04.6 |\n+-------------------------+" },
    { "name": "Upgrade checklist", "children": [
      { "name": "Run the upgrade checker", "code": "mysqlsh root@localhost -- util check-for-server-upgrade" },
      { "name": "Find old auth accounts", "code": "SELECT user, host FROM mysql.user WHERE plugin = 'mysql_native_password';" },
      { "name": "Back up and rehearse", "desc": "Test on a copy first; in-place downgrades are limited." }
    ] }
  ] },
  { "name": "Practice Projects", "children": [
    { "name": "E-commerce schema", "desc": "Customers, products, orders, payments; add indexes and report queries.", "code": "CREATE TABLE products (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(80), price DECIMAL(10,2), stock INT CHECK (stock >= 0));\nCREATE TABLE sales (id BIGINT AUTO_INCREMENT PRIMARY KEY, product_id INT, qty INT, sold_at DATETIME DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY (product_id) REFERENCES products(id), INDEX (sold_at));\nINSERT INTO products (name, price, stock) VALUES ('Pen', 10, 100);\nINSERT INTO sales (product_id, qty) VALUES (1, 3);\nSELECT p.name, SUM(s.qty * p.price) AS revenue FROM sales s JOIN products p ON p.id = s.product_id GROUP BY p.name;", "output": "MySQL 8.0\n+------+---------+\n| name | revenue |\n+------+---------+\n| Pen  |   30.00 |\n+------+---------+" },
    { "name": "Banking transfer", "desc": "Transactions, locking, deadlock retry.", "code": "CREATE TABLE bank (id INT PRIMARY KEY, bal DECIMAL(12,2) CHECK (bal >= 0));\nINSERT INTO bank VALUES (1,1000),(2,0);\nSTART TRANSACTION;\nSELECT bal FROM bank WHERE id IN (1,2) ORDER BY id FOR UPDATE;   -- consistent lock order\nUPDATE bank SET bal = bal - 300 WHERE id = 1;\nUPDATE bank SET bal = bal + 300 WHERE id = 2;\nCOMMIT;\nSELECT * FROM bank;", "output": "MySQL 8.0\n+---------+\n| bal     |\n+---------+\n| 1000.00 |\n|    0.00 |\n+---------+\n+----+--------+\n| id | bal    |\n+----+--------+\n|  1 | 700.00 |\n|  2 | 300.00 |\n+----+--------+" },
    { "name": "Analytics dashboard", "desc": "Window functions, rollups, summary tables refreshed by events.", "code": "SELECT DATE_FORMAT(order_date,'%Y-%m') AS mon, COUNT(*) AS orders, SUM(amount) AS revenue, COUNT(DISTINCT cust) AS customers FROM orders GROUP BY mon ORDER BY mon;", "output": "MySQL 8.0\n+---------+--------+---------+-----------+\n| mon     | orders | revenue | customers |\n+---------+--------+---------+-----------+\n| 2024-01 |      2 |     400 |         2 |\n| 2024-02 |      2 |     650 |         2 |\n| 2024-03 |      2 |     550 |         2 |\n| 2024-05 |      1 |     150 |         1 |\n+---------+--------+---------+-----------+" },
    { "name": "Replication lab", "desc": "One source and one replica in Docker, then practice failover.", "code": "docker run -d --name src -e MYSQL_ROOT_PASSWORD=pw mysql:8.4 --server-id=1 --gtid-mode=ON --enforce-gtid-consistency=ON\ndocker run -d --name rep -e MYSQL_ROOT_PASSWORD=pw --link src mysql:8.4 --server-id=2 --gtid-mode=ON --enforce-gtid-consistency=ON" }
  ] },
  { "name": "SQL Function Reference (with output)", "desc": "Built-in functions by category. Outputs were captured on MySQL 8.0.46; time, random and ID values differ on each run.", "children": [
    { "name": "Practice tables (run this first)", "desc": "Creates the emp, dept, orders and logins tables. It drops and recreates a database called prep.", "code": "DROP DATABASE IF EXISTS prep; CREATE DATABASE prep; USE prep;\nCREATE TABLE dept (dept_id INT PRIMARY KEY, dname VARCHAR(20));\nCREATE TABLE emp (id INT PRIMARY KEY, name VARCHAR(20), dept_id INT, manager_id INT, salary INT, hired DATE);\nCREATE TABLE orders (order_id INT PRIMARY KEY, cust VARCHAR(10), order_date DATE, amount INT);\nCREATE TABLE logins (user_id INT, login_date DATE);\nINSERT INTO dept VALUES (1,'IT'),(2,'HR'),(3,'Sales'),(4,'Legal');\nINSERT INTO emp VALUES (1,'Asha',1,NULL,120000,'2020-01-10'),(2,'Bilal',1,1,90000,'2021-03-15'),\n (3,'Chen',1,1,90000,'2022-07-01'),(4,'Dina',2,1,70000,'2019-11-20'),(5,'Eli',2,4,65000,'2023-02-05'),\n (6,'Farah',3,1,80000,'2021-09-30'),(7,'Gopal',3,6,95000,'2024-01-08'),(8,'Hana',NULL,6,50000,'2024-05-19');\nINSERT INTO orders VALUES (1,'A','2024-01-05',100),(2,'B','2024-01-20',300),(3,'A','2024-02-11',250),\n (4,'C','2024-02-15',400),(5,'A','2024-03-02',50),(6,'B','2024-03-28',500),(7,'C','2024-05-09',150);\nINSERT INTO logins VALUES (1,'2024-01-01'),(1,'2024-01-02'),(1,'2024-01-03'),(1,'2024-01-05'),\n (2,'2024-01-02'),(2,'2024-01-04'),(2,'2024-01-05'),(1,'2024-01-02');" },
    { "name": "String functions", "children": [
      { "name": "CONCAT", "desc": "Join strings; NULL if any argument is NULL", "code": "SELECT CONCAT('My','SQL') AS result;", "output": "+--------+\n| result |\n+--------+\n| MySQL  |\n+--------+" },
      { "name": "CONCAT_WS", "desc": "Join with separator, skips NULLs", "code": "SELECT CONCAT_WS('-','a',NULL,'b') AS result;", "output": "+--------+\n| result |\n+--------+\n| a-b    |\n+--------+" },
      { "name": "LENGTH", "desc": "Length in bytes", "code": "SELECT LENGTH('héllo') AS result;", "output": "+--------+\n| result |\n+--------+\n|      6 |\n+--------+" },
      { "name": "CHAR_LENGTH", "desc": "Length in characters", "code": "SELECT CHAR_LENGTH('héllo') AS result;", "output": "+--------+\n| result |\n+--------+\n|      5 |\n+--------+" },
      { "name": "CHARACTER_LENGTH", "desc": "Alias of CHAR_LENGTH", "code": "SELECT CHARACTER_LENGTH('abc') AS result;", "output": "+--------+\n| result |\n+--------+\n|      3 |\n+--------+" },
      { "name": "OCTET_LENGTH", "desc": "Alias of LENGTH", "code": "SELECT OCTET_LENGTH('abc') AS result;", "output": "+--------+\n| result |\n+--------+\n|      3 |\n+--------+" },
      { "name": "BIT_LENGTH", "desc": "Length in bits", "code": "SELECT BIT_LENGTH('abc') AS result;", "output": "+--------+\n| result |\n+--------+\n|     24 |\n+--------+" },
      { "name": "UPPER", "desc": "Upper case", "code": "SELECT UPPER('abc') AS result;", "output": "+--------+\n| result |\n+--------+\n| ABC    |\n+--------+" },
      { "name": "UCASE", "desc": "Alias of UPPER", "code": "SELECT UCASE('abc') AS result;", "output": "+--------+\n| result |\n+--------+\n| ABC    |\n+--------+" },
      { "name": "LOWER", "desc": "Lower case", "code": "SELECT LOWER('ABC') AS result;", "output": "+--------+\n| result |\n+--------+\n| abc    |\n+--------+" },
      { "name": "LCASE", "desc": "Alias of LOWER", "code": "SELECT LCASE('ABC') AS result;", "output": "+--------+\n| result |\n+--------+\n| abc    |\n+--------+" },
      { "name": "SUBSTRING", "desc": "Substring, 1-based", "code": "SELECT SUBSTRING('database',5,4) AS result;", "output": "+--------+\n| result |\n+--------+\n| base   |\n+--------+" },
      { "name": "SUBSTR", "desc": "Negative start counts from the end", "code": "SELECT SUBSTR('database',-4) AS result;", "output": "+--------+\n| result |\n+--------+\n| base   |\n+--------+" },
      { "name": "MID", "desc": "Alias of SUBSTRING", "code": "SELECT MID('database',1,4) AS result;", "output": "+--------+\n| result |\n+--------+\n| data   |\n+--------+" },
      { "name": "LEFT", "desc": "Leftmost characters", "code": "SELECT LEFT('database',4) AS result;", "output": "+--------+\n| result |\n+--------+\n| data   |\n+--------+" },
      { "name": "RIGHT", "desc": "Rightmost characters", "code": "SELECT RIGHT('database',4) AS result;", "output": "+--------+\n| result |\n+--------+\n| base   |\n+--------+" },
      { "name": "SUBSTRING_INDEX", "desc": "Part around the Nth delimiter", "code": "SELECT SUBSTRING_INDEX('a.b.c','.',-1) AS result;", "output": "+--------+\n| result |\n+--------+\n| c      |\n+--------+" },
      { "name": "INSTR", "desc": "Position of substring", "code": "SELECT INSTR('database','base') AS result;", "output": "+--------+\n| result |\n+--------+\n|      5 |\n+--------+" },
      { "name": "LOCATE", "desc": "Position from an offset", "code": "SELECT LOCATE('a','database',3) AS result;", "output": "+--------+\n| result |\n+--------+\n|      4 |\n+--------+" },
      { "name": "POSITION", "desc": "Position of substring", "code": "SELECT POSITION('a' IN 'database') AS result;", "output": "+--------+\n| result |\n+--------+\n|      2 |\n+--------+" },
      { "name": "TRIM", "desc": "Trim characters", "code": "SELECT TRIM(BOTH 'x' FROM 'xxhixx') AS result;", "output": "+--------+\n| result |\n+--------+\n| hi     |\n+--------+" },
      { "name": "LTRIM", "desc": "Trim left spaces", "code": "SELECT LTRIM('  hi') AS result;", "output": "+--------+\n| result |\n+--------+\n| hi     |\n+--------+" },
      { "name": "RTRIM", "desc": "Trim right spaces", "code": "SELECT RTRIM('hi  ') AS result;", "output": "+--------+\n| result |\n+--------+\n| hi     |\n+--------+" },
      { "name": "LPAD", "desc": "Pad left", "code": "SELECT LPAD('7',3,'0') AS result;", "output": "+--------+\n| result |\n+--------+\n| 007    |\n+--------+" },
      { "name": "RPAD", "desc": "Pad right", "code": "SELECT RPAD('ab',5,'.') AS result;", "output": "+--------+\n| result |\n+--------+\n| ab...  |\n+--------+" },
      { "name": "REPLACE", "desc": "Replace all occurrences", "code": "SELECT REPLACE('a,b,c',',',';') AS result;", "output": "+--------+\n| result |\n+--------+\n| a;b;c  |\n+--------+" },
      { "name": "INSERT", "desc": "Overwrite part of a string", "code": "SELECT INSERT('Quadratic',3,4,'What') AS result;", "output": "+-----------+\n| result    |\n+-----------+\n| QuWhattic |\n+-----------+" },
      { "name": "REPEAT", "desc": "Repeat", "code": "SELECT REPEAT('ab',3) AS result;", "output": "+--------+\n| result |\n+--------+\n| ababab |\n+--------+" },
      { "name": "SPACE", "desc": "N spaces", "code": "SELECT CONCAT('a',SPACE(3),'b') AS result;", "output": "+--------+\n| result |\n+--------+\n| a   b  |\n+--------+" },
      { "name": "REVERSE", "desc": "Reverse", "code": "SELECT REVERSE('abc') AS result;", "output": "+--------+\n| result |\n+--------+\n| cba    |\n+--------+" },
      { "name": "STRCMP", "desc": "Returns -1, 0 or 1", "code": "SELECT STRCMP('a','b') AS result;", "output": "+--------+\n| result |\n+--------+\n|     -1 |\n+--------+" },
      { "name": "FIELD", "desc": "Index of value; handy in ORDER BY", "code": "SELECT FIELD('b','a','b','c') AS result;", "output": "+--------+\n| result |\n+--------+\n|      2 |\n+--------+" },
      { "name": "ELT", "desc": "Nth argument", "code": "SELECT ELT(2,'a','b','c') AS result;", "output": "+--------+\n| result |\n+--------+\n| b      |\n+--------+" },
      { "name": "FIND_IN_SET", "desc": "Index in a comma list", "code": "SELECT FIND_IN_SET('b','a,b,c') AS result;", "output": "+--------+\n| result |\n+--------+\n|      2 |\n+--------+" },
      { "name": "MAKE_SET", "desc": "Set from bit mask", "code": "SELECT MAKE_SET(5,'a','b','c') AS result;", "output": "+--------+\n| result |\n+--------+\n| a,c    |\n+--------+" },
      { "name": "EXPORT_SET", "desc": "Bits as text", "code": "SELECT EXPORT_SET(5,'Y','N','',4) AS result;", "output": "+--------+\n| result |\n+--------+\n| YNYN   |\n+--------+" },
      { "name": "FORMAT", "desc": "Thousands separators", "code": "SELECT FORMAT(1234567.891,2) AS result;", "output": "+--------------+\n| result       |\n+--------------+\n| 1,234,567.89 |\n+--------------+" },
      { "name": "HEX", "desc": "Hex encode", "code": "SELECT HEX('A') AS result;", "output": "+--------+\n| result |\n+--------+\n| 41     |\n+--------+" },
      { "name": "UNHEX", "desc": "Hex decode", "code": "SELECT CAST(UNHEX('41') AS CHAR) AS result;", "output": "+--------+\n| result |\n+--------+\n| A      |\n+--------+" },
      { "name": "BIN", "desc": "Binary text", "code": "SELECT BIN(10) AS result;", "output": "+--------+\n| result |\n+--------+\n| 1010   |\n+--------+" },
      { "name": "OCT", "desc": "Octal text", "code": "SELECT OCT(10) AS result;", "output": "+--------+\n| result |\n+--------+\n| 12     |\n+--------+" },
      { "name": "ASCII", "desc": "Code of first byte", "code": "SELECT ASCII('A') AS result;", "output": "+--------+\n| result |\n+--------+\n|     65 |\n+--------+" },
      { "name": "ORD", "desc": "Code of first multibyte character", "code": "SELECT ORD('é') AS result;", "output": "+--------+\n| result |\n+--------+\n|  50089 |\n+--------+" },
      { "name": "CHAR", "desc": "Characters from codes", "code": "SELECT CHAR(77,121 USING utf8mb4) AS result;", "output": "+--------+\n| result |\n+--------+\n| My     |\n+--------+" },
      { "name": "QUOTE", "desc": "Escape as SQL literal", "code": "SELECT QUOTE(\"O'Brien\") AS result;", "output": "+------------+\n| result     |\n+------------+\n| 'O\\'Brien' |\n+------------+" },
      { "name": "SOUNDEX", "desc": "Phonetic code", "code": "SELECT SOUNDEX('Robert') AS result;", "output": "+--------+\n| result |\n+--------+\n| R163   |\n+--------+" },
      { "name": "SOUNDS LIKE", "desc": "Compare SOUNDEX codes", "code": "SELECT 'Robert' SOUNDS LIKE 'Rupert' AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "TO_BASE64", "desc": "Encode", "code": "SELECT TO_BASE64('hi') AS result;", "output": "+--------+\n| result |\n+--------+\n| aGk=   |\n+--------+" },
      { "name": "FROM_BASE64", "desc": "Decode", "code": "SELECT CAST(FROM_BASE64('aGk=') AS CHAR) AS result;", "output": "+--------+\n| result |\n+--------+\n| hi     |\n+--------+" },
      { "name": "WEIGHT_STRING", "desc": "Collation sort key", "code": "SELECT HEX(WEIGHT_STRING('a')) AS result;", "output": "+--------+\n| result |\n+--------+\n| 1C47   |\n+--------+" },
      { "name": "LOAD_FILE", "desc": "Read a server file; needs the FILE privilege", "code": "SELECT LOAD_FILE('/no/such/file') AS result;", "output": "+--------+\n| result |\n+--------+\n| NULL   |\n+--------+" },
      { "name": "LIKE", "desc": "Pattern with % and _", "code": "SELECT 'database' LIKE 'data%' AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "NOT LIKE", "desc": "Negated pattern", "code": "SELECT 'abc' NOT LIKE '_b_' AS result;", "output": "+--------+\n| result |\n+--------+\n|      0 |\n+--------+" }
    ] },
    { "name": "Regular expressions", "children": [
      { "name": "REGEXP", "desc": "Regex match operator", "code": "SELECT 'abc123' REGEXP '[0-9]+' AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "NOT REGEXP", "desc": "Negated match", "code": "SELECT 'abc' NOT REGEXP '[0-9]' AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "REGEXP_LIKE", "desc": "Match with flags (c = case sensitive)", "code": "SELECT REGEXP_LIKE('Abc','^a','c') AS result;", "output": "+--------+\n| result |\n+--------+\n|      0 |\n+--------+" },
      { "name": "REGEXP_INSTR", "desc": "Position of match", "code": "SELECT REGEXP_INSTR('abc123','[0-9]') AS result;", "output": "+--------+\n| result |\n+--------+\n|      4 |\n+--------+" },
      { "name": "REGEXP_SUBSTR", "desc": "Extract match", "code": "SELECT REGEXP_SUBSTR('order-1234','[0-9]+') AS result;", "output": "+--------+\n| result |\n+--------+\n| 1234   |\n+--------+" },
      { "name": "REGEXP_REPLACE", "desc": "Replace matches", "code": "SELECT REGEXP_REPLACE('a1b2','[0-9]','') AS result;", "output": "+--------+\n| result |\n+--------+\n| ab     |\n+--------+" }
    ] },
    { "name": "Numeric functions and operators", "children": [
      { "name": "ABS", "desc": "Absolute value", "code": "SELECT ABS(-7) AS result;", "output": "+--------+\n| result |\n+--------+\n|      7 |\n+--------+" },
      { "name": "SIGN", "desc": "-1, 0 or 1", "code": "SELECT SIGN(-7) AS result;", "output": "+--------+\n| result |\n+--------+\n|     -1 |\n+--------+" },
      { "name": "ROUND", "desc": "Round half away from zero for exact values", "code": "SELECT ROUND(2.345,2) AS result;", "output": "+--------+\n| result |\n+--------+\n|   2.35 |\n+--------+" },
      { "name": "TRUNCATE", "desc": "Cut decimals", "code": "SELECT TRUNCATE(2.999,1) AS result;", "output": "+--------+\n| result |\n+--------+\n|    2.9 |\n+--------+" },
      { "name": "CEIL", "desc": "Round up", "code": "SELECT CEIL(2.1) AS result;", "output": "+--------+\n| result |\n+--------+\n|      3 |\n+--------+" },
      { "name": "CEILING", "desc": "Round up", "code": "SELECT CEILING(-2.1) AS result;", "output": "+--------+\n| result |\n+--------+\n|     -2 |\n+--------+" },
      { "name": "FLOOR", "desc": "Round down", "code": "SELECT FLOOR(-2.1) AS result;", "output": "+--------+\n| result |\n+--------+\n|     -3 |\n+--------+" },
      { "name": "MOD", "desc": "Remainder", "code": "SELECT MOD(17,5) AS result;", "output": "+--------+\n| result |\n+--------+\n|      2 |\n+--------+" },
      { "name": "%", "desc": "Remainder operator", "code": "SELECT 17 % 5 AS result;", "output": "+--------+\n| result |\n+--------+\n|      2 |\n+--------+" },
      { "name": "DIV", "desc": "Integer division", "code": "SELECT 17 DIV 5 AS result;", "output": "+--------+\n| result |\n+--------+\n|      3 |\n+--------+" },
      { "name": "/", "desc": "Division gives a decimal", "code": "SELECT 7 / 2 AS result;", "output": "+--------+\n| result |\n+--------+\n| 3.5000 |\n+--------+" },
      { "name": "* and + -", "desc": "Arithmetic precedence", "code": "SELECT 2 + 3 * 4 - 1 AS result;", "output": "+--------+\n| result |\n+--------+\n|     13 |\n+--------+" },
      { "name": "POW", "desc": "Power", "code": "SELECT POW(2,10) AS result;", "output": "+--------+\n| result |\n+--------+\n|   1024 |\n+--------+" },
      { "name": "POWER", "desc": "Power", "code": "SELECT POWER(9,0.5) AS result;", "output": "+--------+\n| result |\n+--------+\n|      3 |\n+--------+" },
      { "name": "SQRT", "desc": "Square root", "code": "SELECT SQRT(16) AS result;", "output": "+--------+\n| result |\n+--------+\n|      4 |\n+--------+" },
      { "name": "EXP", "desc": "e^x", "code": "SELECT EXP(1) AS result;", "output": "+-------------------+\n| result            |\n+-------------------+\n| 2.718281828459045 |\n+-------------------+" },
      { "name": "LN", "desc": "Natural log", "code": "SELECT LN(10) AS result;", "output": "+-------------------+\n| result            |\n+-------------------+\n| 2.302585092994046 |\n+-------------------+" },
      { "name": "LOG", "desc": "Log with base", "code": "SELECT LOG(2,8) AS result;", "output": "+--------+\n| result |\n+--------+\n|      3 |\n+--------+" },
      { "name": "LOG10", "desc": "Base 10", "code": "SELECT LOG10(1000) AS result;", "output": "+--------+\n| result |\n+--------+\n|      3 |\n+--------+" },
      { "name": "LOG2", "desc": "Base 2", "code": "SELECT LOG2(8) AS result;", "output": "+--------+\n| result |\n+--------+\n|      3 |\n+--------+" },
      { "name": "PI", "desc": "Pi", "code": "SELECT PI() AS result;", "output": "+----------+\n| result   |\n+----------+\n| 3.141593 |\n+----------+" },
      { "name": "DEGREES", "desc": "Radians to degrees", "code": "SELECT DEGREES(PI()) AS result;", "output": "+--------+\n| result |\n+--------+\n|    180 |\n+--------+" },
      { "name": "RADIANS", "desc": "Degrees to radians", "code": "SELECT RADIANS(180) AS result;", "output": "+-------------------+\n| result            |\n+-------------------+\n| 3.141592653589793 |\n+-------------------+" },
      { "name": "SIN", "desc": "Sine", "code": "SELECT SIN(1) AS result;", "output": "+--------------------+\n| result             |\n+--------------------+\n| 0.8414709848078965 |\n+--------------------+" },
      { "name": "COS", "desc": "Cosine", "code": "SELECT COS(1) AS result;", "output": "+--------------------+\n| result             |\n+--------------------+\n| 0.5403023058681398 |\n+--------------------+" },
      { "name": "TAN", "desc": "Tangent", "code": "SELECT TAN(1) AS result;", "output": "+--------------------+\n| result             |\n+--------------------+\n| 1.5574077246549023 |\n+--------------------+" },
      { "name": "COT", "desc": "Cotangent", "code": "SELECT COT(1) AS result;", "output": "+--------------------+\n| result             |\n+--------------------+\n| 0.6420926159343306 |\n+--------------------+" },
      { "name": "ASIN", "desc": "Inverse sine", "code": "SELECT ASIN(0.5) AS result;", "output": "+--------------------+\n| result             |\n+--------------------+\n| 0.5235987755982989 |\n+--------------------+" },
      { "name": "ACOS", "desc": "Inverse cosine", "code": "SELECT ACOS(0.5) AS result;", "output": "+--------------------+\n| result             |\n+--------------------+\n| 1.0471975511965979 |\n+--------------------+" },
      { "name": "ATAN", "desc": "Inverse tangent", "code": "SELECT ATAN(1) AS result;", "output": "+--------------------+\n| result             |\n+--------------------+\n| 0.7853981633974483 |\n+--------------------+" },
      { "name": "ATAN2", "desc": "Angle from coordinates", "code": "SELECT ATAN2(1,1) AS result;", "output": "+--------------------+\n| result             |\n+--------------------+\n| 0.7853981633974483 |\n+--------------------+" },
      { "name": "RAND", "desc": "Random 0..1, seed optional", "code": "SELECT RAND(42) AS result;", "output": "+--------------------+\n| result             |\n+--------------------+\n| 0.6629110161800972 |\n+--------------------+" },
      { "name": "CONV", "desc": "Base conversion", "code": "SELECT CONV('FF',16,10) AS result;", "output": "+--------+\n| result |\n+--------+\n| 255    |\n+--------+" },
      { "name": "CRC32", "desc": "Checksum", "code": "SELECT CRC32('abc') AS result;", "output": "+-----------+\n| result    |\n+-----------+\n| 891568578 |\n+-----------+" }
    ] },
    { "name": "Date and time functions", "children": [
      { "name": "NOW", "desc": "Statement start time", "code": "SELECT NOW() AS result;", "output": "+---------------------+\n| result              |\n+---------------------+\n| 2026-12-28 12:07:21 |\n+---------------------+" },
      { "name": "SYSDATE", "desc": "Time of evaluation, unlike NOW", "code": "SELECT SYSDATE() AS result;", "output": "+---------------------+\n| result              |\n+---------------------+\n| 2026-12-28 12:07:21 |\n+---------------------+" },
      { "name": "CURRENT_TIMESTAMP", "desc": "Same as NOW", "code": "SELECT CURRENT_TIMESTAMP AS result;", "output": "+---------------------+\n| result              |\n+---------------------+\n| 2026-12-28 12:07:21 |\n+---------------------+" },
      { "name": "LOCALTIME", "desc": "Same as NOW", "code": "SELECT LOCALTIME AS result;", "output": "+---------------------+\n| result              |\n+---------------------+\n| 2026-12-28 12:07:21 |\n+---------------------+" },
      { "name": "LOCALTIMESTAMP", "desc": "Same as NOW", "code": "SELECT LOCALTIMESTAMP AS result;", "output": "+---------------------+\n| result              |\n+---------------------+\n| 2026-12-28 12:07:21 |\n+---------------------+" },
      { "name": "CURDATE", "desc": "Today", "code": "SELECT CURDATE() AS result;", "output": "+------------+\n| result     |\n+------------+\n| 2026-12-28 |\n+------------+" },
      { "name": "CURRENT_DATE", "desc": "Today", "code": "SELECT CURRENT_DATE AS result;", "output": "+------------+\n| result     |\n+------------+\n| 2026-12-28 |\n+------------+" },
      { "name": "CURTIME", "desc": "Current time", "code": "SELECT CURTIME() AS result;", "output": "+----------+\n| result   |\n+----------+\n| 12:07:21 |\n+----------+" },
      { "name": "CURRENT_TIME", "desc": "Current time", "code": "SELECT CURRENT_TIME AS result;", "output": "+----------+\n| result   |\n+----------+\n| 12:07:21 |\n+----------+" },
      { "name": "UTC_DATE", "desc": "UTC date", "code": "SELECT UTC_DATE() AS result;", "output": "+------------+\n| result     |\n+------------+\n| 2026-12-28 |\n+------------+" },
      { "name": "UTC_TIME", "desc": "UTC time", "code": "SELECT UTC_TIME() AS result;", "output": "+----------+\n| result   |\n+----------+\n| 06:37:21 |\n+----------+" },
      { "name": "UTC_TIMESTAMP", "desc": "UTC date and time", "code": "SELECT UTC_TIMESTAMP() AS result;", "output": "+---------------------+\n| result              |\n+---------------------+\n| 2026-12-28 06:37:21 |\n+---------------------+" },
      { "name": "DATE", "desc": "Date part", "code": "SELECT DATE('2026-03-15 10:20:30') AS result;", "output": "+------------+\n| result     |\n+------------+\n| 2026-03-15 |\n+------------+" },
      { "name": "TIME", "desc": "Time part", "code": "SELECT TIME('2026-03-15 10:20:30') AS result;", "output": "+----------+\n| result   |\n+----------+\n| 10:20:30 |\n+----------+" },
      { "name": "TIMESTAMP", "desc": "Combine date and time", "code": "SELECT TIMESTAMP('2026-03-15','10:00') AS result;", "output": "+---------------------+\n| result              |\n+---------------------+\n| 2026-03-15 10:00:00 |\n+---------------------+" },
      { "name": "YEAR", "desc": "Year", "code": "SELECT YEAR('2026-03-15') AS result;", "output": "+--------+\n| result |\n+--------+\n|   2026 |\n+--------+" },
      { "name": "QUARTER", "desc": "Quarter", "code": "SELECT QUARTER('2026-03-15') AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "MONTH", "desc": "Month", "code": "SELECT MONTH('2026-03-15') AS result;", "output": "+--------+\n| result |\n+--------+\n|      3 |\n+--------+" },
      { "name": "MONTHNAME", "desc": "Month name", "code": "SELECT MONTHNAME('2026-03-15') AS result;", "output": "+--------+\n| result |\n+--------+\n| March  |\n+--------+" },
      { "name": "WEEK", "desc": "Week number; mode 3 is ISO", "code": "SELECT WEEK('2026-03-15',3) AS result;", "output": "+--------+\n| result |\n+--------+\n|     11 |\n+--------+" },
      { "name": "WEEKOFYEAR", "desc": "ISO week", "code": "SELECT WEEKOFYEAR('2026-03-15') AS result;", "output": "+--------+\n| result |\n+--------+\n|     11 |\n+--------+" },
      { "name": "YEARWEEK", "desc": "Year and week", "code": "SELECT YEARWEEK('2026-01-01',3) AS result;", "output": "+--------+\n| result |\n+--------+\n| 202601 |\n+--------+" },
      { "name": "DAY", "desc": "Day of month", "code": "SELECT DAY('2026-03-15') AS result;", "output": "+--------+\n| result |\n+--------+\n|     15 |\n+--------+" },
      { "name": "DAYOFMONTH", "desc": "Day of month", "code": "SELECT DAYOFMONTH('2026-03-15') AS result;", "output": "+--------+\n| result |\n+--------+\n|     15 |\n+--------+" },
      { "name": "DAYNAME", "desc": "Weekday name", "code": "SELECT DAYNAME('2026-03-15') AS result;", "output": "+--------+\n| result |\n+--------+\n| Sunday |\n+--------+" },
      { "name": "DAYOFWEEK", "desc": "1 = Sunday", "code": "SELECT DAYOFWEEK('2026-03-15') AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "WEEKDAY", "desc": "0 = Monday", "code": "SELECT WEEKDAY('2026-03-15') AS result;", "output": "+--------+\n| result |\n+--------+\n|      6 |\n+--------+" },
      { "name": "DAYOFYEAR", "desc": "Day of year", "code": "SELECT DAYOFYEAR('2026-03-15') AS result;", "output": "+--------+\n| result |\n+--------+\n|     74 |\n+--------+" },
      { "name": "HOUR", "desc": "Hour", "code": "SELECT HOUR('10:20:30') AS result;", "output": "+--------+\n| result |\n+--------+\n|     10 |\n+--------+" },
      { "name": "MINUTE", "desc": "Minute", "code": "SELECT MINUTE('10:20:30') AS result;", "output": "+--------+\n| result |\n+--------+\n|     20 |\n+--------+" },
      { "name": "SECOND", "desc": "Second", "code": "SELECT SECOND('10:20:30') AS result;", "output": "+--------+\n| result |\n+--------+\n|     30 |\n+--------+" },
      { "name": "MICROSECOND", "desc": "Microseconds", "code": "SELECT MICROSECOND('10:20:30.5') AS result;", "output": "+--------+\n| result |\n+--------+\n| 500000 |\n+--------+" },
      { "name": "EXTRACT", "desc": "Extract units", "code": "SELECT EXTRACT(YEAR_MONTH FROM '2026-03-15') AS result;", "output": "+--------+\n| result |\n+--------+\n| 202603 |\n+--------+" },
      { "name": "DATE_ADD", "desc": "Add an interval, clamps to month end", "code": "SELECT DATE_ADD('2026-01-31', INTERVAL 1 MONTH) AS result;", "output": "+------------+\n| result     |\n+------------+\n| 2026-02-28 |\n+------------+" },
      { "name": "ADDDATE", "desc": "Add days", "code": "SELECT ADDDATE('2026-01-01',10) AS result;", "output": "+------------+\n| result     |\n+------------+\n| 2026-01-11 |\n+------------+" },
      { "name": "DATE_SUB", "desc": "Subtract an interval", "code": "SELECT DATE_SUB('2026-03-01', INTERVAL 1 DAY) AS result;", "output": "+------------+\n| result     |\n+------------+\n| 2026-02-28 |\n+------------+" },
      { "name": "SUBDATE", "desc": "Subtract days", "code": "SELECT SUBDATE('2026-03-01',1) AS result;", "output": "+------------+\n| result     |\n+------------+\n| 2026-02-28 |\n+------------+" },
      { "name": "ADDTIME", "desc": "Add time", "code": "SELECT ADDTIME('10:00:00','01:30:00') AS result;", "output": "+----------+\n| result   |\n+----------+\n| 11:30:00 |\n+----------+" },
      { "name": "SUBTIME", "desc": "Subtract time", "code": "SELECT SUBTIME('10:00:00','01:30:00') AS result;", "output": "+----------+\n| result   |\n+----------+\n| 08:30:00 |\n+----------+" },
      { "name": "DATEDIFF", "desc": "Days between", "code": "SELECT DATEDIFF('2026-03-15','2026-01-01') AS result;", "output": "+--------+\n| result |\n+--------+\n|     73 |\n+--------+" },
      { "name": "TIMEDIFF", "desc": "Time between", "code": "SELECT TIMEDIFF('17:00:00','09:15:00') AS result;", "output": "+----------+\n| result   |\n+----------+\n| 07:45:00 |\n+----------+" },
      { "name": "TIMESTAMPDIFF", "desc": "Whole units between", "code": "SELECT TIMESTAMPDIFF(MONTH,'2025-01-15','2026-03-14') AS result;", "output": "+--------+\n| result |\n+--------+\n|     13 |\n+--------+" },
      { "name": "TIMESTAMPADD", "desc": "Add units", "code": "SELECT TIMESTAMPADD(WEEK,2,'2026-01-01') AS result;", "output": "+------------+\n| result     |\n+------------+\n| 2026-01-15 |\n+------------+" },
      { "name": "LAST_DAY", "desc": "Month end", "code": "SELECT LAST_DAY('2026-02-10') AS result;", "output": "+------------+\n| result     |\n+------------+\n| 2026-02-28 |\n+------------+" },
      { "name": "MAKEDATE", "desc": "Year and day of year", "code": "SELECT MAKEDATE(2026,60) AS result;", "output": "+------------+\n| result     |\n+------------+\n| 2026-03-01 |\n+------------+" },
      { "name": "MAKETIME", "desc": "Build a time", "code": "SELECT MAKETIME(10,20,30) AS result;", "output": "+----------+\n| result   |\n+----------+\n| 10:20:30 |\n+----------+" },
      { "name": "DATE_FORMAT", "desc": "Format", "code": "SELECT DATE_FORMAT('2026-03-15 14:05','%d %b %Y %H:%i') AS result;", "output": "+-------------------+\n| result            |\n+-------------------+\n| 15 Mar 2026 14:05 |\n+-------------------+" },
      { "name": "TIME_FORMAT", "desc": "Format a time", "code": "SELECT TIME_FORMAT('14:05:00','%h:%i %p') AS result;", "output": "+----------+\n| result   |\n+----------+\n| 02:05 PM |\n+----------+" },
      { "name": "STR_TO_DATE", "desc": "Parse", "code": "SELECT STR_TO_DATE('15/03/2026','%d/%m/%Y') AS result;", "output": "+------------+\n| result     |\n+------------+\n| 2026-03-15 |\n+------------+" },
      { "name": "GET_FORMAT", "desc": "Standard format strings", "code": "SELECT GET_FORMAT(DATE,'EUR') AS result;", "output": "+----------+\n| result   |\n+----------+\n| %d.%m.%Y |\n+----------+" },
      { "name": "FROM_UNIXTIME", "desc": "Epoch to datetime", "code": "SELECT FROM_UNIXTIME(0) AS result;", "output": "+---------------------+\n| result              |\n+---------------------+\n| 1970-01-01 05:30:00 |\n+---------------------+" },
      { "name": "UNIX_TIMESTAMP", "desc": "Datetime to epoch", "code": "SELECT UNIX_TIMESTAMP('2026-01-01') AS result;", "output": "+------------+\n| result     |\n+------------+\n| 1767205800 |\n+------------+" },
      { "name": "CONVERT_TZ", "desc": "Change time zone", "code": "SELECT CONVERT_TZ('2026-01-01 12:00','+00:00','+05:30') AS result;", "output": "+---------------------+\n| result              |\n+---------------------+\n| 2026-01-01 17:30:00 |\n+---------------------+" },
      { "name": "TO_DAYS", "desc": "Days since year 0", "code": "SELECT TO_DAYS('2026-01-01') AS result;", "output": "+--------+\n| result |\n+--------+\n| 739982 |\n+--------+" },
      { "name": "FROM_DAYS", "desc": "Day number to date", "code": "SELECT FROM_DAYS(739982) AS result;", "output": "+------------+\n| result     |\n+------------+\n| 2026-01-01 |\n+------------+" },
      { "name": "TO_SECONDS", "desc": "Seconds since year 0", "code": "SELECT TO_SECONDS('2026-01-01') AS result;", "output": "+-------------+\n| result      |\n+-------------+\n| 63934444800 |\n+-------------+" },
      { "name": "TIME_TO_SEC", "desc": "Seconds", "code": "SELECT TIME_TO_SEC('01:00:00') AS result;", "output": "+--------+\n| result |\n+--------+\n|   3600 |\n+--------+" },
      { "name": "SEC_TO_TIME", "desc": "Time from seconds", "code": "SELECT SEC_TO_TIME(3661) AS result;", "output": "+----------+\n| result   |\n+----------+\n| 01:01:01 |\n+----------+" },
      { "name": "PERIOD_ADD", "desc": "Add months to YYYYMM", "code": "SELECT PERIOD_ADD(202601,14) AS result;", "output": "+--------+\n| result |\n+--------+\n| 202703 |\n+--------+" },
      { "name": "PERIOD_DIFF", "desc": "Months between periods", "code": "SELECT PERIOD_DIFF(202603,202501) AS result;", "output": "+--------+\n| result |\n+--------+\n|     14 |\n+--------+" }
    ] },
    { "name": "Comparison, logic and flow control", "children": [
      { "name": "= != <> < <= > >=", "desc": "Comparison operators", "code": "SELECT 3 <> 4 AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "<=>", "desc": "Null-safe equality", "code": "SELECT NULL <=> NULL AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "BETWEEN", "desc": "Inclusive range", "code": "SELECT 5 BETWEEN 1 AND 5 AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "NOT BETWEEN", "desc": "Outside range", "code": "SELECT 6 NOT BETWEEN 1 AND 5 AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "IN", "desc": "Membership", "code": "SELECT 2 IN (1,2,3) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "NOT IN", "desc": "NULL in the list makes the result NULL", "code": "SELECT 4 NOT IN (1,2,NULL) AS result;", "output": "+--------+\n| result |\n+--------+\n|   NULL |\n+--------+" },
      { "name": "IS", "desc": "Boolean test", "code": "SELECT (1=1) IS TRUE AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "IS NOT", "desc": "Negated boolean test", "code": "SELECT NULL IS NOT TRUE AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "IS NULL", "desc": "Null test", "code": "SELECT NULL IS NULL AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "IS NOT NULL", "desc": "Not-null test", "code": "SELECT 1 IS NOT NULL AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "ISNULL", "desc": "Function form", "code": "SELECT ISNULL(NULL) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "COALESCE", "desc": "First non-NULL", "code": "SELECT COALESCE(NULL,NULL,'x') AS result;", "output": "+--------+\n| result |\n+--------+\n| x      |\n+--------+" },
      { "name": "IFNULL", "desc": "Two-argument fallback", "code": "SELECT IFNULL(NULL,0) AS result;", "output": "+--------+\n| result |\n+--------+\n|      0 |\n+--------+" },
      { "name": "NULLIF", "desc": "NULL when equal; guards divide by zero", "code": "SELECT NULLIF(5,5) AS result;", "output": "+--------+\n| result |\n+--------+\n|   NULL |\n+--------+" },
      { "name": "IF", "desc": "Inline condition", "code": "SELECT IF(2>1,'yes','no') AS result;", "output": "+--------+\n| result |\n+--------+\n| yes    |\n+--------+" },
      { "name": "CASE", "desc": "Conditional expression", "code": "SELECT CASE WHEN 5>3 THEN 'big' ELSE 'small' END AS result;", "output": "+--------+\n| result |\n+--------+\n| big    |\n+--------+" },
      { "name": "GREATEST", "desc": "Largest argument; NULL if any is NULL", "code": "SELECT GREATEST(3,9,1) AS result;", "output": "+--------+\n| result |\n+--------+\n|      9 |\n+--------+" },
      { "name": "LEAST", "desc": "Smallest argument", "code": "SELECT LEAST(3,9,1) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "INTERVAL", "desc": "Index of the range containing a value", "code": "SELECT INTERVAL(23,1,15,17,30) AS result;", "output": "+--------+\n| result |\n+--------+\n|      3 |\n+--------+" },
      { "name": "EXISTS", "desc": "True if the subquery has rows", "code": "SELECT EXISTS(SELECT 1) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "NOT EXISTS", "desc": "True if it has none", "code": "SELECT NOT EXISTS(SELECT 1 WHERE FALSE) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "AND", "desc": "Three-valued AND", "code": "SELECT TRUE AND NULL AS result;", "output": "+--------+\n| result |\n+--------+\n|   NULL |\n+--------+" },
      { "name": "OR", "desc": "Three-valued OR", "code": "SELECT TRUE OR NULL AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "XOR", "desc": "Exclusive OR", "code": "SELECT TRUE XOR FALSE AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "!", "desc": "NOT (deprecated spelling)", "code": "SELECT !TRUE AS result;", "output": "+--------+\n| result |\n+--------+\n|      0 |\n+--------+" }
    ] },
    { "name": "Bit operators and casting", "children": [
      { "name": "&", "desc": "Bitwise AND", "code": "SELECT 6 & 3 AS result;", "output": "+--------+\n| result |\n+--------+\n|      2 |\n+--------+" },
      { "name": "|", "desc": "Bitwise OR", "code": "SELECT 6 | 3 AS result;", "output": "+--------+\n| result |\n+--------+\n|      7 |\n+--------+" },
      { "name": "^", "desc": "Bitwise XOR", "code": "SELECT 6 ^ 3 AS result;", "output": "+--------+\n| result |\n+--------+\n|      5 |\n+--------+" },
      { "name": "~ (invert)", "desc": "Bitwise inversion", "code": "SELECT CAST(~0 AS UNSIGNED) AS result;", "output": "+----------------------+\n| result               |\n+----------------------+\n| 18446744073709551615 |\n+----------------------+" },
      { "name": "<<", "desc": "Left shift", "code": "SELECT 1 << 4 AS result;", "output": "+--------+\n| result |\n+--------+\n|     16 |\n+--------+" },
      { "name": ">>", "desc": "Right shift", "code": "SELECT 16 >> 2 AS result;", "output": "+--------+\n| result |\n+--------+\n|      4 |\n+--------+" },
      { "name": "BIT_COUNT", "desc": "Number of set bits", "code": "SELECT BIT_COUNT(7) AS result;", "output": "+--------+\n| result |\n+--------+\n|      3 |\n+--------+" },
      { "name": "CAST", "desc": "Convert type", "code": "SELECT CAST('42' AS SIGNED) + 1 AS result;", "output": "+--------+\n| result |\n+--------+\n|     43 |\n+--------+" },
      { "name": "CONVERT", "desc": "Convert type", "code": "SELECT CONVERT('2026-01-01', DATE) AS result;", "output": "+------------+\n| result     |\n+------------+\n| 2026-01-01 |\n+------------+" },
      { "name": "CONVERT USING", "desc": "Change character set", "code": "SELECT CONVERT('abc' USING utf8mb4) AS result;", "output": "+--------+\n| result |\n+--------+\n| abc    |\n+--------+" },
      { "name": "BINARY", "desc": "Byte comparison (deprecated; prefer CAST AS BINARY)", "code": "SELECT BINARY 'a' = 'A' AS result;", "output": "+--------+\n| result |\n+--------+\n|      0 |\n+--------+" }
    ] },
    { "name": "JSON functions", "children": [
      { "name": "JSON_OBJECT", "desc": "Build an object", "code": "SELECT JSON_OBJECT('id',1,'name','Asha') AS result;", "output": "+---------------------------+\n| result                    |\n+---------------------------+\n| {\"id\": 1, \"name\": \"Asha\"} |\n+---------------------------+" },
      { "name": "JSON_ARRAY", "desc": "Build an array", "code": "SELECT JSON_ARRAY(1,'a',NULL) AS result;", "output": "+----------------+\n| result         |\n+----------------+\n| [1, \"a\", null] |\n+----------------+" },
      { "name": "JSON_EXTRACT", "desc": "Extract by path", "code": "SELECT JSON_EXTRACT('{\"a\":{\"b\":2}}','$.a.b') AS result;", "output": "+--------+\n| result |\n+--------+\n| 2      |\n+--------+" },
      { "name": "->", "desc": "Column shorthand for JSON_EXTRACT", "code": "SELECT (SELECT j->'$.n' FROM (SELECT CAST('{\"n\":\"x\"}' AS JSON) AS j) t) AS result;", "output": "+--------+\n| result |\n+--------+\n| \"x\"    |\n+--------+" },
      { "name": "->>", "desc": "Extract and unquote", "code": "SELECT (SELECT j->>'$.n' FROM (SELECT CAST('{\"n\":\"x\"}' AS JSON) AS j) t) AS result;", "output": "+--------+\n| result |\n+--------+\n| x      |\n+--------+" },
      { "name": "JSON_UNQUOTE", "desc": "Remove quotes", "code": "SELECT JSON_UNQUOTE('\"x\"') AS result;", "output": "+--------+\n| result |\n+--------+\n| x      |\n+--------+" },
      { "name": "JSON_QUOTE", "desc": "Add quotes", "code": "SELECT JSON_QUOTE('x') AS result;", "output": "+--------+\n| result |\n+--------+\n| \"x\"    |\n+--------+" },
      { "name": "JSON_VALUE", "desc": "Typed scalar extract", "code": "SELECT JSON_VALUE('{\"p\":\"9.5\"}','$.p' RETURNING DECIMAL(4,1)) AS result;", "output": "+--------+\n| result |\n+--------+\n|    9.5 |\n+--------+" },
      { "name": "JSON_SET", "desc": "Insert or update", "code": "SELECT JSON_SET('{\"a\":1}','$.a',2,'$.b',3) AS result;", "output": "+------------------+\n| result           |\n+------------------+\n| {\"a\": 2, \"b\": 3} |\n+------------------+" },
      { "name": "JSON_INSERT", "desc": "Insert only", "code": "SELECT JSON_INSERT('{\"a\":1}','$.a',2,'$.b',3) AS result;", "output": "+------------------+\n| result           |\n+------------------+\n| {\"a\": 1, \"b\": 3} |\n+------------------+" },
      { "name": "JSON_REPLACE", "desc": "Update only", "code": "SELECT JSON_REPLACE('{\"a\":1}','$.a',2,'$.b',3) AS result;", "output": "+----------+\n| result   |\n+----------+\n| {\"a\": 2} |\n+----------+" },
      { "name": "JSON_REMOVE", "desc": "Delete a path", "code": "SELECT JSON_REMOVE('{\"a\":1,\"b\":2}','$.b') AS result;", "output": "+----------+\n| result   |\n+----------+\n| {\"a\": 1} |\n+----------+" },
      { "name": "JSON_ARRAY_APPEND", "desc": "Append", "code": "SELECT JSON_ARRAY_APPEND('[1,2]','$',3) AS result;", "output": "+-----------+\n| result    |\n+-----------+\n| [1, 2, 3] |\n+-----------+" },
      { "name": "JSON_ARRAY_INSERT", "desc": "Insert into array", "code": "SELECT JSON_ARRAY_INSERT('[1,3]','$[1]',2) AS result;", "output": "+-----------+\n| result    |\n+-----------+\n| [1, 2, 3] |\n+-----------+" },
      { "name": "JSON_MERGE_PATCH", "desc": "Later value wins", "code": "SELECT JSON_MERGE_PATCH('{\"a\":1}','{\"a\":2}') AS result;", "output": "+----------+\n| result   |\n+----------+\n| {\"a\": 2} |\n+----------+" },
      { "name": "JSON_MERGE_PRESERVE", "desc": "Keep both values", "code": "SELECT JSON_MERGE_PRESERVE('{\"a\":1}','{\"a\":2}') AS result;", "output": "+---------------+\n| result        |\n+---------------+\n| {\"a\": [1, 2]} |\n+---------------+" },
      { "name": "JSON_MERGE", "desc": "Deprecated; use JSON_MERGE_PRESERVE", "code": "SELECT JSON_MERGE('[1]','[2]') AS result;", "output": "+--------+\n| result |\n+--------+\n| [1, 2] |\n+--------+" },
      { "name": "JSON_CONTAINS", "desc": "Containment", "code": "SELECT JSON_CONTAINS('[1,2,3]','2') AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "JSON_CONTAINS_PATH", "desc": "Path existence", "code": "SELECT JSON_CONTAINS_PATH('{\"a\":1}','one','$.a') AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "JSON_OVERLAPS", "desc": "Any common element", "code": "SELECT JSON_OVERLAPS('[1,2]','[2,3]') AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "MEMBER OF", "desc": "Element test, usable with multi-valued indexes", "code": "SELECT 2 MEMBER OF ('[1,2]') AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "JSON_SEARCH", "desc": "Path of a value", "code": "SELECT JSON_SEARCH('[\"a\",\"b\"]','one','b') AS result;", "output": "+--------+\n| result |\n+--------+\n| \"$[1]\" |\n+--------+" },
      { "name": "JSON_KEYS", "desc": "Keys", "code": "SELECT JSON_KEYS('{\"a\":1,\"b\":2}') AS result;", "output": "+------------+\n| result     |\n+------------+\n| [\"a\", \"b\"] |\n+------------+" },
      { "name": "JSON_LENGTH", "desc": "Element count", "code": "SELECT JSON_LENGTH('[1,2,3]') AS result;", "output": "+--------+\n| result |\n+--------+\n|      3 |\n+--------+" },
      { "name": "JSON_DEPTH", "desc": "Nesting depth", "code": "SELECT JSON_DEPTH('{\"a\":[1]}') AS result;", "output": "+--------+\n| result |\n+--------+\n|      3 |\n+--------+" },
      { "name": "JSON_TYPE", "desc": "Type name", "code": "SELECT JSON_TYPE('[1]') AS result;", "output": "+--------+\n| result |\n+--------+\n| ARRAY  |\n+--------+" },
      { "name": "JSON_VALID", "desc": "Validity", "code": "SELECT JSON_VALID('{bad') AS result;", "output": "+--------+\n| result |\n+--------+\n|      0 |\n+--------+" },
      { "name": "JSON_PRETTY", "desc": "Indented output", "code": "SELECT JSON_PRETTY('{\"a\":[1]}') AS result;", "output": "+------------------------+\n| result                 |\n+------------------------+\n| {\n  \"a\": [\n    1\n  ]\n} |\n+------------------------+" },
      { "name": "JSON_STORAGE_SIZE", "desc": "Bytes used", "code": "SELECT JSON_STORAGE_SIZE('{\"a\":1}') AS result;", "output": "+--------+\n| result |\n+--------+\n|     13 |\n+--------+" },
      { "name": "JSON_STORAGE_FREE", "desc": "Bytes freed by partial update", "code": "SELECT JSON_STORAGE_FREE('{\"a\":1}') AS result;", "output": "+--------+\n| result |\n+--------+\n|      0 |\n+--------+" },
      { "name": "JSON_SCHEMA_VALID", "desc": "Validate against a schema", "code": "SELECT JSON_SCHEMA_VALID('{\"type\":\"object\",\"required\":[\"a\"]}','{\"a\":1}') AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "JSON_SCHEMA_VALIDATION_REPORT", "desc": "Why validation failed", "code": "SELECT JSON_SCHEMA_VALIDATION_REPORT('{\"required\":[\"a\"]}','{}') AS result;", "output": "+---------------------------------------------------------------------------------------------------------------------------------------------------------------\n| result                                                                                                                                                        \n+---------------------------------------------------------------------------------------------------------------------------------------------------------------\n| {\"valid\": false, \"reason\": \"The JSON document location '#' failed requirement 'required' at JSON Schema location '#'\", \"schema-location\": \"#\", \"document-locat\n+---------------------------------------------------------------------------------------------------------------------------------------------------------------" }
    ] },
    { "name": "Encryption, compression and digests", "children": [
      { "name": "MD5", "desc": "Not for passwords", "code": "SELECT MD5('abc') AS result;", "output": "+----------------------------------+\n| result                           |\n+----------------------------------+\n| 900150983cd24fb0d6963f7d28e17f72 |\n+----------------------------------+" },
      { "name": "SHA1", "desc": "SHA-1", "code": "SELECT SHA1('abc') AS result;", "output": "+------------------------------------------+\n| result                                   |\n+------------------------------------------+\n| a9993e364706816aba3e25717850c26c9cd0d89d |\n+------------------------------------------+" },
      { "name": "SHA2", "desc": "SHA-2", "code": "SELECT SHA2('abc',256) AS result;", "output": "+------------------------------------------------------------------+\n| result                                                           |\n+------------------------------------------------------------------+\n| ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad |\n+------------------------------------------------------------------+" },
      { "name": "AES_ENCRYPT", "desc": "Encrypt", "code": "SELECT HEX(AES_ENCRYPT('secret','key')) AS result;", "output": "+----------------------------------+\n| result                           |\n+----------------------------------+\n| BD4D0AF5DC6052CBD8ED10E1D2450845 |\n+----------------------------------+" },
      { "name": "AES_DECRYPT", "desc": "Decrypt", "code": "SELECT CAST(AES_DECRYPT(AES_ENCRYPT('secret','key'),'key') AS CHAR) AS result;", "output": "+--------+\n| result |\n+--------+\n| secret |\n+--------+" },
      { "name": "RANDOM_BYTES", "desc": "Cryptographic random", "code": "SELECT HEX(RANDOM_BYTES(4)) AS result;", "output": "+----------+\n| result   |\n+----------+\n| 4A4326BA |\n+----------+" },
      { "name": "COMPRESS", "desc": "Zlib compress", "code": "SELECT LENGTH(COMPRESS(REPEAT('a',1000))) AS result;", "output": "+--------+\n| result |\n+--------+\n|     21 |\n+--------+" },
      { "name": "UNCOMPRESS", "desc": "Decompress", "code": "SELECT CAST(UNCOMPRESS(COMPRESS('abc')) AS CHAR) AS result;", "output": "+--------+\n| result |\n+--------+\n| abc    |\n+--------+" },
      { "name": "UNCOMPRESSED_LENGTH", "desc": "Original length", "code": "SELECT UNCOMPRESSED_LENGTH(COMPRESS(REPEAT('a',1000))) AS result;", "output": "+--------+\n| result |\n+--------+\n|   1000 |\n+--------+" },
      { "name": "STATEMENT_DIGEST", "desc": "Hash of a normalised statement", "code": "SELECT STATEMENT_DIGEST('SELECT 1') AS result;", "output": "+------------------------------------------------------------------+\n| result                                                           |\n+------------------------------------------------------------------+\n| d1b44b0c19af710b5a679907e284acd2ddc285201794bc69a2389d77baedddae |\n+------------------------------------------------------------------+" },
      { "name": "STATEMENT_DIGEST_TEXT", "desc": "Normalised statement text", "code": "SELECT STATEMENT_DIGEST_TEXT('SELECT * FROM t WHERE id=5') AS result;", "output": "+----------------------------------+\n| result                           |\n+----------------------------------+\n| SELECT * FROM `t` WHERE `id` = ? |\n+----------------------------------+" },
      { "name": "VALIDATE_PASSWORD_STRENGTH", "desc": "0..100 when the component is installed, else 0", "code": "SELECT VALIDATE_PASSWORD_STRENGTH('Abc#12345xyz') AS result;", "output": "+--------+\n| result |\n+--------+\n|      0 |\n+--------+" }
    ] },
    { "name": "Information and locking", "children": [
      { "name": "VERSION", "desc": "Server version", "code": "SELECT VERSION() AS result;", "output": "+-------------------------+\n| result                  |\n+-------------------------+\n| 8.0.46-0ubuntu0.24.04.6 |\n+-------------------------+" },
      { "name": "DATABASE", "desc": "Current database", "code": "SELECT DATABASE() AS result;", "output": "+--------+\n| result |\n+--------+\n| prep   |\n+--------+" },
      { "name": "SCHEMA", "desc": "Alias of DATABASE", "code": "SELECT SCHEMA() AS result;", "output": "+--------+\n| result |\n+--------+\n| prep   |\n+--------+" },
      { "name": "USER", "desc": "Account the client used", "code": "SELECT USER() AS result;", "output": "+----------------+\n| result         |\n+----------------+\n| root@localhost |\n+----------------+" },
      { "name": "CURRENT_USER", "desc": "Account used for privileges", "code": "SELECT CURRENT_USER() AS result;", "output": "+----------------+\n| result         |\n+----------------+\n| root@localhost |\n+----------------+" },
      { "name": "SESSION_USER", "desc": "Alias of USER", "code": "SELECT SESSION_USER() AS result;", "output": "+----------------+\n| result         |\n+----------------+\n| root@localhost |\n+----------------+" },
      { "name": "SYSTEM_USER", "desc": "Alias of USER", "code": "SELECT SYSTEM_USER() AS result;", "output": "+----------------+\n| result         |\n+----------------+\n| root@localhost |\n+----------------+" },
      { "name": "CURRENT_ROLE", "desc": "Active roles", "code": "SELECT CURRENT_ROLE() AS result;", "output": "+--------+\n| result |\n+--------+\n| NONE   |\n+--------+" },
      { "name": "CONNECTION_ID", "desc": "Session thread id", "code": "SELECT CONNECTION_ID() AS result;", "output": "+--------+\n| result |\n+--------+\n|    986 |\n+--------+" },
      { "name": "LAST_INSERT_ID", "desc": "Last AUTO_INCREMENT value of this session", "code": "SELECT LAST_INSERT_ID() AS result;", "output": "+--------+\n| result |\n+--------+\n|      0 |\n+--------+" },
      { "name": "ROW_COUNT", "desc": "Rows changed by the previous statement", "code": "SELECT ROW_COUNT() AS result;", "output": "+--------+\n| result |\n+--------+\n|     -1 |\n+--------+" },
      { "name": "FOUND_ROWS", "desc": "Deprecated; use COUNT(*)", "code": "SELECT FOUND_ROWS() AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "CHARSET", "desc": "Character set", "code": "SELECT CHARSET('a') AS result;", "output": "+---------+\n| result  |\n+---------+\n| utf8mb4 |\n+---------+" },
      { "name": "COLLATION", "desc": "Collation", "code": "SELECT COLLATION('a') AS result;", "output": "+--------------------+\n| result             |\n+--------------------+\n| utf8mb4_0900_ai_ci |\n+--------------------+" },
      { "name": "COERCIBILITY", "desc": "Collation precedence", "code": "SELECT COERCIBILITY('a') AS result;", "output": "+--------+\n| result |\n+--------+\n|      4 |\n+--------+" },
      { "name": "BENCHMARK", "desc": "Time an expression", "code": "SELECT BENCHMARK(1000,MD5('a')) AS result;", "output": "+--------+\n| result |\n+--------+\n|      0 |\n+--------+" },
      { "name": "ICU_VERSION", "desc": "Regex library version", "code": "SELECT ICU_VERSION() AS result;", "output": "+--------+\n| result |\n+--------+\n| 74.2   |\n+--------+" },
      { "name": "ROLES_GRAPHML", "desc": "Role graph as XML", "code": "SELECT LEFT(ROLES_GRAPHML(),40) AS result;", "output": "+------------------------------------------+\n| result                                   |\n+------------------------------------------+\n| <?xml version=\"1.0\" encoding=\"UTF-8\"?>\n< |\n+------------------------------------------+" },
      { "name": "FORMAT_BYTES", "desc": "Readable byte size", "code": "SELECT FORMAT_BYTES(123456789) AS result;", "output": "+------------+\n| result     |\n+------------+\n| 117.74 MiB |\n+------------+" },
      { "name": "FORMAT_PICO_TIME", "desc": "Readable duration", "code": "SELECT FORMAT_PICO_TIME(3501000000000) AS result;", "output": "+--------+\n| result |\n+--------+\n| 3.50 s |\n+--------+" },
      { "name": "PS_CURRENT_THREAD_ID", "desc": "Performance Schema thread id", "code": "SELECT PS_CURRENT_THREAD_ID() AS result;", "output": "+--------+\n| result |\n+--------+\n|   1084 |\n+--------+" },
      { "name": "PS_THREAD_ID", "desc": "Thread id of a connection", "code": "SELECT PS_THREAD_ID(CONNECTION_ID()) AS result;", "output": "+--------+\n| result |\n+--------+\n|   1085 |\n+--------+" },
      { "name": "GET_LOCK", "desc": "Named advisory lock", "code": "SELECT GET_LOCK('job',1) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "IS_FREE_LOCK", "desc": "1 if unused", "code": "SELECT IS_FREE_LOCK('job') AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "IS_USED_LOCK", "desc": "Holder connection id", "code": "SELECT IS_USED_LOCK('job') AS result;", "output": "+--------+\n| result |\n+--------+\n|   NULL |\n+--------+" },
      { "name": "RELEASE_LOCK", "desc": "Release; NULL if it does not exist", "code": "SELECT RELEASE_LOCK('job') AS result;", "output": "+--------+\n| result |\n+--------+\n|   NULL |\n+--------+" },
      { "name": "RELEASE_ALL_LOCKS", "desc": "Release every named lock", "code": "SELECT RELEASE_ALL_LOCKS() AS result;", "output": "+--------+\n| result |\n+--------+\n|      0 |\n+--------+" }
    ] },
    { "name": "Network, UUID and miscellaneous", "children": [
      { "name": "UUID", "desc": "Version 1 UUID", "code": "SELECT UUID() AS result;", "output": "+--------------------------------------+\n| result                               |\n+--------------------------------------+\n| 23a711f0-0289-11f2-b819-02fc00000001 |\n+--------------------------------------+" },
      { "name": "UUID_SHORT", "desc": "64-bit unique number", "code": "SELECT UUID_SHORT() AS result;", "output": "+--------------------+\n| result             |\n+--------------------+\n| 102230382463680513 |\n+--------------------+" },
      { "name": "UUID_TO_BIN", "desc": "16-byte form; flag 1 keeps index order", "code": "SELECT HEX(UUID_TO_BIN('6ccd780c-baba-1026-9564-5b8c656024db',1)) AS result;", "output": "+----------------------------------+\n| result                           |\n+----------------------------------+\n| 1026BABA6CCD780C95645B8C656024DB |\n+----------------------------------+" },
      { "name": "BIN_TO_UUID", "desc": "Back to text", "code": "SELECT BIN_TO_UUID(UUID_TO_BIN('6ccd780c-baba-1026-9564-5b8c656024db')) AS result;", "output": "+--------------------------------------+\n| result                               |\n+--------------------------------------+\n| 6ccd780c-baba-1026-9564-5b8c656024db |\n+--------------------------------------+" },
      { "name": "IS_UUID", "desc": "Format test", "code": "SELECT IS_UUID('abc') AS result;", "output": "+--------+\n| result |\n+--------+\n|      0 |\n+--------+" },
      { "name": "INET_ATON", "desc": "IPv4 to integer", "code": "SELECT INET_ATON('10.0.0.1') AS result;", "output": "+-----------+\n| result    |\n+-----------+\n| 167772161 |\n+-----------+" },
      { "name": "INET_NTOA", "desc": "Integer to IPv4", "code": "SELECT INET_NTOA(167772161) AS result;", "output": "+----------+\n| result   |\n+----------+\n| 10.0.0.1 |\n+----------+" },
      { "name": "INET6_ATON", "desc": "IPv6 to binary", "code": "SELECT HEX(INET6_ATON('::1')) AS result;", "output": "+----------------------------------+\n| result                           |\n+----------------------------------+\n| 00000000000000000000000000000001 |\n+----------------------------------+" },
      { "name": "INET6_NTOA", "desc": "Binary to text", "code": "SELECT INET6_NTOA(INET6_ATON('2001:db8::1')) AS result;", "output": "+-------------+\n| result      |\n+-------------+\n| 2001:db8::1 |\n+-------------+" },
      { "name": "IS_IPV4", "desc": "Test", "code": "SELECT IS_IPV4('10.0.0.1') AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "IS_IPV6", "desc": "Test", "code": "SELECT IS_IPV6('::1') AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "IS_IPV4_MAPPED", "desc": "Test", "code": "SELECT IS_IPV4_MAPPED(INET6_ATON('::ffff:10.0.0.1')) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "IS_IPV4_COMPAT", "desc": "Test", "code": "SELECT IS_IPV4_COMPAT(INET6_ATON('::10.0.0.1')) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "ANY_VALUE", "desc": "Silence ONLY_FULL_GROUP_BY", "code": "SELECT (SELECT ANY_VALUE(n) FROM (SELECT 1 AS n) t) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "NAME_CONST", "desc": "Internal: name a constant", "code": "SELECT NAME_CONST('x',14) AS result;", "output": "+--------+\n| result |\n+--------+\n|     14 |\n+--------+" },
      { "name": "SLEEP", "desc": "Pause in seconds", "code": "SELECT SLEEP(0) AS result;", "output": "+--------+\n| result |\n+--------+\n|      0 |\n+--------+" }
    ] },
    { "name": "Spatial: construct and convert", "children": [
      { "name": "POINT", "desc": "Point", "code": "SELECT ST_ASTEXT(POINT(1,2)) AS result;", "output": "+------------+\n| result     |\n+------------+\n| POINT(1 2) |\n+------------+" },
      { "name": "LINESTRING", "desc": "Line", "code": "SELECT ST_ASTEXT(LINESTRING(POINT(0,0),POINT(1,1))) AS result;", "output": "+---------------------+\n| result              |\n+---------------------+\n| LINESTRING(0 0,1 1) |\n+---------------------+" },
      { "name": "POLYGON", "desc": "Polygon", "code": "SELECT ST_ASTEXT(POLYGON(LINESTRING(POINT(0,0),POINT(4,0),POINT(4,4),POINT(0,0)))) AS result;", "output": "+----------------------------+\n| result                     |\n+----------------------------+\n| POLYGON((0 0,4 0,4 4,0 0)) |\n+----------------------------+" },
      { "name": "MULTIPOINT", "desc": "Many points", "code": "SELECT ST_ASTEXT(MULTIPOINT(POINT(0,0),POINT(1,1))) AS result;", "output": "+-------------------------+\n| result                  |\n+-------------------------+\n| MULTIPOINT((0 0),(1 1)) |\n+-------------------------+" },
      { "name": "MULTILINESTRING", "desc": "Many lines", "code": "SELECT ST_ASTEXT(MULTILINESTRING(LINESTRING(POINT(0,0),POINT(1,1)))) AS result;", "output": "+----------------------------+\n| result                     |\n+----------------------------+\n| MULTILINESTRING((0 0,1 1)) |\n+----------------------------+" },
      { "name": "MULTIPOLYGON", "desc": "Many polygons", "code": "SELECT ST_ASTEXT(MULTIPOLYGON(POLYGON(LINESTRING(POINT(0,0),POINT(1,0),POINT(1,1),POINT(0,0))))) AS result;", "output": "+-----------------------------------+\n| result                            |\n+-----------------------------------+\n| MULTIPOLYGON(((0 0,1 0,1 1,0 0))) |\n+-----------------------------------+" },
      { "name": "GEOMETRYCOLLECTION", "desc": "Mixed collection", "code": "SELECT ST_ASTEXT(GEOMETRYCOLLECTION(POINT(1,1))) AS result;", "output": "+--------------------------------+\n| result                         |\n+--------------------------------+\n| GEOMETRYCOLLECTION(POINT(1 1)) |\n+--------------------------------+" },
      { "name": "GEOMCOLLECTION", "desc": "Alias", "code": "SELECT ST_ASTEXT(GEOMCOLLECTION()) AS result;", "output": "+--------------------------+\n| result                   |\n+--------------------------+\n| GEOMETRYCOLLECTION EMPTY |\n+--------------------------+" },
      { "name": "ST_GEOMFROMTEXT", "desc": "Parse WKT", "code": "SELECT ST_ASTEXT(ST_GEOMFROMTEXT('POINT(1 2)')) AS result;", "output": "+------------+\n| result     |\n+------------+\n| POINT(1 2) |\n+------------+" },
      { "name": "ST_POINTFROMTEXT", "desc": "Parse a point", "code": "SELECT ST_ASTEXT(ST_POINTFROMTEXT('POINT(1 2)')) AS result;", "output": "+------------+\n| result     |\n+------------+\n| POINT(1 2) |\n+------------+" },
      { "name": "ST_LINEFROMTEXT", "desc": "Parse a line", "code": "SELECT ST_ASTEXT(ST_LINEFROMTEXT('LINESTRING(0 0,1 1)')) AS result;", "output": "+---------------------+\n| result              |\n+---------------------+\n| LINESTRING(0 0,1 1) |\n+---------------------+" },
      { "name": "ST_POLYFROMTEXT", "desc": "Parse a polygon", "code": "SELECT ST_ASTEXT(ST_POLYFROMTEXT('POLYGON((0 0,1 0,1 1,0 0))')) AS result;", "output": "+----------------------------+\n| result                     |\n+----------------------------+\n| POLYGON((0 0,1 0,1 1,0 0)) |\n+----------------------------+" },
      { "name": "ST_MPOINTFROMTEXT", "desc": "Parse", "code": "SELECT ST_ASTEXT(ST_MPOINTFROMTEXT('MULTIPOINT(0 0,1 1)')) AS result;", "output": "+-------------------------+\n| result                  |\n+-------------------------+\n| MULTIPOINT((0 0),(1 1)) |\n+-------------------------+" },
      { "name": "ST_MLINEFROMTEXT", "desc": "Parse", "code": "SELECT ST_ASTEXT(ST_MLINEFROMTEXT('MULTILINESTRING((0 0,1 1))')) AS result;", "output": "+----------------------------+\n| result                     |\n+----------------------------+\n| MULTILINESTRING((0 0,1 1)) |\n+----------------------------+" },
      { "name": "ST_MPOLYFROMTEXT", "desc": "Parse", "code": "SELECT ST_ASTEXT(ST_MPOLYFROMTEXT('MULTIPOLYGON(((0 0,1 0,1 1,0 0)))')) AS result;", "output": "+-----------------------------------+\n| result                            |\n+-----------------------------------+\n| MULTIPOLYGON(((0 0,1 0,1 1,0 0))) |\n+-----------------------------------+" },
      { "name": "ST_GEOMCOLLFROMTEXT", "desc": "Parse", "code": "SELECT ST_ASTEXT(ST_GEOMCOLLFROMTEXT('GEOMETRYCOLLECTION(POINT(1 1))')) AS result;", "output": "+--------------------------------+\n| result                         |\n+--------------------------------+\n| GEOMETRYCOLLECTION(POINT(1 1)) |\n+--------------------------------+" },
      { "name": "ST_ASTEXT", "desc": "To WKT", "code": "SELECT ST_ASTEXT(ST_GEOMFROMTEXT('POINT(3 4)')) AS result;", "output": "+------------+\n| result     |\n+------------+\n| POINT(3 4) |\n+------------+" },
      { "name": "ST_ASBINARY", "desc": "To WKB", "code": "SELECT HEX(ST_ASBINARY(POINT(1,2))) AS result;", "output": "+--------------------------------------------+\n| result                                     |\n+--------------------------------------------+\n| 0101000000000000000000F03F0000000000000040 |\n+--------------------------------------------+" },
      { "name": "ST_GEOMFROMWKB", "desc": "Parse WKB", "code": "SELECT ST_ASTEXT(ST_GEOMFROMWKB(ST_ASBINARY(POINT(1,2)))) AS result;", "output": "+------------+\n| result     |\n+------------+\n| POINT(1 2) |\n+------------+" },
      { "name": "ST_POINTFROMWKB", "desc": "Point from WKB", "code": "SELECT ST_ASTEXT(ST_POINTFROMWKB(ST_ASBINARY(POINT(1,2)))) AS result;", "output": "+------------+\n| result     |\n+------------+\n| POINT(1 2) |\n+------------+" },
      { "name": "ST_LINEFROMWKB", "desc": "Line from WKB", "code": "SELECT ST_ASTEXT(ST_LINEFROMWKB(ST_ASBINARY(ST_GEOMFROMTEXT('LINESTRING(0 0,1 1)')))) AS result;", "output": "+---------------------+\n| result              |\n+---------------------+\n| LINESTRING(0 0,1 1) |\n+---------------------+" },
      { "name": "ST_POLYFROMWKB", "desc": "Polygon from WKB", "code": "SELECT ST_ASTEXT(ST_POLYFROMWKB(ST_ASBINARY(ST_GEOMFROMTEXT('POLYGON((0 0,1 0,1 1,0 0))')))) AS result;", "output": "+----------------------------+\n| result                     |\n+----------------------------+\n| POLYGON((0 0,1 0,1 1,0 0)) |\n+----------------------------+" },
      { "name": "ST_MPOINTFROMWKB", "desc": "From WKB", "code": "SELECT ST_ASTEXT(ST_MPOINTFROMWKB(ST_ASBINARY(ST_GEOMFROMTEXT('MULTIPOINT(0 0)')))) AS result;", "output": "+-------------------+\n| result            |\n+-------------------+\n| MULTIPOINT((0 0)) |\n+-------------------+" },
      { "name": "ST_MLINEFROMWKB", "desc": "From WKB", "code": "SELECT ST_ASTEXT(ST_MLINEFROMWKB(ST_ASBINARY(ST_GEOMFROMTEXT('MULTILINESTRING((0 0,1 1))')))) AS result;", "output": "+----------------------------+\n| result                     |\n+----------------------------+\n| MULTILINESTRING((0 0,1 1)) |\n+----------------------------+" },
      { "name": "ST_MPOLYFROMWKB", "desc": "From WKB", "code": "SELECT ST_ASTEXT(ST_MPOLYFROMWKB(ST_ASBINARY(ST_GEOMFROMTEXT('MULTIPOLYGON(((0 0,1 0,1 1,0 0)))')))) AS result;", "output": "+-----------------------------------+\n| result                            |\n+-----------------------------------+\n| MULTIPOLYGON(((0 0,1 0,1 1,0 0))) |\n+-----------------------------------+" },
      { "name": "ST_GEOMCOLLFROMWKB", "desc": "From WKB", "code": "SELECT ST_ASTEXT(ST_GEOMCOLLFROMWKB(ST_ASBINARY(ST_GEOMFROMTEXT('GEOMETRYCOLLECTION(POINT(1 1))')))) AS result;", "output": "+--------------------------------+\n| result                         |\n+--------------------------------+\n| GEOMETRYCOLLECTION(POINT(1 1)) |\n+--------------------------------+" },
      { "name": "ST_GEOMFROMGEOJSON", "desc": "Parse GeoJSON", "code": "SELECT ST_ASTEXT(ST_GEOMFROMGEOJSON('{\"type\":\"Point\",\"coordinates\":[1,2]}')) AS result;", "output": "+------------+\n| result     |\n+------------+\n| POINT(2 1) |\n+------------+" },
      { "name": "ST_ASGEOJSON", "desc": "To GeoJSON", "code": "SELECT ST_ASGEOJSON(POINT(1,2)) AS result;", "output": "+----------------------------------------------+\n| result                                       |\n+----------------------------------------------+\n| {\"type\": \"Point\", \"coordinates\": [1.0, 2.0]} |\n+----------------------------------------------+" },
      { "name": "ST_SWAPXY", "desc": "Swap coordinates", "code": "SELECT ST_ASTEXT(ST_SWAPXY(POINT(1,2))) AS result;", "output": "+------------+\n| result     |\n+------------+\n| POINT(2 1) |\n+------------+" }
    ] },
    { "name": "Spatial: properties", "children": [
      { "name": "ST_X", "desc": "X coordinate", "code": "SELECT ST_X(POINT(5,6)) AS result;", "output": "+--------+\n| result |\n+--------+\n|      5 |\n+--------+" },
      { "name": "ST_Y", "desc": "Y coordinate", "code": "SELECT ST_Y(POINT(5,6)) AS result;", "output": "+--------+\n| result |\n+--------+\n|      6 |\n+--------+" },
      { "name": "ST_LATITUDE", "desc": "Latitude of a geographic point", "code": "SELECT ST_LATITUDE(ST_SRID(POINT(77.6,12.9),4326)) AS result;", "output": "+--------+\n| result |\n+--------+\n|   12.9 |\n+--------+" },
      { "name": "ST_LONGITUDE", "desc": "Longitude", "code": "SELECT ST_LONGITUDE(ST_SRID(POINT(77.6,12.9),4326)) AS result;", "output": "+--------+\n| result |\n+--------+\n|   77.6 |\n+--------+" },
      { "name": "ST_SRID", "desc": "Spatial reference id", "code": "SELECT ST_SRID(ST_GEOMFROMTEXT('POINT(1 2)',4326)) AS result;", "output": "+--------+\n| result |\n+--------+\n|   4326 |\n+--------+" },
      { "name": "ST_DIMENSION", "desc": "0, 1 or 2", "code": "SELECT ST_DIMENSION(POINT(1,1)) AS result;", "output": "+--------+\n| result |\n+--------+\n|      0 |\n+--------+" },
      { "name": "ST_ENVELOPE", "desc": "Bounding box", "code": "SELECT ST_ASTEXT(ST_ENVELOPE(ST_GEOMFROMTEXT('LINESTRING(0 0,2 3)'))) AS result;", "output": "+--------------------------------+\n| result                         |\n+--------------------------------+\n| POLYGON((0 0,2 0,2 3,0 3,0 0)) |\n+--------------------------------+" },
      { "name": "ST_GEOMETRYTYPE", "desc": "Type name", "code": "SELECT ST_GEOMETRYTYPE(POINT(1,1)) AS result;", "output": "+--------+\n| result |\n+--------+\n| POINT  |\n+--------+" },
      { "name": "ST_ISEMPTY", "desc": "Emptiness", "code": "SELECT ST_ISEMPTY(POINT(1,1)) AS result;", "output": "+--------+\n| result |\n+--------+\n|      0 |\n+--------+" },
      { "name": "ST_ISSIMPLE", "desc": "No self intersection", "code": "SELECT ST_ISSIMPLE(ST_GEOMFROMTEXT('LINESTRING(0 0,1 1)')) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "ST_ISVALID", "desc": "Validity", "code": "SELECT ST_ISVALID(POINT(1,1)) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "ST_STARTPOINT", "desc": "First point", "code": "SELECT ST_ASTEXT(ST_STARTPOINT(ST_GEOMFROMTEXT('LINESTRING(0 0,3 4)'))) AS result;", "output": "+------------+\n| result     |\n+------------+\n| POINT(0 0) |\n+------------+" },
      { "name": "ST_ENDPOINT", "desc": "Last point", "code": "SELECT ST_ASTEXT(ST_ENDPOINT(ST_GEOMFROMTEXT('LINESTRING(0 0,3 4)'))) AS result;", "output": "+------------+\n| result     |\n+------------+\n| POINT(3 4) |\n+------------+" },
      { "name": "ST_POINTN", "desc": "Nth point", "code": "SELECT ST_ASTEXT(ST_POINTN(ST_GEOMFROMTEXT('LINESTRING(0 0,3 4)'),2)) AS result;", "output": "+------------+\n| result     |\n+------------+\n| POINT(3 4) |\n+------------+" },
      { "name": "ST_NUMPOINTS", "desc": "Point count", "code": "SELECT ST_NUMPOINTS(ST_GEOMFROMTEXT('LINESTRING(0 0,3 4)')) AS result;", "output": "+--------+\n| result |\n+--------+\n|      2 |\n+--------+" },
      { "name": "ST_ISCLOSED", "desc": "Ring test", "code": "SELECT ST_ISCLOSED(ST_GEOMFROMTEXT('LINESTRING(0 0,3 4)')) AS result;", "output": "+--------+\n| result |\n+--------+\n|      0 |\n+--------+" },
      { "name": "ST_LENGTH", "desc": "Length", "code": "SELECT ST_LENGTH(ST_GEOMFROMTEXT('LINESTRING(0 0,3 4)')) AS result;", "output": "+--------+\n| result |\n+--------+\n|      5 |\n+--------+" },
      { "name": "ST_AREA", "desc": "Area", "code": "SELECT ST_AREA(ST_GEOMFROMTEXT('POLYGON((0 0,4 0,4 4,0 4,0 0))')) AS result;", "output": "+--------+\n| result |\n+--------+\n|     16 |\n+--------+" },
      { "name": "ST_CENTROID", "desc": "Centre", "code": "SELECT ST_ASTEXT(ST_CENTROID(ST_GEOMFROMTEXT('POLYGON((0 0,4 0,4 4,0 4,0 0))'))) AS result;", "output": "+------------+\n| result     |\n+------------+\n| POINT(2 2) |\n+------------+" },
      { "name": "ST_EXTERIORRING", "desc": "Outer ring", "code": "SELECT ST_ASTEXT(ST_EXTERIORRING(ST_GEOMFROMTEXT('POLYGON((0 0,1 0,1 1,0 0))'))) AS result;", "output": "+-----------------------------+\n| result                      |\n+-----------------------------+\n| LINESTRING(0 0,1 0,1 1,0 0) |\n+-----------------------------+" },
      { "name": "ST_NUMINTERIORRINGS", "desc": "Hole count", "code": "SELECT ST_NUMINTERIORRINGS(ST_GEOMFROMTEXT('POLYGON((0 0,1 0,1 1,0 0))')) AS result;", "output": "+--------+\n| result |\n+--------+\n|      0 |\n+--------+" },
      { "name": "ST_INTERIORRINGN", "desc": "Nth hole", "code": "SELECT ST_ASTEXT(ST_INTERIORRINGN(ST_GEOMFROMTEXT('POLYGON((0 0,9 0,9 9,0 9,0 0),(1 1,2 1,2 2,1 1))'),1)) AS result;", "output": "+-----------------------------+\n| result                      |\n+-----------------------------+\n| LINESTRING(1 1,2 1,2 2,1 1) |\n+-----------------------------+" },
      { "name": "ST_NUMGEOMETRIES", "desc": "Member count", "code": "SELECT ST_NUMGEOMETRIES(ST_GEOMFROMTEXT('MULTIPOINT(0 0,1 1)')) AS result;", "output": "+--------+\n| result |\n+--------+\n|      2 |\n+--------+" },
      { "name": "ST_GEOMETRYN", "desc": "Nth member", "code": "SELECT ST_ASTEXT(ST_GEOMETRYN(ST_GEOMFROMTEXT('MULTIPOINT(0 0,1 1)'),2)) AS result;", "output": "+------------+\n| result     |\n+------------+\n| POINT(1 1) |\n+------------+" }
    ] },
    { "name": "Spatial: relations and operations", "children": [
      { "name": "ST_CONTAINS", "desc": "A contains B", "code": "SELECT ST_CONTAINS(ST_GEOMFROMTEXT('POLYGON((0 0,4 0,4 4,0 4,0 0))'),POINT(1,1)) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "ST_WITHIN", "desc": "A inside B", "code": "SELECT ST_WITHIN(POINT(1,1),ST_GEOMFROMTEXT('POLYGON((0 0,4 0,4 4,0 4,0 0))')) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "ST_INTERSECTS", "desc": "Share any point", "code": "SELECT ST_INTERSECTS(POINT(1,1),POINT(1,1)) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "ST_DISJOINT", "desc": "Share none", "code": "SELECT ST_DISJOINT(POINT(1,1),POINT(2,2)) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "ST_EQUALS", "desc": "Same geometry", "code": "SELECT ST_EQUALS(POINT(1,1),POINT(1,1)) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "ST_TOUCHES", "desc": "Boundaries touch", "code": "SELECT ST_TOUCHES(ST_GEOMFROMTEXT('LINESTRING(0 0,1 1)'),POINT(0,0)) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "ST_CROSSES", "desc": "Lines cross", "code": "SELECT ST_CROSSES(ST_GEOMFROMTEXT('LINESTRING(0 0,2 2)'),ST_GEOMFROMTEXT('LINESTRING(0 2,2 0)')) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "ST_OVERLAPS", "desc": "Partial overlap", "code": "SELECT ST_OVERLAPS(ST_GEOMFROMTEXT('LINESTRING(0 0,2 0)'),ST_GEOMFROMTEXT('LINESTRING(1 0,3 0)')) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "ST_DISTANCE", "desc": "Distance", "code": "SELECT ST_DISTANCE(POINT(0,0),POINT(3,4)) AS result;", "output": "+--------+\n| result |\n+--------+\n|      5 |\n+--------+" },
      { "name": "ST_DISTANCE_SPHERE", "desc": "Metres on a sphere", "code": "SELECT ST_DISTANCE_SPHERE(POINT(77.59,12.97),POINT(72.88,19.08)) AS result;", "output": "+-------------------+\n| result            |\n+-------------------+\n| 845375.7339053527 |\n+-------------------+" },
      { "name": "ST_FRECHETDISTANCE", "desc": "Curve similarity", "code": "SELECT ST_FRECHETDISTANCE(ST_GEOMFROMTEXT('LINESTRING(0 0,0 5)'),ST_GEOMFROMTEXT('LINESTRING(1 0,1 5)')) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "ST_HAUSDORFFDISTANCE", "desc": "Set distance", "code": "SELECT ST_HAUSDORFFDISTANCE(ST_GEOMFROMTEXT('LINESTRING(0 0,0 5)'),ST_GEOMFROMTEXT('LINESTRING(1 0,1 5)')) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "ST_BUFFER", "desc": "Area around a geometry", "code": "SELECT ST_NUMPOINTS(ST_EXTERIORRING(ST_BUFFER(POINT(0,0),1))) AS result;", "output": "+--------+\n| result |\n+--------+\n|     33 |\n+--------+" },
      { "name": "ST_BUFFER_STRATEGY", "desc": "Buffer shape option", "code": "SELECT HEX(ST_BUFFER_STRATEGY('point_circle',8)) AS result;", "output": "+--------------------------+\n| result                   |\n+--------------------------+\n| 050000000000000000002040 |\n+--------------------------+" },
      { "name": "ST_CONVEXHULL", "desc": "Hull", "code": "SELECT ST_ASTEXT(ST_CONVEXHULL(ST_GEOMFROMTEXT('MULTIPOINT(0 0,2 0,1 1,0 2)'))) AS result;", "output": "+----------------------------+\n| result                     |\n+----------------------------+\n| POLYGON((0 0,2 0,0 2,0 0)) |\n+----------------------------+" },
      { "name": "ST_UNION", "desc": "Union", "code": "SELECT ST_ASTEXT(ST_UNION(POINT(1,1),POINT(2,2))) AS result;", "output": "+-------------------------+\n| result                  |\n+-------------------------+\n| MULTIPOINT((1 1),(2 2)) |\n+-------------------------+" },
      { "name": "ST_INTERSECTION", "desc": "Intersection", "code": "SELECT ST_ASTEXT(ST_INTERSECTION(ST_GEOMFROMTEXT('LINESTRING(0 0,2 2)'),ST_GEOMFROMTEXT('LINESTRING(0 2,2 0)'))) AS result;", "output": "+------------+\n| result     |\n+------------+\n| POINT(1 1) |\n+------------+" },
      { "name": "ST_DIFFERENCE", "desc": "Difference", "code": "SELECT ST_ASTEXT(ST_DIFFERENCE(ST_GEOMFROMTEXT('MULTIPOINT(0 0,1 1)'),POINT(0,0))) AS result;", "output": "+------------+\n| result     |\n+------------+\n| POINT(1 1) |\n+------------+" },
      { "name": "ST_SYMDIFFERENCE", "desc": "Symmetric difference", "code": "SELECT ST_ASTEXT(ST_SYMDIFFERENCE(POINT(1,1),POINT(2,2))) AS result;", "output": "+-------------------------+\n| result                  |\n+-------------------------+\n| MULTIPOINT((1 1),(2 2)) |\n+-------------------------+" },
      { "name": "ST_SIMPLIFY", "desc": "Fewer points", "code": "SELECT ST_ASTEXT(ST_SIMPLIFY(ST_GEOMFROMTEXT('LINESTRING(0 0,1 0.1,2 0)'),0.5)) AS result;", "output": "+---------------------+\n| result              |\n+---------------------+\n| LINESTRING(0 0,2 0) |\n+---------------------+" },
      { "name": "ST_TRANSFORM", "desc": "Change reference system", "code": "SELECT ST_ASTEXT(ST_TRANSFORM(ST_GEOMFROMTEXT('POINT(12.9 77.6)',4326),4230)) AS result;", "output": "+--------------------------------------------+\n| result                                     |\n+--------------------------------------------+\n| POINT(12.90053032329312 77.59920661325981) |\n+--------------------------------------------+" },
      { "name": "ST_VALIDATE", "desc": "NULL if invalid", "code": "SELECT ST_ASTEXT(ST_VALIDATE(POINT(1,1))) AS result;", "output": "+------------+\n| result     |\n+------------+\n| POINT(1 1) |\n+------------+" },
      { "name": "ST_LINEINTERPOLATEPOINT", "desc": "Point at a fraction", "code": "SELECT ST_ASTEXT(ST_LINEINTERPOLATEPOINT(ST_GEOMFROMTEXT('LINESTRING(0 0,10 0)'),0.5)) AS result;", "output": "+------------+\n| result     |\n+------------+\n| POINT(5 0) |\n+------------+" },
      { "name": "ST_LINEINTERPOLATEPOINTS", "desc": "Points at steps", "code": "SELECT ST_ASTEXT(ST_LINEINTERPOLATEPOINTS(ST_GEOMFROMTEXT('LINESTRING(0 0,10 0)'),0.5)) AS result;", "output": "+--------------------------+\n| result                   |\n+--------------------------+\n| MULTIPOINT((5 0),(10 0)) |\n+--------------------------+" },
      { "name": "ST_POINTATDISTANCE", "desc": "Point at a distance", "code": "SELECT ST_ASTEXT(ST_POINTATDISTANCE(ST_GEOMFROMTEXT('LINESTRING(0 0,10 0)'),3)) AS result;", "output": "+------------+\n| result     |\n+------------+\n| POINT(3 0) |\n+------------+" },
      { "name": "ST_COLLECT", "desc": "Aggregate into a collection", "code": "SELECT (SELECT ST_ASTEXT(ST_COLLECT(g)) FROM (SELECT POINT(1,1) AS g UNION ALL SELECT POINT(2,2)) t) AS result;", "output": "+-------------------------+\n| result                  |\n+-------------------------+\n| MULTIPOINT((1 1),(2 2)) |\n+-------------------------+" },
      { "name": "ST_GEOHASH", "desc": "Geohash", "code": "SELECT ST_GEOHASH(77.59,12.97,8) AS result;", "output": "+----------+\n| result   |\n+----------+\n| tdr1v957 |\n+----------+" },
      { "name": "ST_LATFROMGEOHASH", "desc": "Latitude from geohash", "code": "SELECT ST_LATFROMGEOHASH('tdr1v9qf') AS result;", "output": "+---------+\n| result  |\n+---------+\n| 12.9712 |\n+---------+" },
      { "name": "ST_LONGFROMGEOHASH", "desc": "Longitude from geohash", "code": "SELECT ST_LONGFROMGEOHASH('tdr1v9qf') AS result;", "output": "+--------+\n| result |\n+--------+\n| 77.595 |\n+--------+" },
      { "name": "ST_POINTFROMGEOHASH", "desc": "Point from geohash", "code": "SELECT ST_ASTEXT(ST_POINTFROMGEOHASH('tdr1v9qf',0)) AS result;", "output": "+-----------------------+\n| result                |\n+-----------------------+\n| POINT(77.595 12.9712) |\n+-----------------------+" },
      { "name": "ST_MAKEENVELOPE", "desc": "Rectangle from corners", "code": "SELECT ST_ASTEXT(ST_MAKEENVELOPE(POINT(0,0),POINT(2,3))) AS result;", "output": "+--------------------------------+\n| result                         |\n+--------------------------------+\n| POLYGON((0 0,2 0,2 3,0 3,0 0)) |\n+--------------------------------+" },
      { "name": "MBRCONTAINS", "desc": "Bounding box contains (uses SPATIAL index)", "code": "SELECT MBRCONTAINS(ST_GEOMFROMTEXT('POLYGON((0 0,4 0,4 4,0 4,0 0))'),POINT(1,1)) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "MBRCOVEREDBY", "desc": "Box covered by", "code": "SELECT MBRCOVEREDBY(POINT(1,1),POINT(1,1)) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "MBRCOVERS", "desc": "Box covers", "code": "SELECT MBRCOVERS(POINT(1,1),POINT(1,1)) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "MBRDISJOINT", "desc": "Boxes apart", "code": "SELECT MBRDISJOINT(POINT(1,1),POINT(2,2)) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "MBREQUALS", "desc": "Same box", "code": "SELECT MBREQUALS(POINT(1,1),POINT(1,1)) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "MBRINTERSECTS", "desc": "Boxes intersect", "code": "SELECT MBRINTERSECTS(POINT(1,1),POINT(1,1)) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "MBROVERLAPS", "desc": "Boxes overlap", "code": "SELECT MBROVERLAPS(POINT(1,1),POINT(2,2)) AS result;", "output": "+--------+\n| result |\n+--------+\n|      0 |\n+--------+" },
      { "name": "MBRTOUCHES", "desc": "Boxes touch", "code": "SELECT MBRTOUCHES(POINT(1,1),POINT(2,2)) AS result;", "output": "+--------+\n| result |\n+--------+\n|      0 |\n+--------+" },
      { "name": "MBRWITHIN", "desc": "Box within", "code": "SELECT MBRWITHIN(POINT(1,1),ST_GEOMFROMTEXT('POLYGON((0 0,4 0,4 4,0 4,0 0))')) AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" }
    ] },
    { "name": "XML functions", "children": [
      { "name": "ExtractValue", "desc": "Read text by XPath", "code": "SELECT ExtractValue('<a><b>x</b></a>','/a/b') AS result;", "output": "+--------+\n| result |\n+--------+\n| x      |\n+--------+" },
      { "name": "UpdateXML", "desc": "Replace a fragment by XPath", "code": "SELECT UpdateXML('<a><b>x</b></a>','/a/b','<b>y</b>') AS result;", "output": "+-----------------+\n| result          |\n+-----------------+\n| <a><b>y</b></a> |\n+-----------------+" }
    ] },
    { "name": "GTID and replication wait functions", "children": [
      { "name": "GTID_SUBSET", "desc": "1 if the first set is inside the second", "code": "SELECT GTID_SUBSET('3E11FA47-71CA-11E1-9E33-C80AA9429562:1-3','3E11FA47-71CA-11E1-9E33-C80AA9429562:1-9') AS result;", "output": "+--------+\n| result |\n+--------+\n|      1 |\n+--------+" },
      { "name": "GTID_SUBTRACT", "desc": "Transactions missing from the second set", "code": "SELECT GTID_SUBTRACT('3E11FA47-71CA-11E1-9E33-C80AA9429562:1-9','3E11FA47-71CA-11E1-9E33-C80AA9429562:1-3') AS result;", "output": "+------------------------------------------+\n| result                                   |\n+------------------------------------------+\n| 3e11fa47-71ca-11e1-9e33-c80aa9429562:4-9 |\n+------------------------------------------+" },
      { "name": "WAIT_FOR_EXECUTED_GTID_SET", "desc": "Block until the transactions are applied or the timeout passes. Needs GTID_MODE=ON.", "code": "SELECT WAIT_FOR_EXECUTED_GTID_SET('3E11FA47-71CA-11E1-9E33-C80AA9429562:1-3', 1);" },
      { "name": "SOURCE_POS_WAIT", "desc": "Replica waits for a source position; NULL if not replicating", "code": "SELECT SOURCE_POS_WAIT('binlog.000001',4,1) AS result;", "output": "+--------+\n| result |\n+--------+\n|   NULL |\n+--------+" }
    ] },
    { "name": "Aggregate functions", "children": [
      { "name": "COUNT", "desc": "COUNT(*) counts rows; COUNT(col) skips NULLs", "code": "SELECT COUNT(*) AS all_rows, COUNT(dept_id) AS with_dept, COUNT(DISTINCT dept_id) AS depts FROM emp;", "output": "+----------+-----------+-------+\n| all_rows | with_dept | depts |\n+----------+-----------+-------+\n|        8 |         7 |     3 |\n+----------+-----------+-------+" },
      { "name": "SUM / AVG / MIN / MAX", "desc": "Basic aggregates, NULLs ignored", "code": "SELECT dept_id, SUM(salary), AVG(salary), MIN(salary), MAX(salary) FROM emp GROUP BY dept_id;", "output": "+---------+-------------+-------------+-------------+-------------+\n| dept_id | SUM(salary) | AVG(salary) | MIN(salary) | MAX(salary) |\n+---------+-------------+-------------+-------------+-------------+\n|       1 |      300000 | 100000.0000 |       90000 |      120000 |\n|       2 |      135000 |  67500.0000 |       65000 |       70000 |\n|       3 |      175000 |  87500.0000 |       80000 |       95000 |\n|    NULL |       50000 |  50000.0000 |       50000 |       50000 |\n+---------+-------------+-------------+-------------+-------------+" },
      { "name": "STD / STDDEV / STDDEV_POP / STDDEV_SAMP", "desc": "Standard deviation", "code": "SELECT ROUND(STD(salary),1), ROUND(STDDEV(salary),1), ROUND(STDDEV_POP(salary),1), ROUND(STDDEV_SAMP(salary),1) FROM emp;", "output": "+----------------------+-------------------------+-----------------------------+------------------------------+\n| ROUND(STD(salary),1) | ROUND(STDDEV(salary),1) | ROUND(STDDEV_POP(salary),1) | ROUND(STDDEV_SAMP(salary),1) |\n+----------------------+-------------------------+-----------------------------+------------------------------+\n|                20000 |                   20000 |                       20000 |                      21380.9 |\n+----------------------+-------------------------+-----------------------------+------------------------------+" },
      { "name": "VARIANCE / VAR_POP / VAR_SAMP", "desc": "Variance", "code": "SELECT ROUND(VARIANCE(salary)) AS variance, ROUND(VAR_POP(salary)) AS var_pop, ROUND(VAR_SAMP(salary)) AS var_samp FROM emp;", "output": "+-----------+-----------+-----------+\n| variance  | var_pop   | var_samp  |\n+-----------+-----------+-----------+\n| 400000000 | 400000000 | 457142857 |\n+-----------+-----------+-----------+" },
      { "name": "BIT_AND / BIT_OR / BIT_XOR", "desc": "Bit aggregates", "code": "SELECT BIT_AND(id), BIT_OR(id), BIT_XOR(id) FROM emp;", "output": "+-------------+------------+-------------+\n| BIT_AND(id) | BIT_OR(id) | BIT_XOR(id) |\n+-------------+------------+-------------+\n|           0 |         15 |           8 |\n+-------------+------------+-------------+" },
      { "name": "GROUP_CONCAT", "desc": "Join values of a group", "code": "SELECT dept_id, GROUP_CONCAT(name ORDER BY salary DESC SEPARATOR ', ') AS names FROM emp GROUP BY dept_id;", "output": "+---------+-------------------+\n| dept_id | names             |\n+---------+-------------------+\n|    NULL | Hana              |\n|       1 | Asha, Chen, Bilal |\n|       2 | Dina, Eli         |\n|       3 | Gopal, Farah      |\n+---------+-------------------+" },
      { "name": "JSON_ARRAYAGG / JSON_OBJECTAGG", "desc": "Aggregate into JSON", "code": "SELECT dept_id, JSON_ARRAYAGG(name) AS names, JSON_OBJECTAGG(name, salary) AS pay FROM emp WHERE dept_id = 1 GROUP BY dept_id;", "output": "+---------+---------------------------+-------------------------------------------------+\n| dept_id | names                     | pay                                             |\n+---------+---------------------------+-------------------------------------------------+\n|       1 | [\"Asha\", \"Bilal\", \"Chen\"] | {\"Asha\": 120000, \"Chen\": 90000, \"Bilal\": 90000} |\n+---------+---------------------------+-------------------------------------------------+" },
      { "name": "WITH ROLLUP and GROUPING()", "desc": "Subtotals and a flag for subtotal rows", "code": "SELECT IF(GROUPING(dept_id), 'TOTAL', IFNULL(dept_id,'none')) AS dept, SUM(salary) FROM emp GROUP BY dept_id WITH ROLLUP;", "output": "+-------+-------------+\n| dept  | SUM(salary) |\n+-------+-------------+\n| none  |       50000 |\n| 1     |      300000 |\n| 2     |      135000 |\n| 3     |      175000 |\n| TOTAL |      660000 |\n+-------+-------------+" }
    ] },
    { "name": "Window functions", "children": [
      { "name": "ROW_NUMBER / RANK / DENSE_RANK", "desc": "Compare how ties are numbered", "code": "SELECT name, salary, ROW_NUMBER() OVER w AS rn, RANK() OVER w AS rk, DENSE_RANK() OVER w AS drk FROM emp WINDOW w AS (ORDER BY salary DESC);", "output": "+-------+--------+----+----+-----+\n| name  | salary | rn | rk | drk |\n+-------+--------+----+----+-----+\n| Asha  | 120000 |  1 |  1 |   1 |\n| Gopal |  95000 |  2 |  2 |   2 |\n| Bilal |  90000 |  3 |  3 |   3 |\n| Chen  |  90000 |  4 |  3 |   3 |\n| Farah |  80000 |  5 |  5 |   4 |\n| Dina  |  70000 |  6 |  6 |   5 |\n| Eli   |  65000 |  7 |  7 |   6 |\n| Hana  |  50000 |  8 |  8 |   7 |\n+-------+--------+----+----+-----+" },
      { "name": "NTILE", "desc": "Split into buckets", "code": "SELECT name, NTILE(4) OVER (ORDER BY salary) AS quartile FROM emp;", "output": "+-------+----------+\n| name  | quartile |\n+-------+----------+\n| Hana  |        1 |\n| Eli   |        1 |\n| Dina  |        2 |\n| Farah |        2 |\n| Bilal |        3 |\n| Chen  |        3 |\n| Gopal |        4 |\n| Asha  |        4 |\n+-------+----------+" },
      { "name": "PERCENT_RANK / CUME_DIST", "desc": "Relative position", "code": "SELECT name, salary, ROUND(PERCENT_RANK() OVER w,2) AS pr, ROUND(CUME_DIST() OVER w,2) AS cd FROM emp WINDOW w AS (ORDER BY salary);", "output": "+-------+--------+------+------+\n| name  | salary | pr   | cd   |\n+-------+--------+------+------+\n| Hana  |  50000 |    0 | 0.12 |\n| Eli   |  65000 | 0.14 | 0.25 |\n| Dina  |  70000 | 0.29 | 0.38 |\n| Farah |  80000 | 0.43 |  0.5 |\n| Bilal |  90000 | 0.57 | 0.75 |\n| Chen  |  90000 | 0.57 | 0.75 |\n| Gopal |  95000 | 0.86 | 0.88 |\n| Asha  | 120000 |    1 |    1 |\n+-------+--------+------+------+" },
      { "name": "LAG / LEAD", "desc": "Previous and next row", "code": "SELECT order_id, amount, LAG(amount,1,0) OVER w AS prev, LEAD(amount) OVER w AS next FROM orders WINDOW w AS (ORDER BY order_id);", "output": "+----------+--------+------+------+\n| order_id | amount | prev | next |\n+----------+--------+------+------+\n|        1 |    100 |    0 |  300 |\n|        2 |    300 |  100 |  250 |\n|        3 |    250 |  300 |  400 |\n|        4 |    400 |  250 |   50 |\n|        5 |     50 |  400 |  500 |\n|        6 |    500 |   50 |  150 |\n|        7 |    150 |  500 | NULL |\n+----------+--------+------+------+" },
      { "name": "FIRST_VALUE / LAST_VALUE / NTH_VALUE", "desc": "LAST_VALUE needs a full frame to be useful", "code": "SELECT name, FIRST_VALUE(name) OVER w AS top, LAST_VALUE(name) OVER w AS bottom, NTH_VALUE(name,2) OVER w AS second FROM emp\nWINDOW w AS (ORDER BY salary DESC, id ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING);", "output": "+-------+------+--------+--------+\n| name  | top  | bottom | second |\n+-------+------+--------+--------+\n| Asha  | Asha | Hana   | Gopal  |\n| Gopal | Asha | Hana   | Gopal  |\n| Bilal | Asha | Hana   | Gopal  |\n| Chen  | Asha | Hana   | Gopal  |\n| Farah | Asha | Hana   | Gopal  |\n| Dina  | Asha | Hana   | Gopal  |\n| Eli   | Asha | Hana   | Gopal  |\n| Hana  | Asha | Hana   | Gopal  |\n+-------+------+--------+--------+" },
      { "name": "Aggregate as window", "desc": "Running total and moving average", "code": "SELECT order_id, amount, SUM(amount) OVER (ORDER BY order_id) AS running, AVG(amount) OVER (ORDER BY order_id ROWS 2 PRECEDING) AS moving FROM orders;", "output": "+----------+--------+---------+----------+\n| order_id | amount | running | moving   |\n+----------+--------+---------+----------+\n|        1 |    100 |     100 | 100.0000 |\n|        2 |    300 |     400 | 200.0000 |\n|        3 |    250 |     650 | 216.6667 |\n|        4 |    400 |    1050 | 316.6667 |\n|        5 |     50 |    1100 | 233.3333 |\n|        6 |    500 |    1600 | 316.6667 |\n|        7 |    150 |    1750 | 233.3333 |\n+----------+--------+---------+----------+" },
      { "name": "RANGE frame with interval", "desc": "Sum over the previous 30 days", "code": "SELECT order_date, amount, SUM(amount) OVER (ORDER BY order_date RANGE INTERVAL 30 DAY PRECEDING) AS last_30d FROM orders;", "output": "+------------+--------+----------+\n| order_date | amount | last_30d |\n+------------+--------+----------+\n| 2024-01-05 |    100 |      100 |\n| 2024-01-20 |    300 |      400 |\n| 2024-02-11 |    250 |      550 |\n| 2024-02-15 |    400 |      950 |\n| 2024-03-02 |     50 |      700 |\n| 2024-03-28 |    500 |      550 |\n| 2024-05-09 |    150 |      150 |\n+------------+--------+----------+" }
    ] },
    { "name": "Table functions and search", "children": [
      { "name": "JSON_TABLE", "desc": "Turn JSON into rows", "code": "SELECT * FROM JSON_TABLE('[{\"sku\":\"A\",\"qty\":2},{\"sku\":\"B\",\"qty\":5}]', '$[*]' COLUMNS (n FOR ORDINALITY, sku VARCHAR(5) PATH '$.sku', qty INT PATH '$.qty')) t;", "output": "+------+------+------+\n| n    | sku  | qty  |\n+------+------+------+\n|    1 | A    |    2 |\n|    2 | B    |    5 |\n+------+------+------+" },
      { "name": "MATCH ... AGAINST", "desc": "Full-text search needs a FULLTEXT index", "code": "CREATE TABLE doc (id INT PRIMARY KEY AUTO_INCREMENT, body TEXT, FULLTEXT(body)); INSERT INTO doc(body) VALUES ('mysql index tuning'),('spark shuffle tuning'),('cooking rice');\nSELECT id, body FROM doc WHERE MATCH(body) AGAINST ('+tuning -spark' IN BOOLEAN MODE);", "output": "+----+--------------------+\n| id | body               |\n+----+--------------------+\n|  1 | mysql index tuning |\n+----+--------------------+" },
      { "name": "VALUES statement and DEFAULT()", "desc": "Row constructor and column default", "code": "CREATE TABLE d (id INT DEFAULT 7); INSERT INTO d VALUES (); SELECT DEFAULT(id), id FROM d;\nVALUES ROW(1,'a'), ROW(2,'b');", "output": "+-------------+------+\n| DEFAULT(id) | id   |\n+-------------+------+\n|           7 |    7 |\n+-------------+------+\n+----------+----------+\n| column_0 | column_1 |\n+----------+----------+\n|        1 | a        |\n|        2 | b        |\n+----------+----------+" }
    ] }
  ] },
  { "name": "Interview Questions & Answers", "desc": "Answer first, then press Show answer.", "children": [
    { "name": "Fundamentals", "children": [
      { "name": "DELETE vs TRUNCATE vs DROP?", "desc": "DELETE removes chosen rows, is logged per row and can be rolled back. TRUNCATE empties the table, is DDL, commits implicitly and resets AUTO_INCREMENT. DROP removes the table.", "qa": true, "code": "DELETE FROM t WHERE id = 1;\nTRUNCATE TABLE t;\nDROP TABLE t;" },
      { "name": "WHERE vs HAVING?", "desc": "WHERE filters rows before grouping; HAVING filters groups and can use aggregates.", "qa": true, "code": "SELECT dept_id, COUNT(*) FROM emp WHERE salary > 60000 GROUP BY dept_id HAVING COUNT(*) > 1;", "output": "MySQL 8.0\n+---------+----------+\n| dept_id | COUNT(*) |\n+---------+----------+\n|       1 |        3 |\n|       2 |        2 |\n|       3 |        2 |\n+---------+----------+" },
      { "name": "Logical order of a SELECT?", "desc": "FROM and JOIN, WHERE, GROUP BY, HAVING, window functions, SELECT, DISTINCT, ORDER BY, LIMIT.", "qa": true },
      { "name": "UNION vs UNION ALL?", "desc": "UNION removes duplicates and pays for it; UNION ALL keeps all rows.", "qa": true },
      { "name": "CHAR vs VARCHAR vs TEXT?", "desc": "CHAR is fixed length, VARCHAR variable with a length limit, TEXT is for large strings, stored off-page when big and indexable only by prefix.", "qa": true },
      { "name": "DATETIME vs TIMESTAMP?", "desc": "TIMESTAMP is converted between the session time zone and UTC and has a smaller range. DATETIME stores what you give it.", "qa": true },
      { "name": "How does NULL behave?", "desc": "Comparisons with NULL are unknown. Use IS NULL or the null-safe operator <=>. COUNT(column) skips NULLs.", "qa": true, "code": "SELECT NULL = NULL, NULL <=> NULL, NULL IS NULL;", "output": "MySQL 8.0\n+-------------+---------------+--------------+\n| NULL = NULL | NULL <=> NULL | NULL IS NULL |\n+-------------+---------------+--------------+\n|        NULL |             1 |            1 |\n+-------------+---------------+--------------+" },
      { "name": "Primary key vs unique key?", "desc": "Primary key: one per table, NOT NULL, and it is InnoDB's clustered index. Unique keys: many allowed, and they accept multiple NULLs.", "qa": true },
      { "name": "Normal forms?", "desc": "1NF atomic values; 2NF no partial dependency on part of a key; 3NF no transitive dependency; BCNF every determinant is a candidate key.", "qa": true }
    ] },
    { "name": "Indexes and performance", "children": [
      { "name": "What is a clustered index?", "desc": "InnoDB stores the whole row in the primary key B+tree. Secondary indexes hold the primary key, so a lookup may take two steps.", "qa": true },
      { "name": "What is a covering index?", "desc": "An index that contains every column the query needs, so the table is not read. EXPLAIN shows Using index.", "qa": true, "code": "CREATE INDEX ix_cov ON emp (dept_id, salary);\nEXPLAIN SELECT dept_id, salary FROM emp WHERE dept_id = 1;", "output": "MySQL 8.0\n+----+-------------+-------+------------+------+---------------+--------+---------+-------+------+----------+-------------+\n| id | select_type | table | partitions | type | possible_keys | key    | key_len | ref   | rows | filtered | Extra       |\n+----+-------------+-------+------------+------+---------------+--------+---------+-------+------+----------+-------------+\n|  1 | SIMPLE      | emp   | NULL       | ref  | ix_cov        | ix_cov | 5       | const |    3 |   100.00 | Using index |\n+----+-------------+-------+------------+------+---------------+--------+---------+-------+------+----------+-------------+" },
      { "name": "Leftmost prefix rule?", "desc": "An index on (a,b,c) helps predicates on a, then a,b, then a,b,c. Skip scan can sometimes help without a, but do not design around it.", "qa": true },
      { "name": "When is an index not used?", "desc": "Function on the column, leading wildcard, implicit type conversion, low selectivity, or a missing leftmost column.", "qa": true, "code": "-- slow:  WHERE YEAR(hired) = 2021\n-- fast:  WHERE hired >= '2021-01-01' AND hired < '2022-01-01'" },
      { "name": "How do you read EXPLAIN?", "desc": "Look at type (const, ref, range are good; ALL is a full scan), key, rows, filtered and Extra (filesort, temporary). EXPLAIN ANALYZE runs the query and shows real timings.", "qa": true, "code": "EXPLAIN ANALYZE SELECT * FROM emp WHERE salary > 80000;", "output": "MySQL 8.0\n+----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+\n| EXPLAIN                                                                                                                                                                                      |\n+----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+\n| -> Filter: (emp.salary > 80000)  (cost=1.05 rows=2.67) (actual time=0.0117..0.0145 rows=4 loops=1)\n    -> Table scan on emp  (cost=1.05 rows=8) (actual time=0.0105..0.0126 rows=8 loops=1)\n |\n+----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+" },
      { "name": "How do you find slow queries?", "desc": "Slow query log, then Performance Schema or sys views, then EXPLAIN.", "qa": true, "code": "SET GLOBAL slow_query_log = ON;\nSET GLOBAL long_query_time = 1;\nSELECT * FROM sys.statement_analysis LIMIT 5;", "output": "MySQL 8.0\n+-------------------------------------------------------------------+------+-----------+------------+-----------+------------+---------------+-------------+-------------+--------------+-------------+-----------+---------------+---------------+-------------------+---------------+-------------------+------------+-----------------+-------------+-------------------+-----------------------+------------------+------------------------------------------------------------------+----------------------------+----------------------------+\n| query                                                             | db   | full_scan | exec_count | err_count | warn_count | total_latency | max_latency | avg_latency | lock_latency | cpu_latency | rows_sent | rows_sent_avg | rows_examined | rows_examined_avg | rows_affected | rows_affected_avg | tmp_tables | tmp_disk_tables | rows_sorted | sort_merge_passes | max_controlled_memory | max_total_memory | digest                                                           | first_seen                 | last_seen                  |\n+-------------------------------------------------------------------+------+-----------+------------+-----------+------------+---------------+-------------+-------------+--------------+-------------+-----------+---------------+---------------+-------------------+---------------+-------------------+------------+-----------------+-------------+-------------------+-----------------------+------------------+------------------------------------------------------------------+----------------------------+----------------------------+\n| DROP SCHEMA IF EXISTS `prep`                                      | NULL |           |          6 |         0 |          1 | 40.11 ms      | 10.05 ms    | 6.69 ms     | 102.00 us    |   0 ps      |         0 |             0 |             0 |                 0 |            20 |                 3 |          0 |               0 |           0 |                 0 | 30.09 KiB             | 394.73 KiB       | 9df79b176ff62e1acc757bd29db556f8d0f8dbe68c7ef9129b7ae8fa46658f2b | 2026-12-28 11:56:03.695182 | 2026-12-28 11:57:00.764487 |\n| CREATE TABLE `dept` ( `dept_id ... Y , `dname` VARCHARACTER (?) ) | prep |           |          6 |         0 |          0 | 23.86 ms      | 4.90 ms     | 3.98 ms     | 55.00 us     |   0 ps      |         0 |             0 |             0 |                 0 |             0 |                 0 |          0 |               0 |           0 |                 0 | 45.09 KiB             | 504.50 KiB       | 3cb6132ca7fd72f4a5fd170aca2fbc30ed6f5bce1e3eaac9b3171a7931de07e8 | 2026-12-28 11:56:03.701412 | 2026-12-28 11:57:00.768938 |\n| CREATE TABLE `emp` ( `id` INTE ... lary` INTEGER , `hired` DATE ) | prep |           |          6 |         0 |          0 | 23.56 ms      | 5.10 ms     | 3.93 ms     | 45.00 us     |   0 ps      |         0 |             0 |             0 |                 0 |             0 |                 0 |          0 |               0 |           0 |                 0 | 38.14 KiB             | 531.32 KiB       | dd66bcda1a23cc4c89bd653c23b65af8bebb01d2c8c05bebeeb7f61d3fbe05ae | 2026-12-28 11:56:03.704946 | 2026-12-28 11:57:00.774094 |\n| CREATE TABLE `orders` ( `order ... ate` DATE , `amount` INTEGER ) | prep |           |          6 |         0 |          0 | 21.38 ms      | 4.15 ms     | 3.56 ms     | 45.00 us     |   0 ps      |         0 |             0 |             0 |                 0 |             0 |                 0 |          0 |               0 |           0 |                 0 | 45.09 KiB             | 546.15 KiB       | 7fd64be4913ac7ff682bf66cb0309fb191c0c7305cb115c49f18e2d3ddc945b4 | 2026-12-28 11:56:03.708425 | 2026-12-28 11:57:00.777634 |\n| CREATE TABLE `logins` ( `user_id` INTEGER , `login_date` DATE )   | prep |           |          6 |         0 |          0 | 19.09 ms      | 3.34 ms     | 3.18 ms     | 43.00 us     |   0 ps      |         0 |             0 |             0 |                 0 |             0 |                 0 |          0 |               0 |           0 |                 0 | 20.09 KiB             | 516.14 KiB       | e8fed3e7ee51fb49c31a6b1c831a0b188c9555cbea32eeedaf8823578fa84220 | 2026-12-28 11:56:03.711579 | 2026-12-28 11:57:00.780875 |\n+-------------------------------------------------------------------+------+-----------+------------+-----------+------------+---------------+-------------+-------------+--------------+-------------+-----------+---------------+---------------+-------------------+---------------+-------------------+------------+-----------------+-------------+-------------------+-----------------------+------------------+------------------------------------------------------------------+----------------------------+----------------------------+" },
      { "name": "How do you paginate a large table?", "desc": "OFFSET reads and discards rows. Keyset pagination seeks directly.", "qa": true, "code": "SELECT * FROM orders WHERE order_id > 100 ORDER BY order_id LIMIT 20;" }
    ] },
    { "name": "Transactions and concurrency", "children": [
      { "name": "What is ACID?", "desc": "Atomicity (undo log), Consistency (constraints), Isolation (locks and MVCC), Durability (redo log).", "qa": true },
      { "name": "Isolation levels?", "desc": "READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ (InnoDB default), SERIALIZABLE. They trade dirty, non-repeatable and phantom reads against concurrency.", "qa": true, "code": "SELECT @@transaction_isolation;\nSET SESSION TRANSACTION ISOLATION LEVEL READ COMMITTED;", "output": "MySQL 8.0\n+-------------------------+\n| @@transaction_isolation |\n+-------------------------+\n| REPEATABLE-READ         |\n+-------------------------+" },
      { "name": "What is MVCC?", "desc": "Readers see a snapshot rebuilt from undo records, so plain SELECTs do not block writers.", "qa": true },
      { "name": "Gap and next-key locks?", "desc": "Under REPEATABLE READ, locking reads lock index records and the gaps before them, which stops phantom inserts.", "qa": true, "code": "SELECT * FROM orders WHERE amount BETWEEN 100 AND 300 FOR UPDATE;", "output": "MySQL 8.0\n+----------+------+------------+--------+\n| order_id | cust | order_date | amount |\n+----------+------+------------+--------+\n|        1 | A    | 2024-01-05 |    100 |\n|        2 | B    | 2024-01-20 |    300 |\n|        3 | A    | 2024-02-11 |    250 |\n|        7 | C    | 2024-05-09 |    150 |\n+----------+------+------------+--------+" },
      { "name": "What causes deadlocks and how do you handle them?", "desc": "Transactions lock the same rows in different orders. InnoDB rolls one back; retry it, keep transactions short, lock in a consistent order and index the WHERE columns.", "qa": true, "code": "SHOW ENGINE INNODB STATUS;" },
      { "name": "FOR UPDATE, FOR SHARE, SKIP LOCKED?", "desc": "Exclusive lock, shared lock, and skipping locked rows, which suits job queues.", "qa": true, "code": "SELECT * FROM jobs WHERE state = 'new' ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED;" }
    ] },
    { "name": "Design and operations", "children": [
      { "name": "Stored procedure vs function?", "desc": "A function returns one value and is used inside queries. A procedure is CALLed, can return result sets and OUT parameters, and may control transactions.", "qa": true },
      { "name": "View vs materialised view?", "desc": "A MySQL view stores only the query. MySQL has no native materialised view; emulate one with a summary table refreshed by a job or triggers.", "qa": true },
      { "name": "CTE vs subquery vs temporary table?", "desc": "A CTE is named and can recurse; a temporary table is materialised, can be indexed and reused across statements in a session.", "qa": true },
      { "name": "Partitioning vs sharding?", "desc": "Partitioning splits a table inside one server; sharding spreads data over servers.", "qa": true, "code": "CREATE TABLE logs (id INT, d DATE) PARTITION BY RANGE (YEAR(d)) (PARTITION p25 VALUES LESS THAN (2026), PARTITION pmax VALUES LESS THAN MAXVALUE);" },
      { "name": "How does replication work?", "desc": "The source writes the binary log; a replica copies it to its relay log and applies it. It is asynchronous by default; semi-sync and Group Replication give stronger guarantees.", "qa": true, "code": "SHOW REPLICA STATUS\\G" },
      { "name": "How do you prevent SQL injection?", "desc": "Parameterised statements and least-privilege accounts. Never build SQL by concatenating input.", "qa": true, "code": "PREPARE s FROM 'SELECT * FROM emp WHERE id = ?'; SET @id = 1; EXECUTE s USING @id;", "output": "MySQL 8.0\n+----+------+---------+------------+--------+------------+\n| id | name | dept_id | manager_id | salary | hired      |\n+----+------+---------+------------+--------+------------+\n|  1 | Asha |       1 |       NULL | 120000 | 2020-01-10 |\n+----+------+---------+------------+--------+------------+" },
      { "name": "How do you upsert?", "desc": "ON DUPLICATE KEY UPDATE with a row alias. REPLACE deletes and reinserts, which fires delete triggers and cascades.", "qa": true, "code": "INSERT INTO dept (dept_id, dname) VALUES (1,'IT') AS n ON DUPLICATE KEY UPDATE dname = n.dname;" },
      { "name": "How do you back up a database?", "desc": "Logical backups with mysqldump or MySQL Shell dump, physical backups with Enterprise Backup or XtraBackup, plus binary logs for point-in-time recovery.", "qa": true, "code": "mysqldump --single-transaction --routines --triggers mydb > mydb.sql" }
    ] }
  ] },
  { "name": "Interview Coding Problems (SQL + PySpark)", "desc": "Answer each one aloud, then press Show answer. Both solutions returned the same rows on MySQL 8.0.46 and Spark 4.3.0.", "children": [
    { "name": "Practice tables (run this first)", "desc": "Creates the emp, dept, orders and logins tables. It drops and recreates a database called prep.", "code": "DROP DATABASE IF EXISTS prep; CREATE DATABASE prep; USE prep;\nCREATE TABLE dept (dept_id INT PRIMARY KEY, dname VARCHAR(20));\nCREATE TABLE emp (id INT PRIMARY KEY, name VARCHAR(20), dept_id INT, manager_id INT, salary INT, hired DATE);\nCREATE TABLE orders (order_id INT PRIMARY KEY, cust VARCHAR(10), order_date DATE, amount INT);\nCREATE TABLE logins (user_id INT, login_date DATE);\nINSERT INTO dept VALUES (1,'IT'),(2,'HR'),(3,'Sales'),(4,'Legal');\nINSERT INTO emp VALUES (1,'Asha',1,NULL,120000,'2020-01-10'),(2,'Bilal',1,1,90000,'2021-03-15'),\n (3,'Chen',1,1,90000,'2022-07-01'),(4,'Dina',2,1,70000,'2019-11-20'),(5,'Eli',2,4,65000,'2023-02-05'),\n (6,'Farah',3,1,80000,'2021-09-30'),(7,'Gopal',3,6,95000,'2024-01-08'),(8,'Hana',NULL,6,50000,'2024-05-19');\nINSERT INTO orders VALUES (1,'A','2024-01-05',100),(2,'B','2024-01-20',300),(3,'A','2024-02-11',250),\n (4,'C','2024-02-15',400),(5,'A','2024-03-02',50),(6,'B','2024-03-28',500),(7,'C','2024-05-09',150);\nINSERT INTO logins VALUES (1,'2024-01-01'),(1,'2024-01-02'),(1,'2024-01-03'),(1,'2024-01-05'),\n (2,'2024-01-02'),(2,'2024-01-04'),(2,'2024-01-05'),(1,'2024-01-02');" },
    { "name": "Practice DataFrames (PySpark)", "desc": "Run this first: the examples below use these DataFrames.", "code": "from pyspark.sql import functions as F, Window\n\ndept = spark.createDataFrame([(1,\"IT\"),(2,\"HR\"),(3,\"Sales\"),(4,\"Legal\")], \"dept_id int, dname string\")\nemp = spark.createDataFrame([(1,\"Asha\",1,None,120000,\"2020-01-10\"),(2,\"Bilal\",1,1,90000,\"2021-03-15\"),\n (3,\"Chen\",1,1,90000,\"2022-07-01\"),(4,\"Dina\",2,1,70000,\"2019-11-20\"),(5,\"Eli\",2,4,65000,\"2023-02-05\"),\n (6,\"Farah\",3,1,80000,\"2021-09-30\"),(7,\"Gopal\",3,6,95000,\"2024-01-08\"),(8,\"Hana\",None,6,50000,\"2024-05-19\")],\n \"id int, name string, dept_id int, manager_id int, salary int, hired string\").withColumn(\"hired\", F.to_date(\"hired\"))\norders = spark.createDataFrame([(1,\"A\",\"2024-01-05\",100),(2,\"B\",\"2024-01-20\",300),(3,\"A\",\"2024-02-11\",250),\n (4,\"C\",\"2024-02-15\",400),(5,\"A\",\"2024-03-02\",50),(6,\"B\",\"2024-03-28\",500),(7,\"C\",\"2024-05-09\",150)],\n \"order_id int, cust string, order_date string, amount int\").withColumn(\"order_date\", F.to_date(\"order_date\"))\nlogins = spark.createDataFrame([(1,\"2024-01-01\"),(1,\"2024-01-02\"),(1,\"2024-01-03\"),(1,\"2024-01-05\"),\n (2,\"2024-01-02\"),(2,\"2024-01-04\"),(2,\"2024-01-05\"),(1,\"2024-01-02\")],\n \"user_id int, login_date string\").withColumn(\"login_date\", F.to_date(\"login_date\"))" },
    { "name": "Second highest salary", "desc": "DENSE_RANK handles ties; MAX below MAX is the classic alternative. Returns no row (not an error) if there is only one salary.", "qa": true, "code": "-- MySQL\nSELECT DISTINCT salary FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS r FROM emp) t WHERE r = 2;\n\n# PySpark\nw = Window.orderBy(F.desc(\"salary\"))\nans = emp.withColumn(\"r\", F.dense_rank().over(w)).filter(\"r = 2\").select(\"salary\").distinct()\nans.show()", "output": "MySQL 8.0\n+--------+\n| salary |\n+--------+\n|  95000 |\n+--------+\n\nSpark 4.3\n+------+\n|salary|\n+------+\n| 95000|\n+------+" },
    { "name": "Top 2 salaries per department", "desc": "Window with PARTITION BY. Ask the interviewer how ties should count: that decides ROW_NUMBER, RANK or DENSE_RANK.", "qa": true, "code": "-- MySQL\nSELECT dname, name, salary FROM (SELECT d.dname, e.name, e.salary, DENSE_RANK() OVER (PARTITION BY e.dept_id ORDER BY e.salary DESC) AS r\n  FROM emp e JOIN dept d ON d.dept_id = e.dept_id) t WHERE r <= 2 ORDER BY dname, salary DESC, name;\n\n# PySpark\nw = Window.partitionBy(\"dept_id\").orderBy(F.desc(\"salary\"))\nans = (emp.join(dept, \"dept_id\").withColumn(\"r\", F.dense_rank().over(w)).filter(\"r <= 2\")\n       .select(\"dname\",\"name\",\"salary\").orderBy(\"dname\", F.desc(\"salary\"), \"name\"))\nans.show()", "output": "MySQL 8.0\n+-------+-------+--------+\n| dname | name  | salary |\n+-------+-------+--------+\n| HR    | Dina  |  70000 |\n| HR    | Eli   |  65000 |\n| IT    | Asha  | 120000 |\n| IT    | Bilal |  90000 |\n| IT    | Chen  |  90000 |\n| Sales | Gopal |  95000 |\n| Sales | Farah |  80000 |\n+-------+-------+--------+\n\nSpark 4.3\n+-----+-----+------+\n|dname| name|salary|\n+-----+-----+------+\n|   HR| Dina| 70000|\n|   HR|  Eli| 65000|\n|   IT| Asha|120000|\n|   IT|Bilal| 90000|\n|   IT| Chen| 90000|\n|Sales|Gopal| 95000|\n|Sales|Farah| 80000|\n+-----+-----+------+" },
    { "name": "Employees earning more than their manager", "desc": "Self join.", "qa": true, "code": "-- MySQL\nSELECT e.name, e.salary, m.name AS manager, m.salary AS manager_salary FROM emp e JOIN emp m ON m.id = e.manager_id WHERE e.salary > m.salary ORDER BY e.name;\n\n# PySpark\nans = (emp.alias(\"e\").join(emp.alias(\"m\"), F.col(\"e.manager_id\") == F.col(\"m.id\"))\n       .filter(\"e.salary > m.salary\")\n       .select(\"e.name\",\"e.salary\", F.col(\"m.name\").alias(\"manager\"), F.col(\"m.salary\").alias(\"manager_salary\")).orderBy(\"name\"))\nans.show()", "output": "MySQL 8.0\n+-------+--------+---------+----------------+\n| name  | salary | manager | manager_salary |\n+-------+--------+---------+----------------+\n| Gopal |  95000 | Farah   |          80000 |\n+-------+--------+---------+----------------+\n\nSpark 4.3\n+-----+------+-------+--------------+\n| name|salary|manager|manager_salary|\n+-----+------+-------+--------------+\n|Gopal| 95000|  Farah|         80000|\n+-----+------+-------+--------------+" },
    { "name": "Departments with no employees", "desc": "Anti join. NOT IN breaks if the subquery returns a NULL; NOT EXISTS does not.", "qa": true, "code": "-- MySQL\nSELECT d.dname FROM dept d WHERE NOT EXISTS (SELECT 1 FROM emp e WHERE e.dept_id = d.dept_id);\n\n# PySpark\nans = dept.join(emp, \"dept_id\", \"left_anti\").select(\"dname\")\nans.show()", "output": "MySQL 8.0\n+-------+\n| dname |\n+-------+\n| Legal |\n+-------+\n\nSpark 4.3\n+-----+\n|dname|\n+-----+\n|Legal|\n+-----+" },
    { "name": "Find duplicate salaries", "desc": "GROUP BY with HAVING.", "qa": true, "code": "-- MySQL\nSELECT salary, COUNT(*) AS n FROM emp GROUP BY salary HAVING COUNT(*) > 1;\n\n# PySpark\nans = emp.groupBy(\"salary\").agg(F.count(\"*\").alias(\"n\")).filter(\"n > 1\")\nans.show()", "output": "MySQL 8.0\n+--------+---+\n| salary | n |\n+--------+---+\n|  90000 | 2 |\n+--------+---+\n\nSpark 4.3\n+------+---+\n|salary|  n|\n+------+---+\n| 90000|  2|\n+------+---+" },
    { "name": "Delete duplicates, keep one row", "desc": "Number the copies and keep number 1. In SQL the same CTE drives a DELETE; in Spark you write the kept rows.", "qa": true, "code": "-- MySQL\nWITH x AS (SELECT user_id, login_date, ROW_NUMBER() OVER (PARTITION BY user_id, login_date ORDER BY login_date) AS rn FROM logins)\nSELECT user_id, login_date FROM x WHERE rn = 1 ORDER BY user_id, login_date;\n\n# PySpark\nans = logins.dropDuplicates([\"user_id\",\"login_date\"]).orderBy(\"user_id\",\"login_date\")\nans.show()", "output": "MySQL 8.0\n+---------+------------+\n| user_id | login_date |\n+---------+------------+\n|       1 | 2024-01-01 |\n|       1 | 2024-01-02 |\n|       1 | 2024-01-03 |\n|       1 | 2024-01-05 |\n|       2 | 2024-01-02 |\n|       2 | 2024-01-04 |\n|       2 | 2024-01-05 |\n+---------+------------+\n\nSpark 4.3\n+-------+----------+\n|user_id|login_date|\n+-------+----------+\n|      1|2024-01-01|\n|      1|2024-01-02|\n|      1|2024-01-03|\n|      1|2024-01-05|\n|      2|2024-01-02|\n|      2|2024-01-04|\n|      2|2024-01-05|\n+-------+----------+" },
    { "name": "Running total per customer", "desc": "Frame ROWS UNBOUNDED PRECEDING. The default frame is RANGE, which lumps ties together.", "qa": true, "code": "-- MySQL\nSELECT cust, order_date, amount, SUM(amount) OVER (PARTITION BY cust ORDER BY order_date ROWS UNBOUNDED PRECEDING) AS running FROM orders ORDER BY cust, order_date;\n\n# PySpark\nw = Window.partitionBy(\"cust\").orderBy(\"order_date\").rowsBetween(Window.unboundedPreceding, 0)\nans = orders.select(\"cust\",\"order_date\",\"amount\", F.sum(\"amount\").over(w).alias(\"running\")).orderBy(\"cust\",\"order_date\")\nans.show()", "output": "MySQL 8.0\n+------+------------+--------+---------+\n| cust | order_date | amount | running |\n+------+------------+--------+---------+\n| A    | 2024-01-05 |    100 |     100 |\n| A    | 2024-02-11 |    250 |     350 |\n| A    | 2024-03-02 |     50 |     400 |\n| B    | 2024-01-20 |    300 |     300 |\n| B    | 2024-03-28 |    500 |     800 |\n| C    | 2024-02-15 |    400 |     400 |\n| C    | 2024-05-09 |    150 |     550 |\n+------+------------+--------+---------+\n\nSpark 4.3\n+----+----------+------+-------+\n|cust|order_date|amount|running|\n+----+----------+------+-------+\n|   A|2024-01-05|   100|    100|\n|   A|2024-02-11|   250|    350|\n|   A|2024-03-02|    50|    400|\n|   B|2024-01-20|   300|    300|\n|   B|2024-03-28|   500|    800|\n|   C|2024-02-15|   400|    400|\n|   C|2024-05-09|   150|    550|\n+----+----------+------+-------+" },
    { "name": "Month over month change", "desc": "Aggregate to month first, then LAG.", "qa": true, "code": "-- MySQL\nWITH m AS (SELECT DATE_FORMAT(order_date,'%Y-%m') AS mon, SUM(amount) AS total FROM orders GROUP BY mon)\nSELECT mon, total, total - LAG(total) OVER (ORDER BY mon) AS diff FROM m ORDER BY mon;\n\n# PySpark\nm = orders.groupBy(F.date_format(\"order_date\",\"yyyy-MM\").alias(\"mon\")).agg(F.sum(\"amount\").alias(\"total\"))\nans = m.withColumn(\"diff\", F.col(\"total\") - F.lag(\"total\").over(Window.orderBy(\"mon\"))).orderBy(\"mon\")\nans.show()", "output": "MySQL 8.0\n+---------+-------+------+\n| mon     | total | diff |\n+---------+-------+------+\n| 2024-01 |   400 | NULL |\n| 2024-02 |   650 |  250 |\n| 2024-03 |   550 | -100 |\n| 2024-05 |   150 | -400 |\n+---------+-------+------+\n\nSpark 4.3\n+-------+-----+----+\n|    mon|total|diff|\n+-------+-----+----+\n|2024-01|  400|NULL|\n|2024-02|  650| 250|\n|2024-03|  550|-100|\n|2024-05|  150|-400|\n+-------+-----+----+" },
    { "name": "3 or more consecutive login days", "desc": "Gaps and islands: date minus row_number is constant inside a streak. Dedupe first.", "qa": true, "code": "-- MySQL\nWITH d AS (SELECT DISTINCT user_id, login_date FROM logins),\ng AS (SELECT user_id, login_date, DATE_SUB(login_date, INTERVAL ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) DAY) AS grp FROM d)\nSELECT user_id, MIN(login_date) AS start_d, MAX(login_date) AS end_d, COUNT(*) AS days FROM g GROUP BY user_id, grp HAVING COUNT(*) >= 3;\n\n# PySpark\nw = Window.partitionBy(\"user_id\").orderBy(\"login_date\")\nans = (logins.distinct().withColumn(\"grp\", F.date_sub(\"login_date\", F.row_number().over(w)))\n       .groupBy(\"user_id\",\"grp\").agg(F.min(\"login_date\").alias(\"start_d\"), F.max(\"login_date\").alias(\"end_d\"), F.count(\"*\").alias(\"days\"))\n       .filter(\"days >= 3\").drop(\"grp\"))\nans.show()", "output": "MySQL 8.0\n+---------+------------+------------+------+\n| user_id | start_d    | end_d      | days |\n+---------+------------+------------+------+\n|       1 | 2024-01-01 | 2024-01-03 |    3 |\n+---------+------------+------------+------+\n\nSpark 4.3\n+-------+----------+----------+----+\n|user_id|   start_d|     end_d|days|\n+-------+----------+----------+----+\n|      1|2024-01-01|2024-01-03|   3|\n+-------+----------+----------+----+" },
    { "name": "Median salary", "desc": "MySQL has no MEDIAN: average the middle one or two rows.", "qa": true, "code": "-- MySQL\nWITH r AS (SELECT salary, ROW_NUMBER() OVER (ORDER BY salary) AS rn, COUNT(*) OVER () AS c FROM emp)\nSELECT ROUND(AVG(salary),1) AS median FROM r WHERE rn IN (FLOOR((c+1)/2), FLOOR((c+2)/2));\n\n# PySpark\nans = emp.agg(F.round(F.median(\"salary\"),1).alias(\"median\"))\nans.show()", "output": "MySQL 8.0\n+---------+\n| median  |\n+---------+\n| 85000.0 |\n+---------+\n\nSpark 4.3\n+-------+\n| median|\n+-------+\n|85000.0|\n+-------+" },
    { "name": "Pivot: headcount by department and hire year", "desc": "MySQL uses conditional aggregation; Spark has pivot.", "qa": true, "code": "-- MySQL\nSELECT d.dname, SUM(YEAR(e.hired) <= 2021) AS upto_2021, SUM(YEAR(e.hired) >= 2022) AS from_2022\nFROM emp e JOIN dept d ON d.dept_id = e.dept_id GROUP BY d.dname ORDER BY d.dname;\n\n# PySpark\nans = (emp.join(dept,\"dept_id\").withColumn(\"bucket\", F.when(F.year(\"hired\") <= 2021, \"upto_2021\").otherwise(\"from_2022\"))\n       .groupBy(\"dname\").pivot(\"bucket\", [\"upto_2021\",\"from_2022\"]).count().fillna(0).orderBy(\"dname\"))\nans.show()", "output": "MySQL 8.0\n+-------+-----------+-----------+\n| dname | upto_2021 | from_2022 |\n+-------+-----------+-----------+\n| HR    |         1 |         1 |\n| IT    |         2 |         1 |\n| Sales |         1 |         1 |\n+-------+-----------+-----------+\n\nSpark 4.3\n+-----+---------+---------+\n|dname|upto_2021|from_2022|\n+-----+---------+---------+\n|   HR|        1|        1|\n|   IT|        2|        1|\n|Sales|        1|        1|\n+-----+---------+---------+" },
    { "name": "Unpivot columns into rows", "desc": "UNION ALL or a lateral derived table in MySQL; unpivot in Spark.", "qa": true, "code": "-- MySQL\nSELECT name, 'id' AS k, id AS v FROM emp WHERE id <= 2 UNION ALL SELECT name, 'salary', salary FROM emp WHERE id <= 2 ORDER BY name, k;\n\n# PySpark\nans = emp.filter(\"id <= 2\").unpivot(\"name\", [\"id\",\"salary\"], \"k\", \"v\").orderBy(\"name\",\"k\")\nans.show()", "output": "MySQL 8.0\n+-------+--------+--------+\n| name  | k      | v      |\n+-------+--------+--------+\n| Asha  | id     |      1 |\n| Asha  | salary | 120000 |\n| Bilal | id     |      2 |\n| Bilal | salary |  90000 |\n+-------+--------+--------+\n\nSpark 4.3\n+-----+------+------+\n| name|     k|     v|\n+-----+------+------+\n| Asha|    id|     1|\n| Asha|salary|120000|\n|Bilal|    id|     2|\n|Bilal|salary| 90000|\n+-----+------+------+" },
    { "name": "Org hierarchy with levels", "desc": "Recursive CTE. In PySpark iterate joins until no new rows (Spark SQL 4.1+ also supports WITH RECURSIVE).", "qa": true, "code": "-- MySQL\nWITH RECURSIVE h AS (SELECT id, name, 1 AS lvl FROM emp WHERE manager_id IS NULL\n UNION ALL SELECT e.id, e.name, h.lvl + 1 FROM emp e JOIN h ON e.manager_id = h.id)\nSELECT name, lvl FROM h ORDER BY lvl, name;\n\n# PySpark\nlevel = emp.filter(\"manager_id IS NULL\").select(\"id\",\"name\", F.lit(1).alias(\"lvl\"))\nans, n = level, 1\nwhile not level.isEmpty():\n    n += 1\n    level = emp.join(level.select(F.col(\"id\").alias(\"manager_id\")), \"manager_id\").select(\"id\",\"name\", F.lit(n).alias(\"lvl\"))\n    ans = ans.union(level)\nans = ans.select(\"name\",\"lvl\").orderBy(\"lvl\",\"name\")\nans.show()", "output": "MySQL 8.0\n+-------+------+\n| name  | lvl  |\n+-------+------+\n| Asha  |    1 |\n| Bilal |    2 |\n| Chen  |    2 |\n| Dina  |    2 |\n| Farah |    2 |\n| Eli   |    3 |\n| Gopal |    3 |\n| Hana  |    3 |\n+-------+------+\n\nSpark 4.3\n+-----+---+\n| name|lvl|\n+-----+---+\n| Asha|  1|\n|Bilal|  2|\n| Chen|  2|\n| Dina|  2|\n|Farah|  2|\n|  Eli|  3|\n|Gopal|  3|\n| Hana|  3|\n+-----+---+" },
    { "name": "First and latest order per customer", "desc": "ROW_NUMBER both directions, or min_by and max_by in Spark.", "qa": true, "code": "-- MySQL\nWITH x AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY cust ORDER BY order_date) AS a, ROW_NUMBER() OVER (PARTITION BY cust ORDER BY order_date DESC) AS z FROM orders)\nSELECT cust, MAX(IF(a=1,amount,NULL)) AS first_amt, MAX(IF(z=1,amount,NULL)) AS last_amt FROM x GROUP BY cust ORDER BY cust;\n\n# PySpark\nans = orders.groupBy(\"cust\").agg(F.min_by(\"amount\",\"order_date\").alias(\"first_amt\"), F.max_by(\"amount\",\"order_date\").alias(\"last_amt\")).orderBy(\"cust\")\nans.show()", "output": "MySQL 8.0\n+------+-----------+----------+\n| cust | first_amt | last_amt |\n+------+-----------+----------+\n| A    |       100 |       50 |\n| B    |       300 |      500 |\n| C    |       400 |      150 |\n+------+-----------+----------+\n\nSpark 4.3\n+----+---------+--------+\n|cust|first_amt|last_amt|\n+----+---------+--------+\n|   A|      100|      50|\n|   B|      300|     500|\n|   C|      400|     150|\n+----+---------+--------+" },
    { "name": "Customers active in Jan and also Mar", "desc": "Conditional HAVING, or INTERSECT.", "qa": true, "code": "-- MySQL\nSELECT cust FROM orders GROUP BY cust HAVING SUM(MONTH(order_date)=1) > 0 AND SUM(MONTH(order_date)=3) > 0 ORDER BY cust;\n\n# PySpark\nans = (orders.filter(F.month(\"order_date\")==1).select(\"cust\")\n       .intersect(orders.filter(F.month(\"order_date\")==3).select(\"cust\")).orderBy(\"cust\"))\nans.show()", "output": "MySQL 8.0\n+------+\n| cust |\n+------+\n| A    |\n| B    |\n+------+\n\nSpark 4.3\n+----+\n|cust|\n+----+\n|   A|\n|   B|\n+----+" },
    { "name": "Percent of department salary", "desc": "Window aggregate without ORDER BY covers the whole partition.", "qa": true, "code": "-- MySQL\nSELECT name, ROUND(100 * salary / SUM(salary) OVER (PARTITION BY dept_id), 1) AS pct FROM emp WHERE dept_id IS NOT NULL ORDER BY name;\n\n# PySpark\nans = emp.filter(\"dept_id IS NOT NULL\").select(\"name\", F.round(100*F.col(\"salary\")/F.sum(\"salary\").over(Window.partitionBy(\"dept_id\")),1).alias(\"pct\")).orderBy(\"name\")\nans.show()", "output": "MySQL 8.0\n+-------+------+\n| name  | pct  |\n+-------+------+\n| Asha  | 40.0 |\n| Bilal | 30.0 |\n| Chen  | 30.0 |\n| Dina  | 51.9 |\n| Eli   | 48.1 |\n| Farah | 45.7 |\n| Gopal | 54.3 |\n+-------+------+\n\nSpark 4.3\n+-----+----+\n| name| pct|\n+-----+----+\n| Asha|40.0|\n|Bilal|30.0|\n| Chen|30.0|\n| Dina|51.9|\n|  Eli|48.1|\n|Farah|45.7|\n|Gopal|54.3|\n+-----+----+" },
    { "name": "Rolling 3-order average", "desc": "ROWS BETWEEN 2 PRECEDING AND CURRENT ROW.", "qa": true, "code": "-- MySQL\nSELECT order_date, ROUND(AVG(amount) OVER (ORDER BY order_date ROWS BETWEEN 2 PRECEDING AND CURRENT ROW),1) AS avg3 FROM orders ORDER BY order_date;\n\n# PySpark\nw = Window.orderBy(\"order_date\").rowsBetween(-2, 0)\nans = orders.select(\"order_date\", F.round(F.avg(\"amount\").over(w),1).alias(\"avg3\")).orderBy(\"order_date\")\nans.show()", "output": "MySQL 8.0\n+------------+-------+\n| order_date | avg3  |\n+------------+-------+\n| 2024-01-05 | 100.0 |\n| 2024-01-20 | 200.0 |\n| 2024-02-11 | 216.7 |\n| 2024-02-15 | 316.7 |\n| 2024-03-02 | 233.3 |\n| 2024-03-28 | 316.7 |\n| 2024-05-09 | 233.3 |\n+------------+-------+\n\nSpark 4.3\n+----------+-----+\n|order_date| avg3|\n+----------+-----+\n|2024-01-05|100.0|\n|2024-01-20|200.0|\n|2024-02-11|216.7|\n|2024-02-15|316.7|\n|2024-03-02|233.3|\n|2024-03-28|316.7|\n|2024-05-09|233.3|\n+----------+-----+" },
    { "name": "Missing months in a calendar", "desc": "Generate the calendar, then left anti join.", "qa": true, "code": "-- MySQL\nWITH RECURSIVE c AS (SELECT DATE '2024-01-01' AS m UNION ALL SELECT m + INTERVAL 1 MONTH FROM c WHERE m < '2024-05-01')\nSELECT DATE_FORMAT(m,'%Y-%m') AS missing FROM c WHERE DATE_FORMAT(m,'%Y-%m') NOT IN (SELECT DATE_FORMAT(order_date,'%Y-%m') FROM orders);\n\n# PySpark\ncal = spark.sql(\"SELECT explode(sequence(DATE'2024-01-01', DATE'2024-05-01', INTERVAL 1 MONTH)) AS m\")\nans = (cal.select(F.date_format(\"m\",\"yyyy-MM\").alias(\"missing\"))\n       .join(orders.select(F.date_format(\"order_date\",\"yyyy-MM\").alias(\"missing\")), \"missing\", \"left_anti\"))\nans.show()", "output": "MySQL 8.0\n+---------+\n| missing |\n+---------+\n| 2024-04 |\n+---------+\n\nSpark 4.3\n+-------+\n|missing|\n+-------+\n|2024-04|\n+-------+" },
    { "name": "Sessionise events (new session after 1 idle day)", "desc": "Flag a break with LAG, then running sum of flags.", "qa": true, "code": "-- MySQL\nWITH d AS (SELECT DISTINCT user_id, login_date FROM logins),\nf AS (SELECT *, IF(DATEDIFF(login_date, LAG(login_date) OVER (PARTITION BY user_id ORDER BY login_date)) <= 1, 0, 1) AS brk FROM d)\nSELECT user_id, login_date, SUM(brk) OVER (PARTITION BY user_id ORDER BY login_date) AS session_no FROM f ORDER BY user_id, login_date;\n\n# PySpark\nw = Window.partitionBy(\"user_id\").orderBy(\"login_date\")\nans = (logins.distinct()\n       .withColumn(\"brk\", F.when(F.datediff(\"login_date\", F.lag(\"login_date\").over(w)) <= 1, 0).otherwise(1))\n       .select(\"user_id\",\"login_date\", F.sum(\"brk\").over(w).alias(\"session_no\")).orderBy(\"user_id\",\"login_date\"))\nans.show()", "output": "MySQL 8.0\n+---------+------------+------------+\n| user_id | login_date | session_no |\n+---------+------------+------------+\n|       1 | 2024-01-01 |          1 |\n|       1 | 2024-01-02 |          1 |\n|       1 | 2024-01-03 |          1 |\n|       1 | 2024-01-05 |          2 |\n|       2 | 2024-01-02 |          1 |\n|       2 | 2024-01-04 |          2 |\n|       2 | 2024-01-05 |          2 |\n+---------+------------+------------+\n\nSpark 4.3\n+-------+----------+----------+\n|user_id|login_date|session_no|\n+-------+----------+----------+\n|      1|2024-01-01|         1|\n|      1|2024-01-02|         1|\n|      1|2024-01-03|         1|\n|      1|2024-01-05|         2|\n|      2|2024-01-02|         1|\n|      2|2024-01-04|         2|\n|      2|2024-01-05|         2|\n+-------+----------+----------+" },
    { "name": "Department average, keeping employees with no department", "desc": "LEFT JOIN keeps unmatched rows; COALESCE labels them.", "qa": true, "code": "-- MySQL\nSELECT COALESCE(d.dname,'Unassigned') AS dname, ROUND(AVG(e.salary),0) AS avg_sal FROM emp e LEFT JOIN dept d ON d.dept_id = e.dept_id GROUP BY COALESCE(d.dname,'Unassigned') ORDER BY dname;\n\n# PySpark\nans = (emp.join(dept,\"dept_id\",\"left\").groupBy(F.coalesce(\"dname\",F.lit(\"Unassigned\")).alias(\"dname\"))\n       .agg(F.round(F.avg(\"salary\"),0).alias(\"avg_sal\")).orderBy(\"dname\"))\nans.show()", "output": "MySQL 8.0\n+------------+---------+\n| dname      | avg_sal |\n+------------+---------+\n| HR         |   67500 |\n| IT         |  100000 |\n| Sales      |   87500 |\n| Unassigned |   50000 |\n+------------+---------+\n\nSpark 4.3\n+----------+--------+\n|     dname| avg_sal|\n+----------+--------+\n|        HR| 67500.0|\n|        IT|100000.0|\n|     Sales| 87500.0|\n|Unassigned| 50000.0|\n+----------+--------+" },
    { "name": "Swap adjacent seat ids", "desc": "CASE on parity, with care for an odd last row.", "qa": true, "code": "-- MySQL\nSELECT CASE WHEN id % 2 = 0 THEN id - 1 WHEN id < (SELECT COUNT(*) FROM emp) THEN id + 1 ELSE id END AS seat, name FROM emp ORDER BY seat;\n\n# PySpark\nn = emp.count()\nans = emp.select(F.when(F.col(\"id\")%2==0, F.col(\"id\")-1).when(F.col(\"id\")<n, F.col(\"id\")+1).otherwise(F.col(\"id\")).alias(\"seat\"), \"name\").orderBy(\"seat\")\nans.show()", "output": "MySQL 8.0\n+------+-------+\n| seat | name  |\n+------+-------+\n|    1 | Bilal |\n|    2 | Asha  |\n|    3 | Dina  |\n|    4 | Chen  |\n|    5 | Farah |\n|    6 | Eli   |\n|    7 | Hana  |\n|    8 | Gopal |\n+------+-------+\n\nSpark 4.3\n+----+-----+\n|seat| name|\n+----+-----+\n|   1|Bilal|\n|   2| Asha|\n|   3| Dina|\n|   4| Chen|\n|   5|Farah|\n|   6|  Eli|\n|   7| Hana|\n|   8|Gopal|\n+----+-----+" },
    { "name": "Cumulative share of revenue (Pareto)", "desc": "Running sum divided by grand total.", "qa": true, "code": "-- MySQL\nWITH c AS (SELECT cust, SUM(amount) AS t FROM orders GROUP BY cust)\nSELECT cust, t, ROUND(100 * SUM(t) OVER (ORDER BY t DESC, cust) / SUM(t) OVER (), 1) AS cum_pct FROM c ORDER BY t DESC, cust;\n\n# PySpark\nc = orders.groupBy(\"cust\").agg(F.sum(\"amount\").alias(\"t\"))\nans = c.select(\"cust\",\"t\", F.round(100*F.sum(\"t\").over(Window.orderBy(F.desc(\"t\"),\"cust\"))/F.sum(\"t\").over(Window.partitionBy()),1).alias(\"cum_pct\")).orderBy(F.desc(\"t\"),\"cust\")\nans.show()", "output": "MySQL 8.0\n+------+------+---------+\n| cust | t    | cum_pct |\n+------+------+---------+\n| B    |  800 |    45.7 |\n| C    |  550 |    77.1 |\n| A    |  400 |   100.0 |\n+------+------+---------+\n\nSpark 4.3\n+----+---+-------+\n|cust|  t|cum_pct|\n+----+---+-------+\n|   B|800|   45.7|\n|   C|550|   77.1|\n|   A|400|  100.0|\n+----+---+-------+" }
  ] },
  { "name": "Learning Path Summary", "children": [
    { "name": "Beginner (Modules 1-7)" },
    { "name": "Intermediate (Modules 8-14)" },
    { "name": "Advanced / Production (Modules 15-20)" },
    { "name": "Specialist & Modern (Modules 22-28)" }
  ] }
] };
