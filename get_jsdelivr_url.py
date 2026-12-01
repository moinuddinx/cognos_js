
"""
Generate a jsDelivr URL using the current Git repository.

Usage:
    python get_jsdelivr_url.py --save
        Add, commit, push changes, and print the CDN URL.

    python get_jsdelivr_url.py --url
        Print only the latest CDN URL.
"""

import argparse
import subprocess
import sys


JS_FILE = "sales_test.js"
COMMIT_MESSAGE = "update"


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

    repository = (
        remote.replace("https://github.com/", "")
        .replace("git@github.com:", "")
        .removesuffix(".git")
    )

    return (
        f"https://cdn.jsdelivr.net/gh/"
        f"{repository}@{commit}/{JS_FILE}"
    )


def save_changes():
    """Stage, commit, and push repository changes."""
    git("add", ".")

    result = subprocess.run(
        ["git", "diff", "--cached", "--quiet"]
    )

    if result.returncode == 0:
        print("No changes to commit.")
        return

    git("commit", "-m", COMMIT_MESSAGE)
    git("push")


def main():
    parser = argparse.ArgumentParser(
        description="Generate a jsDelivr URL from the current Git repository."
    )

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
