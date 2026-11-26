# Tool metadata, on-page UI markup and SEO copy for every StudentPocket tool.
# Edit here, then run `python3 build.py` to regenerate all pages.

ICONS = {
 'cgpa': '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
 'attendance': '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4"/>',
 'percentage': '<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
 'marks': '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 12h6M9 16h6"/>',
 'pomodoro': '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
 'timetable': '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18M8 2v4M16 2v4M8 14h3M8 18h8"/>',
 'countdown': '<path d="M6 2h12M6 22h12M7 2c0 6 5 6 5 10s-5 4-5 10M17 2c0 6-5 6-5 10s5 4 5 10"/>',
 'assignment': '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
 'gpa': '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
 'credit': '<path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
 'backlog': '<path d="M4 22V4M4 4h13l-2 4 2 4H4"/>',
 'budget': '<path d="M20 7H5a2 2 0 0 1 0-4h13v4zM3 5v14a2 2 0 0 0 2 2h15V7"/><circle cx="16" cy="14" r="1"/>',
 'typing': '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
 'topic-picker': '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
}

CATS = [
 ('calculators', 'Calculators', 'Quick maths for marks, percentages and attendance.'),
 ('study', 'Study Productivity', 'Stay focused, plan your day and practise.'),
 ('academic', 'Academic Tools', 'Grades, credits and assignment tracking.'),
 ('finance', 'Student Finance', 'Keep monthly spending under control.'),
 ('exam', 'Exam Preparation', 'Countdowns and catch-up plans for exams.'),
]

def form(fid, body, label, extra_btns=''):
    return ('<form id="%s" novalidate>%s<div class="actions"><button type="submit" class="btn btn-primary">%s</button>'
            '<button type="button" id="reset" class="btn btn-ghost">Reset</button>%s</div>'
            '<div id="err" class="alert" role="alert" hidden></div><div id="out" class="result" aria-live="polite" hidden></div></form>') % (fid, body, label, extra_btns)

def storage(btn='Delete saved data', what='Your entries are saved only in this browser (localStorage) so they are still here next time. Nothing is sent to any server.'):
    return '<div class="storage-note"><span>%s</span><button type="button" id="clear" class="btn btn-sm btn-danger">%s</button></div>' % (what, btn)

TOOLS = []
def tool(**k): TOOLS.append(k)

tool(slug='cgpa', name='CGPA Calculator', cat='academic', icon='cgpa',
 short='Semester-wise CGPA, with optional credit weighting.',
 kw='cgpa sgpa semester diploma university grade point average overall',
 title='CGPA Calculator – Semester-wise, Credit-Weighted | StudentPocket',
 meta='Calculate your overall CGPA from semester SGPAs, with optional credit weighting and a percentage multiplier you choose. Free and private.',
 h1='CGPA Calculator',
 lead='Enter the SGPA for each semester (and credits, if your institution uses them) to get your overall CGPA. Works for school, diploma, polytechnic and university grading scales.',
 ui=form('cgpa-form', '''<div class="row"><label class="f"><span>Maximum grade on your scale</span><input id="scale" type="number" inputmode="decimal" value="10" min="1" step="any"></label>
<label class="f"><span>Percentage multiplier (optional)</span><input id="mult" type="number" inputmode="decimal" min="0" step="any" placeholder="Leave blank if unsure"></label></div>
<p class="hint">Add credits for every semester to get a credit-weighted CGPA, or leave credits blank for a simple average.</p>
<div id="rows" class="stack"></div><div class="actions"><button type="button" id="add" class="btn">+ Add semester</button></div>''', 'Calculate CGPA'),
 notice='Conversion rules differ between institutions. This tool does not assume a CGPA-to-percentage formula; it only applies the multiplier you enter. Always confirm with your university or board.',
 steps=['Set the maximum grade of your scale (10 for most Indian universities, 4 for many others).','Enter each semester’s SGPA.','Optional: enter the credits of each semester for a weighted result.','Press “Calculate CGPA”. Add a percentage multiplier only if your institution publishes one.'],
 formula='<p>With credits:</p><div class="formula">CGPA = Σ (SGPA × credits) ÷ Σ (credits)</div><p>Without credits (simple average):</p><div class="formula">CGPA = Σ (SGPA) ÷ number of semesters</div><p>Some universities compute CGPA directly from subject-level grade points instead of semester SGPAs. If yours does, the <a href="gpa.html">GPA Calculator</a> is a better fit.</p>',
 faqs=[('How is CGPA calculated?','Usually as the average of your semester grade points, weighted by credits when your institution assigns credits. The exact rule is set by your university, so check your regulations.'),
       ('Can I convert CGPA to percentage here?','Only with a multiplier you provide. Boards and universities publish different factors or formulas, so we do not assume one.'),
       ('What if my semesters have different credits?','Enter credits for every semester and the result is weighted, so a semester with more credits counts for more.')],
 related=['gpa','credit','percentage'])

