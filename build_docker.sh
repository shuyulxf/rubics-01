#!/bin/bash
NAMESPACE="${1:-codebase_b281_app}"
docker build -t "$NAMESPACE" .