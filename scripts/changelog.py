"""Build CHANGELOG.md from the commit history (newest first)."""
import os
import subprocess

OUTPUT = "CHANGELOG.md"
STATUSES = {"A": "added", "M": "modified", "D": "deleted", "R": "renamed", "C": "copied", "T": "type changed"}
MAX_FILES = 20


def git(*args):
    return subprocess.run(["git", "-c", "core.quotePath=false", *args],
                          check=True, capture_output=True, encoding="utf-8").stdout


def changed_files(sha):
    fields = git("show", "-m", "--first-parent", "--format=", "--name-status", "-z", sha).strip("\0\n").split("\0")
    result, i = [], 0
    while i < len(fields) and fields[i]:
        status = fields[i][0]
        count = 2 if status in "RC" else 1
        result.append(f"- {STATUSES.get(status, status)}: `{' → '.join(fields[i + 1:i + 1 + count])}`")
        i += 1 + count
    return result


def main():
    repo = os.environ.get("GITHUB_REPOSITORY", "Viaanz/QA-Core")
    out = ["# Changelog", "", "Generated automatically after every push. Do not edit by hand.", ""]
    for sha in git("log", "--first-parent", "--format=%H").split():
        author, date, subject, body = git(
            "show", "-s", "--date=format:%Y-%m-%d %H:%M", "--format=%an%x00%ad%x00%s%x00%b", sha).split("\0", 3)
        files = changed_files(sha)
        # Skip the workflow's own changelog updates.
        if author == "github-actions[bot]" and len(files) == 1:
            continue
        out += [f"## {subject}", "", f"{date} · {author} · [`{sha[:7]}`](https://github.com/{repo}/commit/{sha})", ""]
        out += [body.strip() or "_No description provided for this commit._", ""]
        if files:
            out += ["**Files:**", "", *files[:MAX_FILES]]
            if len(files) > MAX_FILES:
                out.append(f"- …and {len(files) - MAX_FILES} more")
            out.append("")
    with open(OUTPUT, "w", encoding="utf-8") as f:
        f.write("\n".join(out))


if __name__ == "__main__":
    main()