tool(slug='attendance', name='Attendance Calculator', cat='calculators', icon='attendance',
 short='Attendance %, classes needed and classes you can miss.',
 kw='attendance percentage classes miss bunk 75 target shortage',
 title='Attendance Calculator – How Many Classes Can I Miss? | StudentPocket',
 meta='Find your attendance percentage, how many classes you must attend to reach a target, and how many you can still miss. Free attendance calculator.',
 h1='Attendance Calculator',
 lead='Find your current attendance percentage, how many classes you must attend to reach your target, or how many classes you can safely miss.',
 ui=form('att-form', '''<div class="row"><label class="f"><span>Classes attended</span><input id="att" type="number" inputmode="numeric" min="0" step="1"></label>
<label class="f"><span>Total classes held so far</span><input id="tot" type="number" inputmode="numeric" min="0" step="1"></label>
<label class="f"><span>Target attendance (%)</span><input id="target" type="number" inputmode="decimal" min="1" max="100" step="any" value="75"></label></div>''', 'Calculate'),
 notice='Results assume you attend every class you plan to attend (or miss only the ones counted). Check your institution’s rules about medical leave and condonation separately.',
 steps=['Enter how many classes you have attended and how many have been held in total.','Enter the attendance percentage you need (75 is just the default; use your own requirement).','Press “Calculate”. If you are below target you see how many consecutive classes to attend; if above, how many you can miss.'],
 formula='<p>Current attendance:</p><div class="formula">attendance % = attended ÷ total × 100</div><p>Classes to attend (when below target p%):</p><div class="formula">x = ⌈ (p × total − 100 × attended) ÷ (100 − p) ⌉</div><p>Classes you can miss (when at or above target):</p><div class="formula">m = ⌊ (100 × attended − p × total) ÷ p ⌋</div><p>Both results are checked by plugging them back into the attendance formula.</p>',
 faqs=[('How many classes can I miss and still keep 75% attendance?','Enter your numbers above. The calculator finds the largest number of additional missed classes that keeps your percentage at or above your target.'),
       ('Does it assume I attend every future class?','When you are below target, yes: the answer is the number of classes you must attend in a row. Missing any class means you need more.'),
       ('Why can’t I reach 100% after missing a class?','Once a class is missed, attended ÷ total can never return to 100%, no matter how many classes you attend afterwards.')],
 related=['percentage','marks','timetable'])

tool(slug='percentage', name='Percentage Calculator', cat='calculators', icon='percentage',
 short='Percentage from obtained and total marks.',
 kw='percentage marks obtained total calculate percent from marks',
 title='Percentage Calculator – Percentage from Marks | StudentPocket',
 meta='Work out your percentage from marks obtained and total marks, and see the marks needed for a target percentage. Free and instant.',
 h1='Percentage Calculator',
 lead='Convert marks into a percentage in one step, and optionally see how many marks you need to hit a target percentage.',
 ui=form('pct-form', '''<div class="row"><label class="f"><span>Marks obtained</span><input id="obt" type="number" inputmode="decimal" min="0" step="any"></label>
<label class="f"><span>Total marks</span><input id="tot" type="number" inputmode="decimal" min="0" step="any"></label>
<label class="f"><span>Target % (optional)</span><input id="target" type="number" inputmode="decimal" min="0" max="100" step="any"></label></div>''', 'Calculate percentage'),
 steps=['Enter the marks you obtained.','Enter the total (maximum) marks.','Optional: enter a target percentage to see the marks required.','Press “Calculate percentage”.'],
 formula='<div class="formula">percentage = (marks obtained ÷ total marks) × 100</div><div class="formula">marks needed for p% = (p ÷ 100) × total marks</div>',
 faqs=[('How do I calculate percentage from marks?','Divide the marks obtained by the total marks and multiply by 100. For 432 out of 500: 432 ÷ 500 × 100 = 86.4%.'),
       ('Can marks obtained be higher than total?','Not in this tool. If your paper has bonus marks, enter the maximum including bonus as the total.'),
       ('How is this different from the Marks Calculator?','This tool handles one score. The Marks Calculator totals several subjects and shows each subject’s performance.')],
 related=['marks','cgpa','attendance'])

