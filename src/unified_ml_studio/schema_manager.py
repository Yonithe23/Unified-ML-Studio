import pandas as pd

from src.unified_ml_studio.common import write_yaml


def generate_schema(
    df: pd.DataFrame,
    output_path: str = "config/schema.yaml",
) -> dict:
    schema = {
        "column_count": len(df.columns),
        "column_order": list(df.columns),
        "columns": {
            column: str(dtype)
            for column, dtype in df.dtypes.items()
        },
    }

    write_yaml(schema, output_path)

    return schema