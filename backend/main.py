from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
import graphlib

app = FastAPI()


# -----------------------------
# Request Models
# -----------------------------

class Node(BaseModel):
    id: str


class Edge(BaseModel):
    source: str
    target: str


class Pipeline(BaseModel):
    nodes: List[Node]
    edges: List[Edge]


# -----------------------------
# Health Route
# -----------------------------

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}


# -----------------------------
# Pipeline Parser Route
# -----------------------------

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: Pipeline):

    graph = graphlib.TopologicalSorter()

    # Add nodes
    for node in pipeline.nodes:
        graph.add(node.id)

    # Add edges
    for edge in pipeline.edges:
        graph.add(edge.target, edge.source)

    # DAG validation
    try:
        tuple(graph.static_order())
        is_dag = True
    except graphlib.CycleError:
        is_dag = False

    return {
        'num_nodes': len(pipeline.nodes),
        'num_edges': len(pipeline.edges),
        'is_dag': is_dag,
    }