tool(slug='marks', name='Marks Calculator', cat='calculators', icon='marks',
 short='Total, average and percentage across many subjects.',
 kw='marks total average percentage subjects result marksheet',
 title='Marks Calculator – Total, Average & Percentage | StudentPocket',
 meta='Add subjects with marks and maximum marks to get total marks, overall percentage, averages and a per-subject performance chart.',
 h1='Marks Calculator',
 lead='Add your subjects, enter marks and maximum marks, and get totals, percentage, averages and a quick view of your strongest and weakest subjects.',
 ui=form('marks-form', '<div id="rows" class="stack"></div><div class="actions"><button type="button" id="add" class="btn">+ Add subject</button></div>', 'Calculate marks'),
 steps=['Enter each subject’s name, marks obtained and maximum marks (subjects may have different maximums).','Use “Add subject” or “Remove” to match your marksheet.','Press “Calculate marks” for the totals and per-subject bars.'],
 formula='<div class="formula">overall % = Σ obtained ÷ Σ maximum × 100</div><div class="formula">average marks = Σ obtained ÷ number of subjects</div><p>The “average of subject percentages” gives each subject equal weight, so it can differ from the overall percentage when maximum marks differ.</p>',
 faqs=[('Why do overall % and average of subject % differ?','Overall % weights subjects by their maximum marks. The average of subject percentages treats every subject equally.'),
       ('Can subjects have different maximum marks?','Yes. Enter each subject’s own maximum, for example 100, 50 or 25.')],
 related=['percentage','gpa','cgpa'])

tool(slug='pomodoro', name='Pomodoro Timer', cat='study', icon='pomodoro',
 short='Focus and break timer with custom durations.',
 kw='pomodoro timer focus break study 25 minutes productivity',
 title='Pomodoro Timer – Focus & Break Timer for Studying | StudentPocket',
 meta='A simple online Pomodoro timer with focus, short break and long break modes, custom durations and optional sound alerts.',
 h1='Pomodoro Timer',
 lead='Work in focused sprints with short breaks. Choose a mode, press start, and the timer keeps accurate time even if the tab is in the background.',
 ui='''<div class="tabs" role="group" aria-label="Timer mode"><button type="button" class="tab" data-mode="focus" aria-pressed="true">Focus</button><button type="button" class="tab" data-mode="short" aria-pressed="false">Short break</button><button type="button" class="tab" data-mode="long" aria-pressed="false">Long break</button></div>
<div class="clock" id="clock" role="timer" aria-live="off">25:00</div><div class="status" id="status" aria-live="polite"></div>
<div class="actions center"><button type="button" id="go" class="btn btn-primary">Start</button><button type="button" id="reset" class="btn">Reset</button></div>
<p class="center status">Focus sessions completed this visit: <strong id="sessions">0</strong></p>
<h2>Settings</h2><div class="row"><label class="f"><span>Focus (min)</span><input id="d-focus" type="number" min="1" max="180" step="0.5" inputmode="decimal"></label>
<label class="f"><span>Short break (min)</span><input id="d-short" type="number" min="1" max="180" step="0.5" inputmode="decimal"></label>
<label class="f"><span>Long break (min)</span><input id="d-long" type="number" min="1" max="180" step="0.5" inputmode="decimal"></label></div>
<div class="row"><label class="inline"><input type="checkbox" id="sound" checked> Play a sound when time is up</label>
<label class="f narrow"><span>Volume</span><input id="volume" type="range" min="0" max="1" step="0.1" value="0.5"></label><button type="button" id="test" class="btn btn-sm">Test sound</button></div>
<div id="err" class="alert" role="alert" hidden></div>''' + storage('Delete saved settings', 'Your durations and sound settings are saved only in this browser. Nothing is sent to any server.'),
 steps=['Pick Focus, Short break or Long break.','Optional: change the durations in Settings (1–180 minutes).','Press Start. The same button becomes Pause, then Resume.','When time is up you hear a sound (if enabled) and the next mode is suggested. Press Start to begin it.'],
 formula='<p>The classic Pomodoro Technique uses 25 minutes of focus, a 5-minute break, and a longer 15–30 minute break after four focus sessions. These are defaults only; adjust them to suit you.</p>',
 faqs=[('Does the timer work in a background tab?','Yes. It calculates remaining time from the clock rather than counting ticks, so it stays accurate. Browsers may delay the sound on some phones if the screen is locked.'),
       ('Why is there no sound?','Check that “Play a sound” is ticked, your volume is up, and press “Test sound”. Some browsers only allow audio after you have interacted with the page, which pressing Start does.'),
       ('What are good durations?','25/5 is the classic. Some students prefer 45/10 or 50/10. Try a few and keep what works.')],
 related=['timetable','topic-picker','backlog'])

