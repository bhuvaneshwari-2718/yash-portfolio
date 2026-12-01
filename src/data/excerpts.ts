export const excerpts = {
  SQL: {
    code: "payment_metrics AS (\n    SELECT\n        CAST(DATE_FORMAT(payment_date, '%Y-%m-01') AS DATE)\n            AS month,\n        COUNT(*) AS payment_attempts,\n        SUM(payment_status = 'success') AS successful_attempts,\n        SUM(payment_status = 'failed') AS failed_attempts,\n        SUM(CASE\n            WHEN payment_status = 'success' THEN amount_usd\n            ELSE 0\n        END) AS successful_collections_usd\n    FROM payments\n    GROUP BY\n        CAST(DATE_FORMAT(payment_date, '%Y-%m-01') AS DATE)\n)",
    source: "https://github.com/yash-the-ranger/SaaS-Revenue-Churn-Forecasting-Analytics/blob/main/sql/create_views.sql",
    explanation: "This common table expression groups payment attempts and successful collections by reporting month.",
  },
  Python: {
    code: "forecast_steps = len(test_data)\n\ntest_forecast = model_fit.forecast(steps=forecast_steps)\n\nforecast_results = test_data.copy()\nforecast_results[\"forecast_mrr_usd\"] = test_forecast\nforecast_results[\"error\"] = (\n    forecast_results[\"mrr_usd\"] - forecast_results[\"forecast_mrr_usd\"]\n)\n\ndisplay(forecast_results)\n\nprint(\"PASS: Test-period forecast created.\")",
    source: "https://github.com/yash-the-ranger/SaaS-Revenue-Churn-Forecasting-Analytics/blob/main/notebooks/mrr_forecasting.ipynb",
    explanation: "This notebook cell produces holdout predictions from the fitted model and records the error for each month.",
  },
}
