import pandas as pd


def apply_feature_engineering(df: pd.DataFrame) -> tuple[pd.DataFrame, dict]:
    processed_df = df.copy()

    report = {
        "missing_values_handled": [],
        "categorical_columns_encoded": [],
        "datetime_features_created": [],
        "low_variance_columns_removed": [],
        "status": "completed",
    }

    # Handle missing values
    for column in processed_df.columns:
        if processed_df[column].isnull().sum() > 0:
            if pd.api.types.is_numeric_dtype(processed_df[column]):
                processed_df[column] = processed_df[column].fillna(
                    processed_df[column].median()
                )
            else:
                processed_df[column] = processed_df[column].fillna(
                    processed_df[column].mode()[0]
                )

            report["missing_values_handled"].append(column)

    # Encode categorical columns
    categorical_columns = processed_df.select_dtypes(
        include=["object", "category"]
    ).columns.tolist()

    for column in categorical_columns:
        processed_df[column] = processed_df[column].astype("category").cat.codes
        report["categorical_columns_encoded"].append(column)

    # Create datetime features
    for column in df.columns:
        if "date" in column.lower() or "time" in column.lower():
            processed_df[column] = pd.to_datetime(
                processed_df[column],
                errors="coerce",
            )

            processed_df[f"{column}_year"] = processed_df[column].dt.year
            processed_df[f"{column}_month"] = processed_df[column].dt.month
            processed_df[f"{column}_day"] = processed_df[column].dt.day

            processed_df = processed_df.drop(columns=[column])

            report["datetime_features_created"].extend(
                [
                    f"{column}_year",
                    f"{column}_month",
                    f"{column}_day",
                ]
            )

    # Remove low-variance columns
    for column in processed_df.columns:
        if processed_df[column].nunique() <= 1:
            processed_df = processed_df.drop(columns=[column])
            report["low_variance_columns_removed"].append(column)

    return processed_df, report