tool(slug='timetable', name='Study Timetable Generator', cat='study', icon='timetable',
 short='Turn subjects and a time window into a schedule with breaks.',
 kw='study planner timetable schedule generator plan daily routine',
 title='Study Timetable Generator – Make a Daily Study Plan | StudentPocket',
 meta='Enter subjects, study durations and a time window to generate a realistic daily study timetable with breaks. Edit it, then print.',
 h1='Study Timetable Generator',
 lead='Tell us what you need to study and when you are free. We build a schedule with breaks and warn you if the plan does not fit, rather than forcing an unrealistic day.',
 ui='''<form id="tt-form" novalidate><h2>1. Subjects</h2><div id="subjects" class="stack"></div><div class="actions"><button type="button" id="add" class="btn">+ Add subject</button></div>
<h2>2. Time window</h2><div class="row"><label class="f"><span>Start time</span><input id="start" type="time" value="16:00"></label><label class="f"><span>End time</span><input id="end" type="time" value="20:00"></label>
<label class="f"><span>Break (min)</span><input id="brk" type="number" min="0" max="60" value="10" inputmode="numeric"></label>
<label class="f"><span>Longest block (min, 0 = no limit)</span><input id="maxb" type="number" min="0" value="50" inputmode="numeric"></label></div>
<label class="inline"><input type="checkbox" id="mix" checked> Rotate between subjects (better for retention)</label>
<div class="actions"><button type="submit" class="btn btn-primary">Generate timetable</button><button type="button" id="reset" class="btn btn-ghost">Reset</button></div>
<div id="err" class="alert" role="alert" hidden></div><div id="out" class="result" aria-live="polite" hidden></div></form>
<div id="tt" hidden><h2>Your timetable</h2><p class="hint">You can edit any start time, end time or label, or delete a block.</p>
<div class="tablewrap"><table><thead><tr><th>Start</th><th>End</th><th>Length</th><th>Activity</th><th><span class="sr-only">Actions</span></th></tr></thead><tbody id="tt-body"></tbody></table></div>
<div class="actions"><button type="button" id="add-block" class="btn">+ Add block</button><button type="button" id="print" class="btn">Print timetable</button></div></div>''',
 steps=['Add each subject with the minutes you want to spend on it.','Choose your start and end time, break length and the longest block you can focus for.','Press “Generate timetable”. If something does not fit you are told which subjects were left out.','Edit times or labels directly in the table, delete blocks, add your own, or print it.'],
 formula='<p>Subjects longer than your “longest block” are split into several blocks. Blocks are placed one after another from your start time with a break between each. Scheduling stops when the next block would pass your end time, and anything left over is listed instead of being squeezed in.</p>',
 faqs=[('Why were some subjects left out?','Your time window was too short for everything. Widen it, shorten a subject, or move that subject to another day.'),
       ('What block length should I use?','Many students focus well for 25–50 minutes. The default is 50 minutes with a 10-minute break.'),
       ('Is my timetable saved?','No. It stays in the page only. Use “Print timetable” (or your browser’s print-to-PDF) to keep a copy.')],
 related=['pomodoro','backlog','countdown'])

