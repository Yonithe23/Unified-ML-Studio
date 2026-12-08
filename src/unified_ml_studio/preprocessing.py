from pathlib import Path

import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler


def preprocess_data(
    df: pd.DataFrame,
    target_column: str,
    output_dir: str = "data/processed",
    test_size: float = 0.2,
    random_state: int = 42,
) -> dict:
    if target_column not in df.columns:
        raise ValueError(f"Target column not found: {target_column}")

    X = df.drop(columns=[target_column])
    y = df[target_column]

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=test_size,
        random_state=random_state,
    )

    numeric_columns = X_train.select_dtypes(include=["number"]).columns.tolist()

    scaler = StandardScaler()

    X_train[numeric_columns] = scaler.fit_transform(X_train[numeric_columns])
    X_test[numeric_columns] = scaler.transform(X_test[numeric_columns])

    output_path = Path(output_dir)
    output_path.mkdir(parents=True, exist_ok=True)

    X_train.to_csv(output_path / "X_train.csv", index=False)
    X_test.to_csv(output_path / "X_test.csv", index=False)
    y_train.to_csv(output_path / "y_train.csv", index=False)
    y_test.to_csv(output_path / "y_test.csv", index=False)

    return {
        "status": "completed",
        "target_column": target_column,
        "numeric_columns_scaled": numeric_columns,
        "train_rows": len(X_train),
        "test_rows": len(X_test),
        "saved_files": {
            "X_train": str(output_path / "X_train.csv"),
            "X_test": str(output_path / "X_test.csv"),
            "y_train": str(output_path / "y_train.csv"),
            "y_test": str(output_path / "y_test.csv"),
        },
    }