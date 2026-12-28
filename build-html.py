import argparse
from pathlib import Path
import shutil


ROOT = Path(__file__).resolve().parent
SOURCES = ("art", "cast", "vault", "game")
PAGE = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Dead Letter</title>
<style>
body{{margin:0;background:#081323;overflow:hidden;-webkit-user-select:none}}
canvas{{display:block;position:absolute;inset:0;margin:auto;width:min(100vw,160vh);height:min(100vh,62.5vw)}}
</style>
</head>
<body>
{loading_screen}
<canvas></canvas>
<script>window.onerror=(message,url,line)=>window.report=message+" "+line</script>
{game_script}
</body>
</html>
'''


def main():
    parser = argparse.ArgumentParser(description="Build the Dead Letter game page.")
    parser.add_argument("output", type=Path)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--browser", action="store_true")
    mode.add_argument("--test-source", type=Path)
    args = parser.parse_args()

    sources = [(ROOT / "src" / f"{name}.js").read_text(encoding="utf-8") for name in SOURCES]
    if args.test_source:
        sources.append(args.test_source.read_text(encoding="utf-8"))
    script = "\n".join(sources)

    args.output.parent.mkdir(parents=True, exist_ok=True)
    if args.browser:
        directory = args.output.parent
        shutil.copyfile(ROOT / "web" / "loading.js", directory / "loading.js")
        (directory / "game.js").write_text(script, encoding="utf-8")
        loading_screen = (ROOT / "web" / "loading.html").read_text(encoding="utf-8")
        game_script = ""
    else:
        loading_screen = ""
        game_script = f"<script>{script}</script>"

    args.output.write_text(
        PAGE.format(loading_screen=loading_screen, game_script=game_script),
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