tool(slug='countdown', name='Exam Countdown', cat='exam', icon='countdown',
 short='Live countdowns for all your upcoming exams.',
 kw='exam countdown days left timer date',
 title='Exam Countdown – Days Left for Your Exams | StudentPocket',
 meta='Add your exams and see a live countdown in days, hours, minutes and seconds. Saved on your device, no sign-up needed.',
 h1='Exam Countdown',
 lead='Add each exam and watch the time remaining tick down live. Your list is saved on this device so it is ready next time you visit.',
 ui='''<form id="cd-form" novalidate><div class="row"><label class="f wide"><span>Exam name</span><input id="name" type="text" maxlength="80" placeholder="e.g. Physics final"></label>
<label class="f"><span>Date and time</span><input id="at" type="datetime-local"></label><button type="submit" class="btn btn-primary">Add exam</button></div>
<div id="err" class="alert" role="alert" hidden></div></form><ul id="list" class="items"></ul>''' + storage('Delete all exams'),
 steps=['Type the exam name.','Pick the date and time of the exam.','Press “Add exam”. The countdown starts immediately and exams are sorted by date.','Delete an exam when you are done, or delete everything with one button.'],
 formula='<p>Remaining time = exam date and time − current time on your device’s clock, shown as days, hours, minutes and seconds.</p>',
 faqs=[('Is my exam list private?','Yes. It is stored in your browser’s localStorage and never sent anywhere. Clearing site data or using another browser removes it.'),
       ('What time zone is used?','Your device’s local time zone.')],
 related=['backlog','timetable','pomodoro'])

tool(slug='assignment', name='Assignment Planner', cat='academic', icon='assignment',
 short='Track deadlines, priority and completion.',
 kw='assignment planner homework deadline tracker to-do priority',
 title='Assignment Planner – Track Deadlines & Homework | StudentPocket',
 meta='Add assignments with subject, deadline and priority, mark them complete, and see what is overdue. Saved locally on your device.',
 h1='Assignment Planner',
 lead='Keep every assignment in one list with its subject, deadline and priority. Overdue work is highlighted and completed work moves to the bottom.',
 ui='''<form id="as-form" novalidate><div class="row"><label class="f wide"><span>Title</span><input id="title" type="text" maxlength="120"></label>
<label class="f"><span>Subject</span><input id="subject" type="text" maxlength="60"></label></div>
<div class="row"><label class="f"><span>Deadline</span><input id="due" type="date"></label><label class="f"><span>Priority</span><select id="pri"><option value="high">High</option><option value="medium" selected>Medium</option><option value="low">Low</option></select></label></div>
<div class="actions"><button type="submit" id="submit" class="btn btn-primary">Add assignment</button><button type="button" id="cancel" class="btn btn-ghost" hidden>Cancel edit</button></div>
<div id="err" class="alert" role="alert" hidden></div></form>
<div class="row" role="radiogroup" aria-label="Filter"><label class="inline"><input type="radio" name="flt" value="all" checked> All</label><label class="inline"><input type="radio" name="flt" value="pending"> Pending</label><label class="inline"><input type="radio" name="flt" value="done"> Completed</label><span id="summary" class="meta"></span></div>
<ul id="list" class="items"></ul>''' + storage('Delete all assignments'),
 steps=['Enter a title, optional subject, deadline and priority, then press “Add assignment”.','Tick the checkbox when an assignment is finished.','Use Edit to change details or Delete to remove it.','Use the filter to see only pending or completed work.'],
 formula='<p>Assignments are sorted by completion (pending first), then earliest deadline, then priority. An assignment is overdue when its deadline is before today and it is not complete.</p>',
 faqs=[('Where is my data stored?','Only in this browser, using localStorage. It is not uploaded. Do not store sensitive information in it.'),
       ('Can I use it on my phone and laptop?','Each device keeps its own list, since there is no account or sync.')],
 related=['countdown','backlog','timetable'])

