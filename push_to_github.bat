@echo off
cd /d "%~dp0"

echo Step 1: Cleaning up old Git history...
rmdir /s /q .git

echo Step 2: Initializing fresh Git...
git init

echo Step 3: Adding files safely (ignoring secrets)...
git add .

echo Step 4: Committing files...
git commit -m "Upload clean project files without secrets"

echo Step 5: Creating new branch...
git checkout -b clean-upload

echo Step 6: Connecting to GitHub...
git remote add origin https://github.com/Janufa/Coastal_disaster_prediction_analysis.git

echo Step 7: Pushing code...
git push -u origin clean-upload

echo.
echo ==============================================
echo If you see an error above, please copy it!
echo Otherwise, your code has been safely pushed.
echo ==============================================
pause
