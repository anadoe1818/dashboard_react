"""
Script to visualize the decomposition tree using matplotlib/plotly.
This allows you to design and preview the tree before using it in React.
"""
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch
import networkx as nx
from decomposition_tree import DecompositionTree, generate_decomposition_tree
from data_preprocessing import generate_sample_data
import numpy as np

def visualize_tree_matplotlib(tree_data: dict, output_file: str = 'tree_visualization.png'):
    """
    Visualize decomposition tree using matplotlib.
    Creates a horizontal tree layout.
    """
    fig, ax = plt.subplots(1, 1, figsize=(20, 12))
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 10)
    ax.axis('off')
    
    layout = tree_data.get('layout', [])
    graph_data = tree_data.get('graph_data', {})
    
    # Color mapping
    color_map = {
        'stone': '#e7e5e4',
        'orange': '#fed7aa',
        'green': '#22c55e'
    }
    
    # Position nodes by level
    node_positions = {}
    level_positions = {}
    
    for level_info in layout:
        level = level_info['level']
        nodes = level_info['nodes']
        
        # Calculate vertical positions for nodes in this level
        num_nodes = len(nodes)
        if num_nodes > 0:
            y_spacing = 8 / max(num_nodes, 1)
            y_start = 1 + (8 - (num_nodes - 1) * y_spacing) / 2
            
            for i, node in enumerate(nodes):
                x = 1 + level * 1.5
                y = y_start + i * y_spacing
                node_positions[node['id']] = (x, y)
                level_positions[level] = level_positions.get(level, []) + [(x, y)]
    
    # Draw edges
    for edge in graph_data.get('edges', []):
        source = edge['source']
        target = edge['target']
        
        if source in node_positions and target in node_positions:
            x1, y1 = node_positions[source]
            x2, y2 = node_positions[target]
            
            # Draw arrow
            arrow = FancyArrowPatch(
                (x1 + 0.3, y1), (x2 - 0.3, y2),
                arrowstyle='->', mutation_scale=20,
                color='#6b7280', linewidth=1.5, zorder=1
            )
            ax.add_patch(arrow)
    
    # Draw nodes
    for node in graph_data.get('nodes', []):
        node_id = node['id']
        if node_id in node_positions:
            x, y = node_positions[node_id]
            color = color_map.get(node['color'], '#e7e5e4')
            
            # Draw box
            box = FancyBboxPatch(
                (x - 0.25, y - 0.15), 0.5, 0.3,
                boxstyle="round,pad=0.02",
                edgecolor='#9ca3af',
                facecolor=color,
                linewidth=1.5,
                zorder=2
            )
            ax.add_patch(box)
            
            # Add text
            label = node['label']
            users = node.get('users', 0)
            text = f"{label}\nUsers: {users}" if users > 0 else label
            
            ax.text(x, y, text, ha='center', va='center',
                   fontsize=8, weight='bold' if users > 0 else 'normal',
                   color='#1f2937' if node['color'] != 'green' else 'white')
    
    plt.title('Decomposition Tree Visualization', fontsize=16, weight='bold', pad=20)
    plt.tight_layout()
    plt.savefig(output_file, dpi=300, bbox_inches='tight')
    print(f"Tree visualization saved to {output_file}")
    plt.close()

def visualize_tree_plotly(tree_data: dict, output_file: str = 'tree_visualization.html'):
    """
    Visualize decomposition tree using plotly (interactive).
    """
    try:
        import plotly.graph_objects as go
        import plotly.offline as pyo
        
        layout = tree_data.get('layout', [])
        graph_data = tree_data.get('graph_data', {})
        
        # Color mapping
        color_map = {
            'stone': '#e7e5e4',
            'orange': '#fed7aa',
            'green': '#22c55e'
        }
        
        # Position nodes
        node_positions = {}
        node_traces = []
        
        for level_info in layout:
            level = level_info['level']
            nodes = level_info['nodes']
            
            num_nodes = len(nodes)
            if num_nodes > 0:
                y_spacing = 1.0 / max(num_nodes, 1)
                y_start = 0.5 - (num_nodes - 1) * y_spacing / 2
                
                for i, node in enumerate(nodes):
                    x = level
                    y = y_start + i * y_spacing
                    node_positions[node['id']] = (x, y)
                    
                    color = color_map.get(node['color'], '#e7e5e4')
                    label = node['label']
                    users = node.get('users', 0)
                    
                    node_traces.append(go.Scatter(
                        x=[x],
                        y=[y],
                        mode='markers+text',
                        marker=dict(size=50, color=color, line=dict(width=2, color='#9ca3af')),
                        text=[f"{label}<br>Users: {users}" if users > 0 else label],
                        textposition="middle center",
                        textfont=dict(size=10, color='#1f2937' if node['color'] != 'green' else 'white'),
                        name=label,
                        hovertemplate=f"<b>{label}</b><br>Users: {users}<extra></extra>"
                    ))
        
        # Create edge traces
        edge_traces = []
        for edge in graph_data.get('edges', []):
            source = edge['source']
            target = edge['target']
            
            if source in node_positions and target in node_positions:
                x1, y1 = node_positions[source]
                x2, y2 = node_positions[target]
                
                edge_traces.append(go.Scatter(
                    x=[x1, x2],
                    y=[y1, y2],
                    mode='lines',
                    line=dict(width=2, color='#6b7280'),
                    hoverinfo='none',
                    showlegend=False
                ))
        
        # Create figure
        fig = go.Figure()
        
        # Add edges first (so they appear behind nodes)
        for trace in edge_traces:
            fig.add_trace(trace)
        
        # Add nodes
        for trace in node_traces:
            fig.add_trace(trace)
        
        fig.update_layout(
            title='Decomposition Tree Visualization (Interactive)',
            showlegend=False,
            xaxis=dict(showgrid=False, zeroline=False, showticklabels=False),
            yaxis=dict(showgrid=False, zeroline=False, showticklabels=False),
            plot_bgcolor='white',
            width=1400,
            height=800
        )
        
        fig.write_html(output_file)
        print(f"Interactive tree visualization saved to {output_file}")
        
    except ImportError:
        print("Plotly not available, using matplotlib instead")
        visualize_tree_matplotlib(tree_data)

if __name__ == "__main__":
    # Generate sample data
    print("Generating sample data...")
    df = generate_sample_data(1000)
    
    # Create sample filters
    filters = {
        'category1': 'Outgoing',
        'category2': '',  # Show all branches
        'skill': ''
    }
    
    # Generate tree
    print("Generating decomposition tree...")
    tree_data = generate_decomposition_tree(df, filters)
    
    # Visualize
    print("Creating visualizations...")
    import os
    output_dir = os.path.dirname(os.path.abspath(__file__))
    png_path = os.path.join(output_dir, 'tree_visualization.png')
    html_path = os.path.join(output_dir, 'tree_visualization.html')
    
    visualize_tree_matplotlib(tree_data, png_path)
    
    try:
        visualize_tree_plotly(tree_data, html_path)
    except Exception as e:
        print(f"Plotly visualization skipped: {e}")
    
    print(f"Done! Check the output files:")
    print(f"  - {png_path}")
    print(f"  - {html_path}")

