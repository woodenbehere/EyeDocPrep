---
title: The class form
summary: Adding, changing and deleting a class.
shots: 390-light-9-class-form
---
@@ ^
**`hsGradeNow`** picks the year a new class starts on. **`ACTIONS.editCourse`** opens the high school form or the college one, blank or filled in.

@@ hsForm
**High school**: level, TOPS subject, units, four quarter grades, and whether the class is on the five-point scale. The app can't know that last one, because the state approves the list course by course. The quarter boxes go to 110 for extra credit.

@@ collegeForm
**College**: term, credit hours, a letter with plus and minus, and whether it's biology, chemistry, physics or math.

@@ saveCourse
**`saveCourse`** builds the class from the form and puts it in place. A class can't be marked finished without a grade, or it would vanish from the GPA with no explanation. `gradesAt` resets the six-week reminder on the home screen.

@@ "ACTIONS.deleteCourse"
Deleting asks first, by the class's name.
