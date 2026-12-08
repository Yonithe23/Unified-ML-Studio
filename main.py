from pathlib import Path

from src.unified_ml_studio.data_loader import load_dataset
from src.unified_ml_studio.data_profiler import profile_dataset
from src.unified_ml_studio.feature_engineering import apply_feature_engineering
from src.unified_ml_studio.preprocessing import preprocess_data
from src.unified_ml_studio.report_generator import save_report
from src.unified_ml_studio.schema_manager import generate_schema
from src.unified_ml_studio.schema_validator import validate_schema
from src.unified_ml_studio.validator import validate_dataset


def main() -> None:
    dataset_path = "data/sample.csv"
    target_column = "salary"

    df = load_dataset(dataset_path)

    schema = generate_schema(df)
    schema_report = validate_schema(df)
    data_report = validate_dataset(df)
    eda_report = profile_dataset(df)

    processed_df, feature_report = apply_feature_engineering(df)

    Path("data/processed").mkdir(parents=True, exist_ok=True)
    processed_dataset_path = "data/processed/processed_data.csv"
    processed_df.to_csv(processed_dataset_path, index=False)

    preprocessing_report = preprocess_data(
        processed_df,
        target_column=target_column,
    )

    final_report = {
        "project": "Unified ML Studio",
        "dataset_path": dataset_path,
        "schema": schema,
        "schema_validation": schema_report,
        "data_validation": data_report,
        "eda_profile": eda_report,
        "feature_engineering": feature_report,
        "processed_dataset_path": processed_dataset_path,
        "preprocessing": preprocessing_report,
    }

    save_report(final_report)

    print("Pipeline completed successfully.")
    print("Schema saved to config/schema.yaml")
    print("Report saved to reports/report.json")
    print(f"Processed data saved to {processed_dataset_path}")


if __name__ == "__main__":
    main()