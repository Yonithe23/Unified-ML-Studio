import pandas as pd


def profile_dataset(df: pd.DataFrame) -> dict:
    numeric_df = df.select_dtypes(include=["number"])

    profile = {
        "shape": {
            "rows": df.shape[0],
            "columns": df.shape[1],
        },
        "summary_statistics": df.describe(include="all").fillna("").to_dict(),
        "unique_values": df.nunique().to_dict(),
        "numeric_columns": numeric_df.columns.tolist(),
        "mean": numeric_df.mean().round(2).to_dict(),
        "median": numeric_df.median().round(2).to_dict(),
        "mode": df.mode().iloc[0].fillna("").to_dict()
        if not df.mode().empty
        else {},
        "standard_deviation": numeric_df.std().round(2).to_dict(),
        "minimum": numeric_df.min().to_dict(),
        "maximum": numeric_df.max().to_dict(),
        "correlation_matrix": numeric_df.corr().round(2).fillna("").to_dict(),
    }

    return profile