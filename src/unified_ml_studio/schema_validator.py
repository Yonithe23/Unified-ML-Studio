import pandas as pd

from src.unified_ml_studio.common import read_yaml


def validate_schema(
    df: pd.DataFrame,
    schema_path: str = "config/schema.yaml",
) -> dict:
    schema = read_yaml(schema_path)

    expected_columns = schema.columns
    expected_order = schema.column_order
    expected_count = schema.column_count

    actual_columns = list(df.columns)

    report = {
        "status": "passed",
        "column_count_match": len(actual_columns) == expected_count,
        "column_order_match": actual_columns == expected_order,
        "missing_columns": [],
        "extra_columns": [],
        "dtype_mismatches": {},
    }

    report["missing_columns"] = [
        col for col in expected_columns if col not in actual_columns
    ]

    report["extra_columns"] = [
        col for col in actual_columns if col not in expected_columns
    ]

    for col, expected_dtype in expected_columns.items():
        if col in df.columns:
            actual_dtype = str(df[col].dtype)

            if actual_dtype != expected_dtype:
                report["dtype_mismatches"][col] = {
                    "expected": expected_dtype,
                    "actual": actual_dtype,
                }

    if (
        report["missing_columns"]
        or report["extra_columns"]
        or report["dtype_mismatches"]
        or not report["column_count_match"]
        or not report["column_order_match"]
    ):
        report["status"] = "failed"

    return report