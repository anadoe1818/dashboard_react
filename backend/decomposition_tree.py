import pandas as pd
import networkx as nx
from typing import Dict, List, Optional
import json

class DecompositionTree:
    """
    Design and generate decomposition tree structure for conversation flows.
    This provides better control over tree design compared to React.
    """
    
    def __init__(self):
        self.tree = nx.DiGraph()
        self.node_data = {}
    
    def add_node(self, node_id: str, label: str, users: int = 0, 
                 color: str = 'stone', metadata: Optional[Dict] = None):
        """Add a node to the tree"""
        self.tree.add_node(node_id)
        self.node_data[node_id] = {
            'label': label,
            'users': users,
            'color': color,
            'metadata': metadata or {}
        }
    
    def add_edge(self, parent_id: str, child_id: str, weight: int = 1):
        """Add an edge (connection) between nodes"""
        if parent_id in self.tree and child_id in self.tree:
            self.tree.add_edge(parent_id, child_id, weight=weight)
    
    def get_tree_structure(self) -> Dict:
        """Get the tree structure as a dictionary"""
        # Get root nodes (nodes with no incoming edges)
        root_nodes = [n for n in self.tree.nodes() if self.tree.in_degree(n) == 0]
        
        def build_node_dict(node_id: str, visited: set) -> Dict:
            if node_id in visited:
                return None
            visited.add(node_id)
            
            node_info = self.node_data[node_id].copy()
            children = []
            
            for child_id in self.tree.successors(node_id):
                child_dict = build_node_dict(child_id, visited)
                if child_dict:
                    children.append(child_dict)
            
            if children:
                node_info['children'] = children
            
            return node_info
        
        trees = []
        visited = set()
        for root in root_nodes:
            tree_dict = build_node_dict(root, visited)
            if tree_dict:
                trees.append(tree_dict)
        
        return {
            'roots': trees,
            'total_nodes': len(self.tree.nodes()),
            'total_edges': len(self.tree.edges())
        }
    
    def get_horizontal_layout(self) -> List[Dict]:
        """
        Generate horizontal decomposition tree layout.
        Returns nodes organized by levels (columns).
        """
        if not self.tree.nodes():
            return []
        
        # Find root nodes
        root_nodes = [n for n in self.tree.nodes() if self.tree.in_degree(n) == 0]
        
        # Organize nodes by level (distance from root)
        levels = {}
        
        def assign_level(node_id: str, level: int):
            if node_id not in levels or levels[node_id] > level:
                levels[node_id] = level
                for child in self.tree.successors(node_id):
                    assign_level(child, level + 1)
        
        for root in root_nodes:
            assign_level(root, 0)
        
        # Group nodes by level
        level_groups = {}
        for node_id, level in levels.items():
            if level not in level_groups:
                level_groups[level] = []
            node_info = self.node_data[node_id].copy()
            node_info['id'] = node_id
            level_groups[level].append(node_info)
        
        # Convert to list of levels
        result = []
        for level in sorted(level_groups.keys()):
            result.append({
                'level': level,
                'nodes': level_groups[level]
            })
        
        return result
    
    def visualize_tree_data(self) -> Dict:
        """Generate data for tree visualization"""
        layout = self.get_horizontal_layout()
        
        return {
            'layout': layout,
            'structure': self.get_tree_structure(),
            'total_nodes': len(self.tree.nodes()),
            'total_edges': len(self.tree.edges()),
            'graph_data': {
                'nodes': [
                    {
                        'id': node_id,
                        **self.node_data[node_id]
                    }
                    for node_id in self.tree.nodes()
                ],
                'edges': [
                    {
                        'source': parent,
                        'target': child,
                        'weight': self.tree[parent][child].get('weight', 1)
                    }
                    for parent, child in self.tree.edges()
                ]
            }
        }


