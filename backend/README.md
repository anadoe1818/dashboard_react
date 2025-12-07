# Ana Dashboard Backend

Python backend for the Ana Dashboard application with data preprocessing and decomposition tree design.

## Setup

1. Install dependencies:
```bash
cd backend
pip install -r requirements.txt
```

2. Place your data file in the `backend/data/` directory (optional - sample data will be generated if no file is provided)

3. Run the server:
```bash
python main.py
```

Or using uvicorn directly:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## API Endpoints

### Health Check
- `GET /api/health` - Check if API is running and data is loaded

### Step Metrics
- `POST /api/filters/step-metrics` - Get step metrics based on filters
  - Request body: FilterRequest (dateType, startDate, endDate, week, month, skill, category1, category2)

### Conversation Flow
- `POST /api/filters/conversation-flow` - Get conversation flow tree structure
  - Request body: FilterRequest

### Decomposition Tree
- `POST /api/filters/decomposition-tree` - Get decomposition tree visualization data
  - Request body: FilterRequest
  - Returns: Tree structure with nodes, edges, and layout information

### Combinations
- `GET /api/combinations` - Get all possible filter combinations

## Data Structure

The backend expects data with the following columns (adjust in `data_preprocessing.py`):
- `user_id`: Unique user identifier
- `date`: Date of the conversation
- `skill`: Skill type (cards, payments, qna, fees)
- `category1`: Category 1 (Incoming, Outgoing, Refund, Unrecognize)
- `category2`: Category 2 (twint, card, account)
- `step`: Current step in the conversation flow
- `left_reason`: Reason for leaving (drop, back_to_main_menu, transfer)
- `journey_completed`: Boolean indicating if journey was completed
- `feedback_score`: Feedback score (0-100)

## Customization

### Data Preprocessing
Edit `data_preprocessing.py` to:
- Adjust column names to match your data
- Add custom preprocessing logic
- Modify sample data generation

### Decomposition Tree Design
Edit `decomposition_tree.py` to:
- Customize tree structure
- Adjust node colors and styling
- Modify tree layout algorithm
- Add custom metadata to nodes

## Development

The backend uses FastAPI which provides automatic API documentation at:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

