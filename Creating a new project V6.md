Creating a new project

Using the [instructions](https://docs.adonisjs.com/guides/installation) from the adonisjs page.

Ensure you have the Visual Studio Code terminal open. Click Terminal at the top of the VS Code window and choose new terminal.

![](./Creating%20a%20new%20project%20V6_images/image-001.png)

At the bottom of the VS Code screen, you should see the terminal. Make sure you are in the correct folder where you want your project to go.

Commands:

cd..

will go back a folder

cd foldername

will move into a folder in the terminal

md foldername

will create a new folder using the terminal

![](./Creating%20a%20new%20project%20V6_images/image-002.png)

Create a new folder

![](./Creating%20a%20new%20project%20V6_images/image-003.png)

Move into the new folder you just created

![](./Creating%20a%20new%20project%20V6_images/image-004.png)

The format for creating a new project from the AdonisJS site:

npm init adonisjs@latest hello-world

Some flags will need to be added so that our project setup is correct. We will add a starter kit using the --kit flag, mysql as the database using the --db flag and access token authentication using the --auth-guard flag

\# Create a project with API starter kit and access tokens guard

npm init adonisjs@latest StudentEnrolmentSystem -- --kit=api --auth-guard=access\_tokens --db=mysql

Make sure you have the project name correct.

![](./Creating%20a%20new%20project%20V6_images/image-005.png)

Choose API starter kit for your project using the keyboard and press enter once you have highlighted the correct one.

![A screen shot of a computer Description automatically generated](./Creating%20a%20new%20project%20V6_images/image-006.png)

Enter y when asked if you want to install dependencies using npm

![A screen shot of a computer Description automatically generated](./Creating%20a%20new%20project%20V6_images/image-007.png)

Note: If you get an error saying something about being unable to “fetch”, it means you are using an old version of node.js and need to update.

Your project should get created successfully.

![A computer screen shot of a program Description automatically generated](./Creating%20a%20new%20project%20V6_images/image-008.png)

Navigate into the project you just created by entering the command

cd StudentEnrolmentSystem

If you had a different name for your project, exchange it in the command above.

![A black background with white text Description automatically generated](./Creating%20a%20new%20project%20V6_images/image-009.png)

You can now open the folder you are in in the VS Code editor by using the command:

code .

This will open a new code window with the current folder in it as a project.

![A screen shot of a computer Description automatically generated](./Creating%20a%20new%20project%20V6_images/image-010.png)

![A screenshot of a computer Description automatically generated](./Creating%20a%20new%20project%20V6_images/image-011.png)

If you come back to this project later and want to open it. You can open VS Code, then click File > Open Folder

![](./Creating%20a%20new%20project%20V6_images/image-012.png)

Select the StudentEnrolmentSystem folder or whatever it was that you called it. Don’t select the outermost folder (in this case spsapi) as it won’t properly open your project in VS Code for display.

Click Select Folder to open it.

![](./Creating%20a%20new%20project%20V6_images/image-013.png)

It will then open your project correctly.

![A screenshot of a computer Description automatically generated](./Creating%20a%20new%20project%20V6_images/image-014.png)