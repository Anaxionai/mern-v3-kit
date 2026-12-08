# Set up your Windows laptop

This guide sets up a Windows 11 laptop for the whole MERN-V3 course.
Everything runs on Windows, and **Git Bash is your terminal**, inside VS Code.
Steps 1 to 3 belong to week 1 (Launchpad tasks 4 and 6), and Steps 4 to 11 to week 2: Steps 4 to 7 to Launchpad task 27 ("Finish the laptop, part 1") and Steps 8 to 11 to task 28 ("Finish the laptop, part 2"). The last part lists the tools you install later in the course, with the week you first need each. After each step, run its check before you go on.

The versions the course uses are in [`VERSIONS.md`](../VERSIONS.md).

## Before you start

- **Windows 11, version 23H2 or newer.** Press Windows+R, type `winver` and press Enter to see your version. Docker Desktop needs 23H2 or newer.
- **At least 8 GB of memory** and **20 GB of free disk space** (the cloud lab's images and Kubernetes need room later).
- **Virtualisation turned on.** Open Task Manager, select Performance, then CPU. It must say `Virtualization: Enabled`. If it says Disabled, ask your mentor to turn on Intel VT-x or AMD SVM in the laptop's BIOS.
- **An administrator account** on the laptop, because the installers change system settings.
- Keep the charger plugged in. If your laptop does not run Windows, ask your mentor for the matching steps.

## Where each tool lives

| Tool | Where it runs | When you install it |
|---|---|---|
| Git and Git Bash | Windows | Week 1, Launchpad task 4 |
| VS Code | Windows | Week 1, Launchpad task 6 |
| Node.js 26 LTS and npm | Windows | Week 1, Launchpad task 6 |
| Git Bash as VS Code's default terminal | Windows | Week 2, Launchpad task 27 |
| The course kit | Windows, in your home folder: `~/mern-v3-kit` | Week 2, Launchpad task 27 |
| WSL 2 (a Linux system inside Windows) | Windows; Docker Desktop runs on it | Week 2, Launchpad task 28 |
| Docker Desktop | Windows, with the WSL 2 engine | Week 2, Launchpad task 28 |
| AWS CLI, act, k6, OpenTofu, Trivy, k3d, kubectl, Helm | Windows | Later: see "Tools you install later" |

You first use Docker in week 3, when the map weeks start the cloud lab. Run every course command in **Git Bash**, unless a step says PowerShell.
You never install Python, MongoDB, Redis or PostgreSQL on Windows: Docker runs them in containers. Because no Python runs on the laptop, Windows' **Smart App Control** setting does not matter for this course; leave it as it is.

## Part 1, week 1: Git, VS Code and Node.js

### Step 1: Git for Windows (task 4)

Install Git from https://git-scm.com/downloads/win with the default options. Those options include Git Bash and Git Credential Manager (for signing in to GitHub). Or, in PowerShell:

```powershell
winget install -e --id Git.Git
```

Check it in Git Bash (Start menu, then Git Bash):

```bash
git --version
```

You see `git version 2.` and more numbers. Any version from 2.45 is fine.

### Step 2: VS Code (task 6)

Install VS Code from https://code.visualstudio.com/download with the default options. Open it once to check that it starts.

Two extensions help in this course. Select **Extensions** (Ctrl+Shift+X), search for each and install it:

- **ESLint** (from Microsoft): shows lint errors as you type, from P1.
- **Prettier - Code formatter** (from Prettier): formats your files on save, from P1.

**Open Git Bash inside VS Code.** Open a new terminal (Terminal, then New Terminal in the top menu). In the terminal panel, select the small arrow next to the **+** button, and choose **Git Bash** from the list. A Git Bash terminal opens; its prompt shows `MINGW64`. In Step 4 you make it the default.

Check it in that Git Bash terminal: `code --version` prints a version number.

### Step 3: Node.js 26 LTS and npm (task 6)

Node.js runs JavaScript and TypeScript outside a browser. npm, which comes with it, installs packages. The course uses the **LTS** (long-term support) version named in [`VERSIONS.md`](../VERSIONS.md): Node.js 26.

Use **one** of these two ways.

**The installer (recommended).**

1. Open https://nodejs.org/en/download and choose **v26 (LTS)**, **Windows** and **x64**. Download the **Windows Installer (.msi)**.
2. Run it with the default options. Leave **Automatically install the necessary tools** (the tools for native modules) unticked: this course does not need them.

**Or winget**, in PowerShell:

```powershell
winget install --id OpenJS.NodeJS.LTS --exact
```

`OpenJS.NodeJS.LTS` installs the newest LTS version, which is v26 (checked on 25 November 2026).

Then close every terminal and VS Code, and open them again. Check it:

```bash
node --version
npm --version
```

`node --version` prints `v26.` and more numbers. `npm --version` prints `11.` and more.

In PowerShell, `npm` may say that running scripts is disabled. Type `npm.cmd` there instead, or use Git Bash, which has no such rule.

## Part 2, week 2 (tasks 27 and 28): Git Bash, the kit, WSL 2 and Docker Desktop

Steps 4 to 7 belong to task 27 and run in Git Bash. Steps 8 to 11 belong to task 28: Steps 8 to 10 install WSL 2 and Docker Desktop, and only the `wsl` commands there run in PowerShell.

### Step 4: Make Git Bash the terminal in VS Code

1. In VS Code, press Ctrl+Shift+P and type `Terminal: Select Default Profile`.
2. Choose **Git Bash**.

This is the same as the setting `"terminal.integrated.defaultProfile.windows": "Git Bash"`. From here on, every task uses Git Bash in VS Code unless a step names another terminal.

Check it: open a new terminal (Terminal, then New Terminal in the top menu). The prompt shows `MINGW64`, and `uname -s` prints a line that starts with `MINGW64`.

### Step 5: Line endings

Windows ends each line of a text file with two characters (CRLF), and Linux ends it with one (LF).
Linux containers and servers need LF: a script saved with CRLF fails inside a container with errors such as `$'\r': command not found`, and Prettier reports every line as changed.

1. In VS Code, open **Settings** (Ctrl+,) and search for `eol`.
2. Set **Files: Eol** to `\n`. This is the setting `"files.eol": "\n"`.

Check it: open a new file. The status bar at the bottom right shows `LF`, not `CRLF`. In Git Bash, this prints the setting:

```bash
grep eol "$APPDATA/Code/User/settings.json"
```

Each of your repositories also gets a `.gitattributes` file at its root with the line `* text=auto eol=lf`, so Git checks files out with LF too. Task 27 adds it, with a `.gitignore`, to your course repository. The course kit has its own.

### Step 6: Node.js in Git Bash, and the rupee sign

Check that Git Bash finds Node.js, and that it prints `₹` through a pipe (P1 prints rupee amounts):

```bash
node --version
npm --version
node -e "console.log('₹ ok')" | cat
```

You see the two versions, then `₹ ok`. If `node` is not found, close every terminal and VS Code and open them again.

### Step 7: Clone the course kit

In Git Bash:

```bash
cd ~ && git clone https://github.com/Anaxionai/mern-v3-kit.git
```

This makes the folder `~/mern-v3-kit`, which is `C:\Users\<your name>\mern-v3-kit`.
Keep it next to your course repository, never inside it. When a task says so, update it with `git pull` in that folder.

Check it: `ls ~/mern-v3-kit` lists `README.md`, `VERSIONS.md`, `setup`, `cloudlab` and the other kit folders.

### Step 8: WSL 2

WSL 2 runs a real Linux system inside Windows. Docker Desktop uses it to run containers.
Open **PowerShell as administrator** (right-click PowerShell and choose "Run as administrator") and run:

```powershell
wsl --install
```

Restart the laptop when it asks. If Ubuntu opens and asks for a user name and a password, choose a short name, such as `asha`, and a password you will remember. The course does not need Ubuntu, so you can close it after this.

Check it in PowerShell:

```powershell
wsl --version
wsl -l -v
```

`wsl --version` shows `WSL version: 2.` and more numbers: it must be 2.1.5 or newer. If it is older, run `wsl --update`.

### Step 9: Limit WSL 2's memory with `.wslconfig`

Docker Desktop runs inside WSL 2, so this limit keeps Docker and every container to 4 GB.
That leaves enough memory for Windows, VS Code, your browser and your Node apps on an 8 GB laptop.

In Git Bash, copy the kit's example into your Windows user folder as `.wslconfig`, and read it:

```bash
cp ~/mern-v3-kit/setup/wslconfig.example ~/.wslconfig
cat ~/.wslconfig
```

- `memory=4GB`: WSL 2 and Docker may use at most 4 GB. On a laptop with 16 GB of memory, change it to `memory=8GB` (open the file with `code ~/.wslconfig`).
- `swap=2GB`: when Linux needs more memory, it uses up to 2 GB of disk as slower, extra memory.
- `autoMemoryReclaim=gradual`: memory Linux no longer uses goes back to Windows, a little at a time.

Then, in PowerShell, stop WSL so that it starts again with the limit:

```powershell
wsl --shutdown
```

Wait 8 seconds before you start Docker Desktop again. You check the limit in Step 10, once Docker Desktop runs.

### Step 10: Docker Desktop

Docker Desktop runs containers on Windows, using WSL 2. The course runs MongoDB, Redis, PostgreSQL, the cloud emulators, the kit's data generators and, from P7, your own apps in containers.
**Licence:** Docker Desktop is free under the Personal plan for individual learning. It is also free for small businesses with fewer than 250 employees and less than $10 million in yearly revenue.

1. Download **Docker Desktop for Windows (x86_64)** from https://docs.docker.com/desktop/setup/install/windows-install/. (`winget install --id Docker.DockerDesktop --exact` in PowerShell installs the same.)
2. Run the installer. Keep **Use WSL 2 instead of Hyper-V** ticked, then finish. Restart the laptop if it asks.
3. Start **Docker Desktop** from the Start menu.
4. Accept the Docker Subscription Service Agreement. Signing in is optional: you may skip it.
5. Wait until the bottom left of the Docker Desktop window says **Engine running**.

Check it in Git Bash:

```bash
docker run hello-world
docker compose version
docker info | grep "Total Memory"
```

- `docker run hello-world` prints `Hello from Docker!` and a few lines that explain what happened.
- `docker compose version` prints `Docker Compose version` and a number.
- `Total Memory` is about `3.8GiB`: that is your 4 GB limit from Step 9. If it shows more, run `wsl --shutdown` in PowerShell, wait 8 seconds and start Docker Desktop again.

Docker Desktop must be running whenever you use Docker. Start it from the Start menu after you restart the laptop.

### Step 11: Git Bash and Docker: the path rule

Git Bash changes any word that looks like a Linux path, such as `/etc` or `/tmp/file.json`, into a Windows path before Docker sees it.
So this command fails, because Docker receives `C:/Program Files/Git/etc`:

```bash
docker run --rm alpine ls /etc
```

When a `docker` or `kubectl` command names a path inside a container, put `MSYS_NO_PATHCONV=1` in front of it. This works:

```bash
MSYS_NO_PATHCONV=1 docker run --rm alpine ls /etc
MSYS_NO_PATHCONV=1 docker run --rm -v "$PWD":/work alpine ls /work
```

- Put `MSYS_NO_PATHCONV=1` in front of one command at a time. Never set it for the whole terminal with `export`: then other commands that take a path break.
- With the prefix, give files on your laptop as relative paths, such as `data/stations.json`, or as `"$PWD"`, not `~/...`.
- You do not need it for paths inside quotes after `sh -c`, such as `docker exec web sh -c 'ls /tmp'`, or for paths inside a Compose file.
- Interactive commands such as `docker exec -it ...` work in VS Code's terminal. In the separate Git Bash window, put `winpty` in front if you see `the input device is not a TTY`.

## Final check

Run these in Git Bash, in VS Code's terminal. Compare each line with the "You see" column.

| Command | You see |
|---|---|
| `git --version` | `git version 2.` and more |
| `node --version` | `v26.` and more |
| `npm --version` | `11.` and more |
| `node -e "console.log('₹ ok')" \| cat` | `₹ ok` |
| `docker run hello-world` | `Hello from Docker!` |
| `docker info \| grep "Total Memory"` | about `3.8GiB` (or about `7.7GiB` with `memory=8GB`) |
| `cat ~/.wslconfig` | `memory=4GB` and `swap=2GB` |
| `ls ~/mern-v3-kit` | `README.md`, `VERSIONS.md` and the kit folders |

## Tools you install later

Install each one when its week comes, not now. Every line runs in PowerShell or Git Bash; after an install, close VS Code and open it again so Git Bash finds the new command. The exact versions are in [`VERSIONS.md`](../VERSIONS.md).

| Week | Tool | Install | Check |
|---|---|---|---|
| 3 (the map weeks) | AWS CLI v2 | `winget install -e --id Amazon.AWSCLI` | `aws --version`; then the `floci` profile in [`../cloudlab/aws/README.md`](../cloudlab/aws/README.md) |
| 5 (P1) | act, to run GitHub Actions workflows on your laptop | `winget install -e --id nektos.act` | `act --version` |
| 12 (P7) | k6, for load tests (optional: P7 runs it in Docker as `grafana/k6`) | `winget install -e --id GrafanaLabs.k6` | `k6 version` |
| 19 (P11) | OpenTofu | `winget install -e --id OpenTofu.Tofu --version 1.13.9` | `tofu version` |
| 19 (P11) | Trivy (optional: P11 runs it in Docker as `aquasec/trivy`) | `winget install -e --id AquaSecurity.Trivy` | `trivy --version` |
| 20 (P12) | k3d | `winget install -e --id k3d.k3d --version 5.9.0` | `k3d version`; then [`../cloudlab/k3d/README.md`](../cloudlab/k3d/README.md) |
| 20 (P12) | kubectl | `winget install -e --id Kubernetes.kubectl --version 1.35.4` | `kubectl version --client` |
| 20 (P12) | Helm | `winget install -e --id Helm.Helm --version 4.3.2` | `helm version` |

A coding agent comes in week 26 (CP3): [`coding-agent.md`](coding-agent.md) sets one up.

## Ubuntu (optional)

`wsl --install` may also install Ubuntu. The course does not need it, because every tool runs on Windows or in Docker.
You may use it to practise Linux commands: type `wsl` in PowerShell to open it, and `exit` to leave. In P13 and the capstone you use a real Ubuntu server in the cloud, over SSH from Git Bash.

## If something goes wrong

| What you see | What to do |
|---|---|
| `node`, `npm`, `code` or a newly installed tool is not recognised | The terminal was open before the install. Close every terminal and VS Code, then open them again. |
| `node --version` shows an older major version | An old Node.js is installed. Uninstall it in Windows Settings, Apps, then do Step 3 again. |
| `npm` in PowerShell says running scripts is disabled | Use `npm.cmd`, or use Git Bash. |
| `npm install` fails with `EACCES`, `EPERM` or a locked file | Close VS Code's other terminals and any running `npm run dev`, then run it again. Antivirus scans can lock `node_modules`: wait a minute and retry. |
| `npm warn install-scripts` at the end of an install | npm 11.20 skips packages' install scripts unless you allow them. It is only a warning: see "Install scripts" in [`VERSIONS.md`](../VERSIONS.md). |
| `wsl --install` says that virtualisation is off | Turn on Intel VT-x or AMD SVM in the BIOS. Ask your mentor if you are unsure. |
| Docker Desktop says WSL needs an update | Run `wsl --update` in PowerShell, then start Docker Desktop again. |
| `error during connect` or `Is the docker daemon running?` | Start Docker Desktop and wait for **Engine running**. |
| An error shows a path such as `C:/Program Files/Git/...` | Add `MSYS_NO_PATHCONV=1` in front of the `docker` command (Step 11). |
| `the input device is not a TTY` | Run the command in VS Code's terminal, or put `winpty` in front of it. |
| `₹` prints as `?` or strange characters | Run the command in VS Code's Git Bash terminal, and check the file is saved as UTF-8 (status bar). |
| `$'\r': command not found` or `bad interpreter` | The file has CRLF line endings. In VS Code, select `CRLF` in the status bar, choose `LF` and save. Then do Step 5. |
| `port is already allocated` for 27017 | Another MongoDB runs on your laptop. Stop the `MongoDB` service in Windows Services, or stop the other lab (see [`../cloudlab/README.md`](../cloudlab/README.md)). |
| The laptop is slow while Docker runs | Check Step 9, and stop the cloud lab when you are not using it. |
