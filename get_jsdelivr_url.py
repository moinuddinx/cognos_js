
"""
Generate a jsDelivr URL using the current Git repository.

Usage:
    python get_jsdelivr_url.py --save
    python get_jsdelivr_url.py --url
"""

import argparse
import subprocess
import sys


def git(*args):
    """Execute a Git command and return its output."""
    return subprocess.check_output(
        ["git", *args],
        text=True,
        stderr=subprocess.PIPE
    ).strip()


def get_jsdelivr_url():
    """Generate a commit-specific jsDelivr URL."""
    commit = git("log", "-1", "--format=%h")
    remote = git("remote", "get-url", "origin")
    branch = git("branch", "--show-current")

    repository = (
        remote.replace("https://github.com/", "")
        .replace("git@github.com:", "")
        .removesuffix(".git")
    )

    return (
        f"https://cdn.jsdelivr.net/gh/"
        f"{repository}@{commit}/{branch}.js"
    )


def save_changes():
    """Stage, commit, and push changes."""
    git("add", ".")

    result = subprocess.run(
        ["git", "diff", "--cached", "--quiet"]
    )

    if result.returncode == 0:
        print("No changes to commit.")
        return

    git("commit", "-m", "update")
    git("push")


def main():
    parser = argparse.ArgumentParser()
    group = parser.add_mutually_exclusive_group(required=True)

    group.add_argument("--save", action="store_true")
    group.add_argument("--url", action="store_true")

    args = parser.parse_args()

    try:
        if args.save:
            save_changes()

        print(get_jsdelivr_url())

    except subprocess.CalledProcessError as exc:
        print(
            exc.stderr or str(exc),
            file=sys.stderr
        )
        sys.exit(1)


if __name__ == "__main__":
    main()