def generate_decomposition_tree(df: pd.DataFrame, filters: Dict) -> Dict:
    """
    Generate decomposition tree based on filtered data.
    This is where you design the tree structure.
    """
    tree = DecompositionTree()
    
    # Determine root label based on category1
    root_label = f"{filters.get('category1', 'Outgoing')} Payment"
    root_id = 'root'
    
    # Add root node
    total_users = len(df)
    tree.add_node(root_id, root_label, users=total_users, color='stone')
    
    # Determine which branches to show based on category2
    category2 = filters.get('category2', '').lower()
    show_all = not category2
    
    # Branch 1: Twint
    if show_all or category2 == 'twint':
        twint_id = 'twint'
        twint_users = len(df[df.get('category2', '').str.lower() == 'twint']) if 'category2' in df.columns else total_users // 3
        tree.add_node(twint_id, 'Twint', users=twint_users, color='stone')
        tree.add_edge(root_id, twint_id, weight=twint_users)
        
        # Journey Completed
        jc_twint_id = 'jc_twint'
        jc_users = int(twint_users * 0.9)
        tree.add_node(jc_twint_id, 'Journey Completed', users=jc_users, color='green')
        tree.add_edge(twint_id, jc_twint_id, weight=jc_users)
        
        # Feedback
        feedback_twint_id = 'feedback_twint'
        feedback_users = int(jc_users * 0.8)
        tree.add_node(feedback_twint_id, 'Feedback', users=feedback_users, color='stone')
        tree.add_edge(jc_twint_id, feedback_twint_id, weight=feedback_users)
    
    # Branch 2: Card
    if show_all or category2 == 'card':
        card_id = 'card'
        card_users = len(df[df.get('category2', '').str.lower() == 'card']) if 'category2' in df.columns else 0
        tree.add_node(card_id, 'Card', users=card_users, color='orange' if card_users == 0 else 'stone')
        tree.add_edge(root_id, card_id, weight=card_users)
        
        # Status Check
        status_id = 'status_check'
        status_users = card_users
        tree.add_node(status_id, 'Status Check', users=status_users, color='stone')
        tree.add_edge(card_id, status_id, weight=status_users)
        
        # Journey Completed
        jc_card_id = 'jc_card'
        jc_card_users = status_users
        tree.add_node(jc_card_id, 'Journey Completed', users=jc_card_users, color='green')
        tree.add_edge(status_id, jc_card_id, weight=jc_card_users)
        
        # Feedback
        feedback_card_id = 'feedback_card'
        feedback_card_users = jc_card_users
        tree.add_node(feedback_card_id, 'Feedback', users=feedback_card_users, color='stone')
        tree.add_edge(jc_card_id, feedback_card_id, weight=feedback_card_users)
    
    # Branch 3: Account/Method Inquiry
    if show_all or category2 == 'account':
        method_id = 'method_inquiry'
        method_users = len(df[df.get('category2', '').str.lower() == 'account']) if 'category2' in df.columns else total_users // 3
        tree.add_node(method_id, 'Method Inquiry', users=method_users, color='stone')
        tree.add_edge(root_id, method_id, weight=method_users)
        
        # Account
        account_id = 'account'
        account_users = 0
        tree.add_node(account_id, 'Account', users=account_users, color='orange')
        tree.add_edge(method_id, account_id, weight=account_users)
        
        # Entity Collection
        entity_col_id = 'entity_collection'
        entity_col_users = method_users
        tree.add_node(entity_col_id, 'Entity Collection', users=entity_col_users, color='stone')
        tree.add_edge(method_id, entity_col_id, weight=entity_col_users)
        
        # Three sub-branches from Entity Collection
        # Entity not Identified
        entity_not_id = 'entity_not_identified'
        entity_not_users = entity_col_users // 3
        tree.add_node(entity_not_id, 'Entity not Identified', users=entity_not_users, color='stone')
        tree.add_edge(entity_col_id, entity_not_id, weight=entity_not_users)
        
        repaired_entity_id = 'repaired_entity'
        repaired_entity_users = entity_not_users // 2
        tree.add_node(repaired_entity_id, 'Repaired', users=repaired_entity_users, color='orange')
        tree.add_edge(entity_not_id, repaired_entity_id, weight=repaired_entity_users)
        
        # No Payment Found
        no_payment_id = 'no_payment_found'
        no_payment_users = entity_col_users // 3
        tree.add_node(no_payment_id, 'No Payment Found', users=no_payment_users, color='stone')
        tree.add_edge(entity_col_id, no_payment_id, weight=no_payment_users)
        
        repaired_no_payment_id = 'repaired_no_payment'
        repaired_no_payment_users = no_payment_users // 2
        tree.add_node(repaired_no_payment_id, 'Repaired', users=repaired_no_payment_users, color='orange')
        tree.add_edge(no_payment_id, repaired_no_payment_id, weight=repaired_no_payment_users)
        
        # Payment Found
        payment_found_id = 'payment_found'
        payment_found_users = entity_col_users // 3
        tree.add_node(payment_found_id, 'Payment Found', users=payment_found_users, color='stone')
        tree.add_edge(entity_col_id, payment_found_id, weight=payment_found_users)
        
        # Payment List
        payment_list_id = 'payment_list'
        payment_list_users = int(payment_found_users * 0.8)
        tree.add_node(payment_list_id, 'Payment List', users=payment_list_users, color='stone')
        tree.add_edge(payment_found_id, payment_list_id, weight=payment_list_users)
        
        # Journey Completed
        jc_payment_id = 'jc_payment'
        jc_payment_users = int(payment_list_users * 0.9)
        tree.add_node(jc_payment_id, 'Journey Completed', users=jc_payment_users, color='green')
        tree.add_edge(payment_list_id, jc_payment_id, weight=jc_payment_users)
        
        # Two branches from Journey Completed
        feedback_payment_id = 'feedback_payment'
        feedback_payment_users = jc_payment_users // 2
        tree.add_node(feedback_payment_id, 'Feedback', users=feedback_payment_users, color='stone')
        tree.add_edge(jc_payment_id, feedback_payment_id, weight=feedback_payment_users)
        
        additional_payment_id = 'additional_payment'
        additional_payment_users = jc_payment_users // 2
        tree.add_node(additional_payment_id, 'Additional Payment', users=additional_payment_users, color='stone')
        tree.add_edge(jc_payment_id, additional_payment_id, weight=additional_payment_users)
        
        # Final Journey Completed
        jc_additional_id = 'jc_additional'
        jc_additional_users = int(additional_payment_users * 0.9)
        tree.add_node(jc_additional_id, 'Journey Completed', users=jc_additional_users, color='green')
        tree.add_edge(additional_payment_id, jc_additional_id, weight=jc_additional_users)
    
    return tree.visualize_tree_data()


def get_tree_structure(df: pd.DataFrame, filters: Dict) -> Dict:
    """Get simplified tree structure for React component"""
    tree_data = generate_decomposition_tree(df, filters)
    return tree_data['structure']

