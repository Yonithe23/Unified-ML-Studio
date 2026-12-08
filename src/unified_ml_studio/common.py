from pathlib import Path
from typing import Any

import yaml
from box import ConfigBox


def read_yaml(path: str) -> ConfigBox:
    file_path = Path(path)

    if not file_path.exists():
        raise FileNotFoundError(f"YAML file not found: {path}")

    with open(file_path, "r", encoding="utf-8") as file:
        content = yaml.safe_load(file)

    return ConfigBox(content)


def write_yaml(data: dict[str, Any], path: str) -> None:
    file_path = Path(path)
    file_path.parent.mkdir(parents=True, exist_ok=True)

    with open(file_path, "w", encoding="utf-8") as file:
        yaml.dump(data, file, sort_keys=False)