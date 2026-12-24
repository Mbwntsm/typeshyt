## why?
So, I create a lot of random folders with random names and files, keeping in mind that they're probably never going to matter anyway. I'm not even going to look at them again... or so I think.

But sometimes, I actually need to go back and find those files or directories. And guess what? I end up spending a lot of time searching for them.

You might suggest simply listing all the directories and files along with their creation dates, or sorting them by recently created. And yea, I do that too, but it still takes quite a lot of time, especially when you have absolutely no clue what you're looking for.

I recently learned about Markdown and Googled this problem. Turns out, Markdown can actually handle this pretty easily\! Not through any application or anything, just a simple `.md` file containing information about your files and directories, along with their creation dates.

And the best part? You can do this with a simple `.txt` or `.org` file too, but I chose Markdown.

Using just plain terminal commands, you can actually turn this into a pretty useful, if not must-have, tool for your daily workflow.

Lol, enough yapping. Let me show you how I actually do this...

### I created this one file twizzy_help.md inside folder Home/twizz-memory
This file eventually gonna track record of my files 

so yea, nothing just add like this
```markdown
### December 06

#### Python Learning

- **File:** calculator.py
- **Location:** C:\\Users\\User\\projects\\python\\calculator.py
- **Purpose:** Basic calculator implementation
- **Tags:** #python #learning #calculator

#### Personal Notes

- **File:** linux-notes.md
- **Location:** C:\\Users\\User\\Documents\\linux-notes.md
- **Purpose:** Collection of useful Linux commands
- **Tags:** #linux #notes

```
### Now everytime you create any file or like folder you just list that folder here (aaah, almost!  almost! )

you might actually think this is so stupid idea... but it will eventually gonna save your time lemme show you how..

### aight! we created one file which keep our files record...

lets say billiondollar.py file created for absolutely nothing

```markdown

### December 7

#### BillionDollar .py file
- **File:** billiondollar.py
- **Location:** C:\\Users\\User\\hunbandz\\milibandz\\billiondollar.py
- **Purpose:** twizzy rich
- **Tags:** #dollar

### December 6
#### Python Learning

- **File:** calculator.py
- **Location:** C:\\Users\\User\\projects\\python\\calculator.py
- **Purpose:** Basic calculator implementation
- **Tags:** #python #learning #calculator

#### Personal Notes

- **File:** linux-notes.md
- **Location:** C:\\Users\\User\\Documents\\linux-notes.md
- **Purpose:** Collection of useful Linux commands
- **Tags:** #linux #notes

```
### alright, we just added this one newly created file
now,

### for window users
#### Display the Entire Registry
Get-Content "$HOME\twizz-memory\file-index.md"

#### Search for a Filename or keyword
Select-String -Path "$HOME\twizz-memory\file-index.md" -Pattern "calculator"

#### List All Registered File Categories
Select-String -Path "$HOME\twizz-memory\file-index.md" -Pattern "^#### "


#### search for a speicific file extension
Select-String -Path "$HOME\twizz-memory\file-index.md" -Pattern "\.py"

### Now the commands are too big you can create the alias or just store them together into the one file or just come again here and copy commands lol..


### what bout linux commands..?
they already have it

## but wait what if i just forgot about this file location too, lol chances are 