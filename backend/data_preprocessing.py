import pandas as pd
import numpy as np
from datetime import datetime, timedelta
from typing import Dict, Optional
import os

def preprocess_data(file_path: Optional[str] = None) -> pd.DataFrame:
    """
    Preprocess conversation flow data.
    If no file path is provided, generates sample data for testing.
    """
    if file_path and os.path.exists(file_path):
        df = pd.read_csv(file_path)
        # Add your preprocessing logic here
        return preprocess_raw_data(df)
    else:
        # Generate sample data for development
        return generate_sample_data()

def preprocess_raw_data(df: pd.DataFrame) -> pd.DataFrame:
    """
    Preprocess raw conversation data.
    Adjust this based on your actual data structure.
    """
    # Example preprocessing steps:
    # 1. Clean column names
    df.columns = df.columns.str.strip().str.lower().str.replace(' ', '_')
    
    # 2. Convert date columns
    date_columns = ['date', 'timestamp', 'created_at', 'updated_at']
    for col in date_columns:
        if col in df.columns:
            df[col] = pd.to_datetime(df[col], errors='coerce')
    
    # 3. Handle missing values
    df = df.fillna({
        'skill': 'unknown',
        'category1': 'Unknown',
        'category2': 'unknown',
        'step': 'unknown'
    })
    
    # 4. Standardize values
    if 'skill' in df.columns:
        df['skill'] = df['skill'].str.lower()
    
    if 'category2' in df.columns:
        df['category2'] = df['category2'].str.lower()
    
    # 5. Add computed columns
    df['user_id'] = df.index if 'user_id' not in df.columns else df['user_id']
    df['journey_completed'] = df.get('journey_completed', False)
    
    return df

def generate_sample_data(num_records: int = 10000) -> pd.DataFrame:
    """Generate sample data for development and testing"""
    np.random.seed(42)
    
    skills = ['cards', 'payments', 'qna', 'fees']
    category1 = ['Incoming', 'Outgoing', 'Refund', 'Unrecognize']
    category2 = ['twint', 'card', 'account']
    steps = [
        'Outgoing Payment', 'Incoming Payment', 'Refund Payment', 'Unrecognize Payment',
        'Twint', 'Card', 'Method Inquiry', 'Account',
        'Status Check', 'Entity Collection',
        'Entity not Identified', 'No Payment Found', 'Payment Found',
        'Payment List', 'Journey Completed', 'Feedback',
        'Additional Payment', 'Repaired'
    ]
    
    # Generate dates
    start_date = datetime.now() - timedelta(days=90)
    dates = [start_date + timedelta(days=x) for x in range(num_records)]
    
    data = {
        'user_id': range(num_records),
        'date': np.random.choice(dates, num_records),
        'skill': np.random.choice(skills, num_records, p=[0.2, 0.4, 0.2, 0.2]),
        'category1': np.random.choice(category1, num_records, p=[0.3, 0.4, 0.2, 0.1]),
        'category2': np.random.choice(category2, num_records, p=[0.3, 0.3, 0.4]),
        'step': np.random.choice(steps, num_records),
        'users': np.random.randint(1, 100, num_records),
        'left_reason': np.random.choice(['drop', 'back_to_main_menu', 'transfer', None], 
                                        num_records, p=[0.3, 0.3, 0.2, 0.2]),
        'journey_completed': np.random.choice([True, False], num_records, p=[0.6, 0.4]),
        'feedback_score': np.random.uniform(0, 100, num_records).round(2)
    }
    
    df = pd.DataFrame(data)
    
    # Add week and month columns
    df['week'] = df['date'].dt.isocalendar().year.astype(str) + '-W' + \
                 df['date'].dt.isocalendar().week.astype(str).str.zfill(2)
    df['month'] = df['date'].dt.to_period('M').astype(str)
    
    return df

def get_filtered_data(df: pd.DataFrame, filters: Dict) -> pd.DataFrame:
    """
    Filter data based on provided filters.
    """
    filtered_df = df.copy()
    
    # Date filtering
    if filters.get('dateType') == 'dateRange':
        if filters.get('startDate'):
            start_date = pd.to_datetime(filters['startDate'])
            filtered_df = filtered_df[filtered_df['date'] >= start_date]
        if filters.get('endDate'):
            end_date = pd.to_datetime(filters['endDate'])
            filtered_df = filtered_df[filtered_df['date'] <= end_date]
    
    elif filters.get('dateType') == 'week' and filters.get('week'):
        filtered_df = filtered_df[filtered_df['week'] == filters['week']]
    
    elif filters.get('dateType') == 'month' and filters.get('month'):
        filtered_df = filtered_df[filtered_df['month'] == filters['month']]
    
    # Skill filter (only apply if not empty)
    if filters.get('skill') and filters.get('skill').strip():
        filtered_df = filtered_df[filtered_df['skill'].astype(str).str.lower() == filters['skill'].lower()]
    
    # Category1 filter (only apply if not empty)
    if filters.get('category1') and filters.get('category1').strip():
        filtered_df = filtered_df[filtered_df['category1'].astype(str) == filters['category1']]
    
    # Category2 filter (only apply if not empty)
    if filters.get('category2') and filters.get('category2').strip():
        filtered_df = filtered_df[filtered_df['category2'].astype(str).str.lower() == filters['category2'].lower()]
    
    return filtered_df

def aggregate_step_data(df: pd.DataFrame) -> pd.DataFrame:
    """
    Aggregate data by step to calculate metrics.
    """
    if 'step' not in df.columns:
        return pd.DataFrame()
    
    aggregated = df.groupby('step').agg({
        'user_id': 'count',
        'left_reason': lambda x: x.value_counts().to_dict() if x.notna().any() else {},
        'journey_completed': 'sum',
        'feedback_score': 'mean'
    }).reset_index()
    
    aggregated.columns = ['step', 'total_users', 'left_reasons', 'completed_count', 'avg_feedback']
    
    return aggregated

