@echo off
SETLOCAL
echo ====================================================================
echo [JobConnect] MySQL Database Setup (schema.sql + seed_data.sql)
echo ====================================================================

where mysql >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] mysql CLI not found in PATH.
    echo Please add MySQL Server bin folder to PATH or import these files in MySQL Workbench:
    echo   1. backend\database\schema.sql
    echo   2. backend\database\seed_data.sql
    echo   3. backend\database\queries_and_analytics.sql
    pause
    exit /b 1
)

set /p MYSQL_USER=Enter MySQL username [default: root]: 
if "%MYSQL_USER%"=="" set MYSQL_USER=root

set /p MYSQL_PASS=Enter MySQL password [default: root123]: 
if "%MYSQL_PASS%"=="" set MYSQL_PASS=root123

echo.
echo [1/2] Applying MySQL schema (backend\database\schema.sql)...
mysql -u %MYSQL_USER% -p%MYSQL_PASS% < "%~dp0backend\database\schema.sql"
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to execute schema.sql. Verify MySQL is running on port 3306.
    pause
    exit /b 1
)

echo [2/2] Seeding sample MySQL records (backend\database\seed_data.sql)...
mysql -u %MYSQL_USER% -p%MYSQL_PASS% < "%~dp0backend\database\seed_data.sql"

echo.
echo ====================================================================
echo [JobConnect] MySQL database 'jobconnect' initialized successfully!
echo Next: Run run_backend.bat and open http://localhost:5173/tools
echo ====================================================================
pause
