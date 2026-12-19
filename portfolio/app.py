import json
from pathlib import Path

from flask import Flask, abort, render_template

app = Flask(__name__)
DATA = Path(__file__).with_name("data") / "projects.json"


def projects():
    return json.loads(DATA.read_text(encoding="utf-8"))


@app.get("/")
def index():
    return render_template("index.html", projects=projects())


@app.get("/du-an/<slug>")
def detail(slug):
    project = next((item for item in projects() if item["slug"] == slug), None)
    if project is None:
        abort(404)

    images_dir = (Path(app.static_folder) / "images").resolve()

    def image_exists(filename):
        if not isinstance(filename, str) or not filename.startswith("images/"):
            return False

        image_path = (Path(app.static_folder) / filename).resolve()
        return image_path.is_relative_to(images_dir) and image_path.is_file()

    cover = next(
        (
            filename
            for filename in (project.get("cover_image"), project.get("card_image"))
            if image_exists(filename)
        ),
        None,
    )

    gallery = [
        item for item in (project.get("gallery") or [])
        if image_exists(item.get("image"))
    ]

    gallery_groups = {}
    for index, item in enumerate(gallery):
        group = item.get("group") or "Giao diện"
        gallery_groups.setdefault(group, []).append((index, item))

    return render_template(
        "detail.html",
        project=project,
        cover=cover,
        gallery=gallery,
        gallery_groups=gallery_groups,
    )

@app.errorhandler(404)
def missing(_error):
    return render_template("404.html"), 404
if __name__ == "__main__":
    app.run(debug=True)