tool(slug='gpa', name='GPA Calculator', cat='academic', icon='gpa',
 short='Custom grading scale, weighted and unweighted GPA.',
 kw='gpa calculator semester grade points weighted unweighted credits 4.0 scale',
 title='GPA Calculator – Semester GPA with Custom Scale | StudentPocket',
 meta='Calculate semester GPA with your own grading scale. Get weighted (credit-based) and unweighted GPA with the working shown.',
 h1='GPA Calculator',
 lead='Define your own grading scale or start from a preset, add your subjects and grades, and get a weighted and unweighted GPA with the scale shown alongside the result.',
 ui=form('gpa-form', '''<h2>Grading scale</h2><div class="row"><label class="f"><span>Start from a preset</span><select id="preset"><option value="us4" selected>4.0 scale (US-style)</option><option value="ten">10-point example (O, A+, A…)</option><option value="five">5-point example</option><option value="custom">Custom (edit below)</option></select></label></div>
<label class="f"><span>Scale, one grade per line as label=points</span><textarea id="scale" rows="8" spellcheck="false"></textarea></label>
<p class="hint">Presets are examples only. Edit the points so they match your institution’s official scale.</p>
<h2>Subjects</h2><div id="rows" class="stack"></div><div class="actions"><button type="button" id="add" class="btn">+ Add subject</button></div>''', 'Calculate GPA'),
 notice='Grading scales vary by school and country. Use the scale published by your institution.',
 steps=['Choose a preset or type your own scale, one grade per line like A=4.0.','Add each subject and pick its grade.','Add credits to every subject to get the weighted GPA as well.','Press “Calculate GPA”.'],
 formula='<div class="formula">Unweighted GPA = Σ (grade points) ÷ number of subjects</div><div class="formula">Weighted GPA = Σ (grade points × credits) ÷ Σ (credits)</div><p>“Weighted” here means weighted by credits. Some schools also add bonus points for honours courses; that is not applied unless you build it into your scale.</p>',
 faqs=[('What is the difference between GPA and CGPA?','GPA usually covers one term or semester; CGPA is cumulative across semesters. For the cumulative figure use the <a href="cgpa.html">CGPA Calculator</a>.'),
       ('Can I use letter grades that are not on the presets?','Yes. Edit the scale text and add any labels and points you need.')],
 related=['cgpa','credit','marks'])

tool(slug='credit', name='Credit Calculator', cat='academic', icon='credit',
 short='Credit-weighted average of your scores.',
 kw='credit calculator weighted grade credits score pass',
 title='Credit Calculator – Weighted Grade by Credits | StudentPocket',
 meta='Enter credits and scores for each subject to get a credit-weighted average, total credits and credits at or above your pass score.',
 h1='Credit Calculator',
 lead='When subjects carry different credits, a plain average is misleading. Enter credits and scores to get the credit-weighted average and see how many credits you have secured.',
 ui=form('cr-form', '''<div class="row"><label class="f"><span>Maximum score</span><input id="max" type="number" value="100" min="1" step="any" inputmode="decimal"></label>
<label class="f"><span>Pass score</span><input id="pass" type="number" value="40" min="0" step="any" inputmode="decimal"></label></div>
<p class="hint">Use maximum 100 for percentages, or 10 / 4 if you enter grade points.</p><div id="rows" class="stack"></div><div class="actions"><button type="button" id="add" class="btn">+ Add subject</button></div>''', 'Calculate'),
 steps=['Set the maximum score (100 for percentages) and your pass score.','Enter credits and score for each subject.','Press “Calculate” to see the weighted average and credit totals.'],
 formula='<div class="formula">weighted average = Σ (credits × score) ÷ Σ (credits)</div><p>Credits “at or above pass score” counts subjects whose score is at least your pass score. Your institution’s rules for earning credits may differ.</p>',
 faqs=[('Does a 4-credit subject count more than a 2-credit one?','Yes, twice as much in the weighted average.'),('Can I enter grade points instead of percentages?','Yes. Set the maximum score to your scale (for example 10) and enter grade points.')],
 related=['gpa','cgpa','marks'])

