"""
Example script showing how to use the backend components.
Run this to test the data preprocessing and tree generation.
"""
from data_preprocessing import generate_sample_data, get_filtered_data
from decomposition_tree import generate_decomposition_tree
import json

def main():
    print("=" * 60)
    print("Ana Dashboard Backend - Example Usage")
    print("=" * 60)
    print()
    
    # 1. Generate sample data
    print("1. Generating sample data...")
    df = generate_sample_data(5000)
    print(f"   Generated {len(df)} records")
    print(f"   Columns: {list(df.columns)}")
    print()
    
    # 2. Test filtering
    print("2. Testing data filtering...")
    filters = {
        'dateType': 'month',
        'month': '2024-01',
        'skill': 'payments',
        'category1': 'Outgoing',
        'category2': 'twint'
    }
    
    filtered_df = get_filtered_data(df, filters)
    print(f"   Original records: {len(df)}")
    print(f"   Filtered records: {len(filtered_df)}")
    print(f"   Filters applied: {filters}")
    print()
    
    # 3. Generate decomposition tree
    print("3. Generating decomposition tree...")
    tree_data = generate_decomposition_tree(filtered_df, filters)
    
    print(f"   Total nodes: {tree_data['total_nodes']}")
    print(f"   Total edges: {tree_data['total_edges']}")
    print(f"   Number of levels: {len(tree_data['layout'])}")
    print()
    
    # 4. Display tree structure
    print("4. Tree Structure:")
    print(json.dumps(tree_data['structure'], indent=2))
    print()
    
    # 5. Display layout
    print("5. Tree Layout (by levels):")
    for level_info in tree_data['layout']:
        level = level_info['level']
        nodes = level_info['nodes']
        print(f"   Level {level}: {len(nodes)} nodes")
        for node in nodes:
            print(f"      - {node['label']} (Users: {node.get('users', 0)})")
    print()
    
    # 6. Test different filter combinations
    print("6. Testing different filter combinations...")
    test_filters = [
        {'category1': 'Incoming', 'category2': 'card'},
        {'category1': 'Outgoing', 'category2': 'account'},
        {'category1': 'Refund', 'category2': ''}  # All branches
    ]
    
    for test_filter in test_filters:
        test_df = get_filtered_data(df, test_filter)
        test_tree = generate_decomposition_tree(test_df, test_filter)
        print(f"   {test_filter}: {test_tree['total_nodes']} nodes, {len(test_tree['layout'])} levels")
    print()
    
    print("=" * 60)
    print("Example completed successfully!")
    print("=" * 60)
    print()
    print("Next steps:")
    print("1. Place your actual data file in backend/data/")
    print("2. Update data_preprocessing.py to match your data structure")
    print("3. Customize decomposition_tree.py to design your tree")
    print("4. Run: python visualize_tree.py to see the tree visualization")
    print("5. Run: python main.py to start the API server")

if __name__ == "__main__":
    main()

