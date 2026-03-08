# VectorShift Frontend Technical Assessment

This project implements a visual pipeline editor using ReactFlow with a FastAPI backend for parsing pipeline graphs.

## Features

- Drag and drop nodes onto a canvas
- Connect nodes to form pipelines
- Reusable node abstraction using a BaseNode component
- Multiple node types (Input, Output, LLM, Text, Image, API, Math, Filter, Database)
- Dynamic variables in Text nodes using `{{variable}}` syntax
- Backend parsing of pipeline structure
- DAG validation of the pipeline graph

## Tech Stack

Frontend:
- React
- ReactFlow

Backend:
- FastAPI
- Python

---

# Running the Project

## 1. Run Backend
