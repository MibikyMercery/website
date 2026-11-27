
# Platform detection.
ifeq (${OS}, Windows_NT)
    # Confirmed Windows (cmd.exe/PowerShell).
    PLATFORM := WINDOWS
else
    # Not Windows cmd.exe; check via `uname -s` (Unix-like shells).
	# Get OS name (e.g., Linux, Darwin).
    UNAME_S := $(shell uname -s 2>/dev/null)

    # Detect Unix-like systems (Linux/macOS).
    ifeq (${UNAME_S}, Linux)
        PLATFORM := LINUX
    else ifeq (${UNAME_S}, Darwin)  # macOS uses "Darwin".
        PLATFORM := MACOS
    # Detect Windows subsystems (MINGW64, CYGWIN, etc.).
    else ifneq ($(filter MINGW%,${UNAME_S}),)  # Git Bash/MinGW.
        PLATFORM := WINDOWS
    else ifneq ($(filter CYGWIN%,${UNAME_S}),)  # Cygwin.
        PLATFORM := WINDOWS
    else
        # Fallback: Assume Unix-like if unrecognized.
        PLATFORM := LINUX
    endif
endif


# Paths.
MODULES_FOLDER := node_modules


# Markers for main commands.
.PHONY: \
	run \
    clean \
    fix
.SILENT: \
	run \
	${MODULES_FOLDER} \
    clean \
    fix


# Targets.
run: ${MODULES_FOLDER}
	npm run dev

${MODULES_FOLDER}:
	$(info Installing Astro environment...)
	npm install astro@latest

clean:
ifeq (${PLATFORM}, WINDOWS)
	if exist ".\.astro" rd /s /q .astro
else
	rm -rf .astro
endif

fix:
	npm audit fix --force
