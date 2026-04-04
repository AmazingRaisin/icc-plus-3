# Interactive CYOA Creator Remix
![Chrome](https://img.shields.io/badge/Chrome-49%2B-blue?logo=google-chrome&logoColor=white)
![Firefox](https://img.shields.io/badge/Firefox-45%2B-orange?logo=firefox-browser&logoColor=white)
![Edge](https://custom-icon-badges.demolab.com/badge/Edge-15%2B-green?logo=edge-white&logoColor=white)
![Safari](https://img.shields.io/badge/Safari-10%2B-lightgrey?logo=safari&logoColor=white)

DISCLAIMER: While ICC Remix builds off of ICC Plus 2, many of the features are not present in ICC Plus 2. Therefore, all issues that occur in ICC Remix should only be reported in ICC Remix's repo. Issues that occur in ICC Remix are not related to ICC Plus 2, and likewise, issues that occur in only ICC Plus 2 are not related to ICC Remix.

ICC Remix Local Build: [Local Download](https://www.dropbox.com/scl/fi/bwe3g6o5jgcm4dgqmq06o/ICCRemixLocal4.zip?rlkey=u1jwt1ehx4ox65a406h3dda0w&st=q0qlo3dw&dl=0)<br>

Original ICC Plus 2: [ICC Plus 2](https://hikawasisters.neocities.org/ICCPlus2/)<br>

Original ICC Plus: [ICC Plus](https://hikawasisters.neocities.org/ICCPlus/)<br>
<i>This version is no longer maintained.</i><br>

Original ICC Plus 2 Repository: [ICC Plus Repo](https://github.com/wahaha303/ICC-Plus-Svelte/)<br>

A direct remix of ICC Plus 2. Adding new features as listed below, and more:

## Logic-Based Requirements

Requirements are now written scripts to allow for deeper and more customizable logic. Any element that has the ability to have requirements can have multiple scripts attached to it at once. These scripts must all evaluate to true to allow the passing of the requirment check.

Some examples of scripts:

- `[/choice_1/] == 4` - If the choice with id 'choice_1' is selected
- `[/choice_A/] == 3 AND [/choice_B/] == 4` - If choice A is unselected and choice B is selected
- `{/var1/} == ({/var2/} / 3)` - If variable 1 is equal to variable 2 divided by 3

## Expression Toggles

Almost all options in menus/elements can have their modes toggled to 'expression mode'. You can write 'code'/expressions in the field when this mode is enabled which will evaluate to a value. This can allow for dynamic changes, such as style changes due to selecting a choice or altering the cost of a choice due to selecting another.

Some examples of written expressions:

- `{/var1/}` - returns the value of variable 1
- `2` - returns 2
- `hi` - returns the string "hi"
- `4 / (2 + 2)` - returns 1
- `[/choice_1/] == 4` - returns true/1 if choice 1 is selected, otherwise, 0/false
- `min(10, ({/var1/} + {/var2/}))` - returns either 10, or variable 1 plus variable 2. Whichever is smaller

## Background Improvements

All backgrounds can now be tiled if images, and the ability to add 9-slice styling to backgrounds allows for outside columns for better stylization.

## Score Priority

Scores can now be given a priority. Scores with higher priority will be used first before lower priority scores. This way, you can have a point type that gets spent before other point types are spent.

## Sound Effects & Music

Sound effects can be added to choices. These sound effects play once the choice is selected or un-selected.

You can also add music to your CYOA, and arrange the playback for the songs.

## Variables

Variables have been completely revamped. They now come in 4 different data types: Booleans, Strings, Floats, Ints. Ints are just whole numbers, floats are decimal numbers, strings are words, and booleans are just true or false.

Variables can be put in any text are with the syntax {/variable_id/}. This will dynamically show the variable value. So, when the variable changes, so will the text in the textbox where the {/variable_id/} is located.

Furthermore, you can set variables to random values. When the CYOA is opened for the first time, the variable will be set to a random value in the range you have set for it. This allows for unique play-throughs each time a CYOA is opened.

## New Element Types

Somewhat janky, but still included is a few new element types. These are the Freeform Choice, Freeform, Image Block, and Text Block.

Image Block is just a row that only stores an image.

Text Block is just a row that only stores text.

Freeform is a row that allows you to add images to it, and drag them around to place them in certain areas. It acts as a 'collage' element, allowing more visual customization.

Freeform Choice is the same as the freeform element, but in choice form. It allows you to add images to it, and customize where they are located within the choice's background. A potential use could be adding certain images, like stars into the background of a choice, or unique emblems into the background of a set of choices.

## Revamped UI

The UI was changed to be somewhat more simplistic. There is now a left sidebar where you can drag-and-drop elements directly into the CYOA. On the left is a screen size slider to test how your CYOA does at smaller screen sizes (such as mobile). You can drag it to the left to shrink the CYOA space.

## Simplified Export

No longer is there a need to directly download the CYOA viewer, take a giant chunk of text from the JSON file, and paste it into some random code.

You now only have to press the 'Export Playable Website' button to have a instantly playable CYOA which can be uploaded to any website. It is also playable locally by just double clicking the index.html file inside the ZIP.