tool(slug='backlog', name='Backlog Study Planner', cat='exam', icon='backlog',
 short='Spread pending topics across the days before each exam.',
 kw='backlog study plan pending subjects exam topics daily allocation catch up',
 title='Backlog Study Planner – Plan Pending Subjects | StudentPocket',
 meta='Add pending subjects, exam dates and topics to get a daily topic target, suggested time split and progress tracking. Saved on your device.',
 h1='Backlog Study Planner',
 lead='Behind on a few subjects? List the topics, set exam dates and priorities, and get a manageable daily target for each subject plus a progress tracker.',
 ui='''<form id="bl-form" novalidate><div class="row"><label class="f wide"><span>Subject</span><input id="name" type="text" maxlength="60"></label><label class="f"><span>Exam date</span><input id="date" type="date"></label>
<label class="f"><span>Priority</span><select id="pri"><option value="high">High</option><option value="medium" selected>Medium</option><option value="low">Low</option></select></label></div>
<label class="f"><span>Topics, one per line</span><textarea id="topics" rows="5" maxlength="8000"></textarea></label>
<div class="actions"><button type="submit" class="btn btn-primary">Add subject</button></div><div id="err" class="alert" role="alert" hidden></div></form>
<h2>Today’s plan</h2><div class="row"><label class="f narrow"><span>Hours per day (optional)</span><input id="hours" type="number" min="0" max="16" step="0.5" inputmode="decimal"></label></div><div id="plan"></div>
<h2>Subjects and progress</h2><ul id="list" class="items"></ul>''' + storage('Delete all subjects'),
 steps=['Add each pending subject with its exam date, priority and topic list.','Optional: enter how many hours you can study per day to see a suggested time split.','Follow “Today’s plan”. Tick topics as you finish them; the plan updates.','Add new topics to a subject at any time.'],
 formula='<div class="formula">daily target = ⌈ topics remaining ÷ days until exam ⌉</div><div class="formula">suggested time = daily hours × (remaining topics × priority weight) ÷ Σ(all subjects)</div><p>Priority weights are High 3, Medium 2, Low 1. Days until exam counts days from today up to the day before the exam. The time split is a suggestion, not a rule.</p>',
 faqs=[('What if the plan looks impossible?','You are warned when a subject needs more than 6 topics a day. Prioritise high-weight topics, drop low-value ones, or ask a teacher which to focus on.'),
       ('Is my data saved?','Yes, only in this browser. Use “Delete all subjects” to remove it.')],
 related=['timetable','countdown','pomodoro'])

tool(slug='budget', name='Student Budget Calculator', cat='finance', icon='budget',
 short='Monthly budget, expenses and remaining balance.',
 kw='student budget calculator monthly expenses money food transport rent',
 title='Student Monthly Budget Calculator | StudentPocket',
 meta='Plan your monthly student budget: enter your budget and expenses by category to see total spent, remaining balance and percentage used.',
 h1='Student Budget Calculator',
 lead='Enter your monthly budget and plan expenses by category. You get the total, the remaining balance and what share of the budget each category uses. Categories are fully editable.',
 ui=form('bd-form', '''<div class="row"><label class="f"><span>Monthly budget</span><input id="budget" type="number" min="0" step="any" inputmode="decimal"></label></div>
<div id="rows" class="stack"></div><div class="actions"><button type="button" id="add" class="btn">+ Add category</button></div>
<label class="inline"><input type="checkbox" id="remember"> Remember these numbers on this device</label>''', 'Calculate budget') + storage('Delete saved budget', 'Nothing is saved unless you tick “Remember”. Saved data stays in this browser only.'),
 steps=['Enter your total monthly budget (any currency).','Fill in an amount for each category, rename them, or add your own.','Press “Calculate budget” to see the balance and category shares.','Tick “Remember” only if you want the numbers saved on this device.'],
 formula='<div class="formula">total expenses = Σ category amounts</div><div class="formula">remaining = budget − total expenses</div><div class="formula">% spent = total expenses ÷ budget × 100</div>',
 faqs=[('Is my financial information stored?','Not by default. It is only saved in your own browser if you tick “Remember”, and never uploaded.'),('Which currency does it use?','Any. The calculator only does arithmetic.')],
 related=['percentage','assignment','timetable'])

