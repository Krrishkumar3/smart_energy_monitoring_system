import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score
import joblib
import os

def train_and_predict():
    print("--- IoT Smart Energy Monitoring: Machine Learning Prediction ---")
    
    # 1. Load the dataset
    data_path = os.path.join(os.path.dirname(__file__), 'sample_dataset.csv')
    try:
        df = pd.read_csv(data_path)
    except FileNotFoundError:
        print(f"Error: Could not find dataset at {data_path}")
        return

    # Prepare features (X) and target (y)
    # Features: average temperature and whether it's a weekend
    X = df[['avg_temperature', 'weekend']]
    y = df['daily_energy_kwh']

    # 2. Split data for evaluation
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    # 3. Train the Linear Regression Model
    model = LinearRegression()
    model.fit(X_train, y_train)

    # 4. Evaluate the model
    y_pred = model.predict(X_test)
    mae = mean_absolute_error(y_test, y_pred)
    r2 = r2_score(y_test, y_pred)

    print(f"Model Evaluation Metrics:")
    print(f"Mean Absolute Error (MAE): {mae:.2f} kWh")
    print(f"R-squared (R2): {r2:.2f}")

    # Save the model for future use in production
    model_file = os.path.join(os.path.dirname(__file__), 'energy_model.pkl')
    joblib.dump(model, model_file)
    print(f"\nModel saved to {model_file}")

    # 5. Predict Next Month's Consumption (Simulated Forecast for June)
    # Let's assume we forecast 30 days. We create synthetic data for June temperatures.
    # Assume summer temperatures: mostly 30-36 degrees
    print("\n--- Forecasting Next 30 Days (June) ---")
    np.random.seed(42)
    forecast_days = 30
    
    # Generate 30 days of synthetic temperatures
    future_temps = np.random.randint(29, 37, size=forecast_days)
    
    # Assuming weekends happen every 7 days, let's just make a repeating pattern [0,0,0,0,0,1,1]
    pattern = [0,0,0,0,0,1,1]
    future_weekends = (pattern * 5)[:forecast_days] # 30 days

    future_data = pd.DataFrame({
        'avg_temperature': future_temps,
        'weekend': future_weekends
    })

    future_predictions = model.predict(future_data)
    
    total_forecast_energy = np.sum(future_predictions)
    
    print(f"Predicted Total Energy Consumption for next 30 days: {total_forecast_energy:.2f} kWh")
    print(f"Predicted Average Daily Consumption: {total_forecast_energy/30:.2f} kWh/day")
    
    # Calculate estimated bill (Assuming 1 kWh = Rs. 8 / $0.10)
    rate_per_kwh = 8.0 # INR
    estimated_bill = total_forecast_energy * rate_per_kwh
    print(f"\nEstimated Electricity Bill for next month: ₹{estimated_bill:.2f}")

if __name__ == "__main__":
    train_and_predict()
