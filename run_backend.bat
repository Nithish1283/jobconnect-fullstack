@echo off
SETLOCAL

SET MAVEN_DIR=%~dp0backend\maven
SET MVN_CMD=%MAVEN_DIR%\apache-maven-3.9.6\bin\mvn.cmd

if not exist "%MVN_CMD%" (
    echo ====================================================================
    echo [JobConnect] Maven is not detected on your system.
    echo [JobConnect] Downloading and installing Apache Maven 3.9.6...
    echo ====================================================================
    
    if not exist "%MAVEN_DIR%" mkdir "%MAVEN_DIR%"
    
    :: Use PowerShell to download and extract Maven silently
    powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; echo 'Downloading Maven binaries (approx. 9MB)...'; Invoke-WebRequest -Uri 'https://archive.apache.org/dist/maven/maven-3/3.9.6/binaries/apache-maven-3.9.6-bin.zip' -OutFile '%MAVEN_DIR%\maven.zip'; echo 'Extracting files...'; Expand-Archive -Path '%MAVEN_DIR%\maven.zip' -DestinationPath '%MAVEN_DIR%'; echo 'Cleaning temporary files...'; Remove-Item '%MAVEN_DIR%\maven.zip'"
    
    if not exist "%MVN_CMD%" (
        echo.
        echo [JobConnect] ERROR: Failed to install Maven automatically.
        echo Please ensure you are connected to the internet and try again.
        echo.
        pause
        exit /b 1
    )
    echo.
    echo [JobConnect] Maven installed successfully!
    echo.
)

echo ====================================================================
echo [JobConnect] Starting Spring Boot Backend Server on Port 8080...
echo ====================================================================
cd "%~dp0backend"
set PATH=%MAVEN_DIR%\apache-maven-3.9.6\bin;%PATH%
call mvn spring-boot:run
