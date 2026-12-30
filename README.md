## Overview

Form Forge is a lightweight, offline C# Windows Forms IDE modeled on Visual Studio 2010. It is built for high school students learning desktop application development: design a form, write the code, and build an executable, all without Visual Studio, the .NET SDK, or an internet connection.

## Features

| | |
|---|---|
| **Visual designer** | Windows Forms design surface with drag-and-drop |
| **Toolbox** | 21 controls, organized into collapsible categories |
| **Familiar interface** | Menu structure modeled on Visual Studio 2010 |
| **Built-in compiler** | Embedded Roslyn-based C# compiler |
| **Standalone output** | Builds `.exe` files |
| **Offline** | No internet connection or additional downloads required |

## Supported Controls

| Category | Controls |
|:---|:---|
| **Common Controls** | `Button` `CheckBox` `ComboBox` `DateTimePicker` `Label` `LinkLabel` `ListBox` `NumericUpDown` `PictureBox` `ProgressBar` `RadioButton` `TextBox` |
| **Containers** | `GroupBox` `Panel` `TabControl` |
| **Menus & Toolbars** | `MenuStrip` `StatusStrip` |
| **Data** | `DataGridView` |
| **Components** | `Timer` |
| **Dialogs** | `FolderBrowserDialog` `OpenFileDialog` |

## Installation

Download the latest version from the [Releases](../../releases/latest) page.

| Package | File | Notes |
|:---|:---|:---|
| **Installer** | `FormForge-Setup-1.0.0-x64.exe` | Offline setup with an Arabic (right-to-left) interface |
| **Portable** | `FormForge-1.0.0-x64.zip` | Extract and run, no installation required |

> **Note:** SHA-256 checksums are published on the release page. To verify a download, run `Get-FileHash <file>` in PowerShell and compare the result.

### Requirements

- Windows 10 version 1607 or later, or Windows 11 (x64)
- .NET Framework 4.6.2 or later (included with the Windows versions above)

## Getting Started

1. Install Form Forge, or extract the portable archive, and start the application.
2. Create a new project.
3. Drag controls from the Toolbox onto the form.
4. Write the C# code for your application.
5. Build the project to produce an executable.

Projects are saved with the `.ffproj` extension.

## Architecture

| Component | Technology |
|:---|:---|
| **Host application** | Native C++17 / Win32, statically linked CRT |
| **Compiler helper** | Roslyn (embedded), targeting .NET Framework 4.0 (default) or 4.6.2 |
| **Installer** | Inno Setup 7 |

## Feedback

Please report bugs and suggest improvements through [GitHub Issues](../../issues). Include your Windows version and the steps needed to reproduce the problem.

## Licensing

Form Forge is open source. Licenses for third-party components are listed in the `THIRD_PARTY_NOTICES` file distributed with the application.

---

*Form Forge is an independent project and is not affiliated with or endorsed by Microsoft. Visual Studio, Windows, and .NET are trademarks of the Microsoft group of companies.*