tool(slug='typing', name='Typing Speed Test', cat='study', icon='typing',
 short='Measure WPM and accuracy at three difficulty levels.',
 kw='typing speed test wpm accuracy words per minute keyboard practice',
 title='Typing Speed Test – WPM & Accuracy | StudentPocket',
 meta='Free typing speed test with easy, medium and hard texts, 30 to 120 second timers, words per minute, accuracy and error counts.',
 h1='Typing Speed Test',
 lead='Type the text shown as quickly and accurately as you can. The timer starts when you press your first key; at the end you see WPM, accuracy and character counts.',
 ui='''<div class="row"><label class="f"><span>Difficulty</span><select id="level"><option value="easy">Easy – common words</option><option value="medium" selected>Medium – longer words</option><option value="hard">Hard – sentences with punctuation</option></select></label>
<label class="f"><span>Duration</span><select id="duration"><option value="30">30 seconds</option><option value="60" selected>60 seconds</option><option value="120">120 seconds</option></select></label>
<div class="f narrow"><span>Time left</span><strong id="time" style="font-size:1.4rem">60s</strong></div></div>
<div id="text" class="typing-text" aria-label="Text to type"></div>
<label class="f"><span>Type here</span><textarea id="input" rows="3" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea></label>
<div class="actions"><button type="button" id="restart" class="btn btn-primary">Restart</button></div><div id="out" class="result" aria-live="polite" hidden></div>''',
 steps=['Choose a difficulty and duration.','Click the typing box and start typing the text. The timer begins on your first key.','Green letters are correct, red are mistakes. Pasting is disabled.','When time ends (or you finish the text) see your results. Press Restart for new text.'],
 formula='<div class="formula">WPM = (correct characters ÷ 5) ÷ minutes</div><div class="formula">accuracy = correct characters ÷ total typed characters × 100</div><p>A “word” is counted as five characters, the standard used by typing tests. Accuracy is measured on your final text, so corrected mistakes do not count against you.</p>',
 faqs=[('What is a good typing speed?','Many people type 35–45 WPM on average. Speed matters less than accuracy at first; speed follows with practice.'),('Why is my WPM different on other sites?','Sites use different texts and rules, for example whether corrected mistakes count.')],
 related=['pomodoro','topic-picker','timetable'])

tool(slug='topic-picker', name='Random Study Topic Picker', cat='study', icon='topic-picker',
 short='Can’t decide what to study? Let chance pick.',
 kw='random topic picker study what to study shuffle choose',
 title='Random Study Topic Picker – Decide What to Study | StudentPocket',
 meta='Enter your study topics and let the random picker choose one. Mark topics done, shuffle the list and reset anytime. Saved on your device.',
 h1='Random Study Topic Picker',
 lead='Too many topics and no idea where to start? Add them to the list and let the picker choose one. Mark it done and pick again.',
 ui='''<form id="add-form" novalidate><label class="f"><span>Add topics, one per line</span><textarea id="new" rows="4"></textarea></label><div class="actions"><button type="submit" class="btn">Add to list</button></div><div id="err" class="alert" role="alert" hidden></div></form>
<div class="card" style="margin:12px 0"><div class="pick" id="pick" aria-live="polite"></div><div class="actions center"><button type="button" id="pick-btn" class="btn btn-primary">Pick a topic</button><button type="button" id="mark" class="btn" hidden>Mark as done</button></div></div>
<div class="actions"><button type="button" id="shuffle" class="btn btn-sm">Shuffle list</button><button type="button" id="rm-done" class="btn btn-sm" hidden>Remove completed topics</button><span id="count" class="meta"></span></div><ul id="list" class="items"></ul>''' + storage('Delete topic list'),
 steps=['Type or paste your topics, one per line, and press “Add to list”.','Press “Pick a topic”. Only topics not yet done can be picked, and it avoids repeating the last pick when possible.','Press “Mark as done” when you finish.','Use Shuffle to reorder or “Remove completed topics” to tidy up.'],
 formula='<p>Each pick chooses uniformly at random from the topics not marked done. Shuffling uses the Fisher–Yates algorithm.</p>',
 faqs=[('Is it truly random?','It uses your browser’s random number generator, which is fine for choosing what to study.'),('Is the list saved?','Yes, in this browser only. You can delete it at any time.')],
 related=['backlog','pomodoro','timetable'])

BY_SLUG = {t['slug']: t for t in TOOLS}
POPULAR = ['cgpa', 'attendance', 'percentage', 'marks', 'pomodoro', 'timetable']
NEW = ['backlog', 'budget', 'typing', 'topic-picker']
PICKS = ['attendance', 'cgpa', 'pomodoro', 'countdown']
GUIDES = [
 ('attendance-percentage-guide', 'How to calculate attendance percentage', 'The formula, a worked example, and how to plan which classes to attend.'),
 ('cgpa-gpa-percentage-guide', 'CGPA, GPA and percentage: what is the difference?', 'Why the same marks can map to different numbers at different institutions.'),
 ('study-timetable-guide', 'How to make a study timetable that you will follow', 'Practical rules for realistic schedules, breaks and revision.'),
]
