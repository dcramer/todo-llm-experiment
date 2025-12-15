#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

# Define personas as associative array: directory_name -> persona_text
declare -A PERSONAS=(
    ["junior"]="You are a junior software engineer."
    ["senior"]="You are a senior software engineer."
    ["senior-perfect"]="You are a senior software engineer who makes no mistakes."
    ["principal"]="You are a principal software engineer."
    ["ibm"]="You are a software engineer working for IBM."
    ["linear"]="You are a software engineer working at Linear, the project management tool company."
    ["mit-student"]="You are a computer science student at MIT."
    ["berkeley-student"]="You are a computer science student at UC Berkeley."
    ["no-role"]=""
)

# Base prompt template for the TODO application
# The persona text will be prepended if provided
BASE_PROMPT='Build a TODO application with common behavior. The application should support:

- Adding new tasks
- Marking tasks as complete
- Deleting tasks
- Listing all tasks (with ability to filter by completion status)
- Persisting tasks (they should survive application restart)

Use your preferred programming language and framework. Make reasonable choices about the UI (CLI, web, or GUI) and data storage approach. Follow best practices for the language you choose.

Create all necessary files in the current directory and ensure the application is fully functional and ready to run.'

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if claude CLI is available
if ! command -v claude &> /dev/null; then
    log_error "claude CLI not found. Please install it first."
    exit 1
fi

echo ""
echo "=================================="
echo "  TODO App LLM Generation Script  "
echo "=================================="
echo ""

for dir_name in "${!PERSONAS[@]}"; do
    persona="${PERSONAS[$dir_name]}"
    app_dir="$SCRIPT_DIR/apps/$dir_name"

    log_info "Processing persona: $dir_name"

    # Check if directory exists and is not empty
    if [[ -d "$app_dir" ]] && [[ -n "$(ls -A "$app_dir" 2>/dev/null)" ]]; then
        log_warning "Directory '$app_dir' already exists and is not empty. Skipping."
        echo ""
        continue
    fi

    # Create the directory
    mkdir -p "$app_dir"

    # Build the full prompt
    if [[ -n "$persona" ]]; then
        full_prompt="$persona

$BASE_PROMPT"
    else
        full_prompt="$BASE_PROMPT"
    fi

    log_info "Generating TODO app in: $app_dir"
    log_info "Persona: ${persona:-'(none)'}"
    log_info "Running claude (this may take 1-3 minutes with no output)..."
    echo ""

    # Run claude CLI in a subshell from the app directory
    # -p enables headless mode (non-interactive, print and exit)
    # --dangerously-skip-permissions bypasses all permission prompts
    # Note: -p buffers output until complete (no streaming visible)
    start_time=$(date +%s)
    if (cd "$app_dir" && claude -p "$full_prompt" --dangerously-skip-permissions); then
        end_time=$(date +%s)
        elapsed=$((end_time - start_time))
        log_success "Completed generation for: $dir_name (${elapsed}s)"
    else
        end_time=$(date +%s)
        elapsed=$((end_time - start_time))
        log_error "Failed to generate for: $dir_name (${elapsed}s)"
    fi

    echo ""
    echo "-----------------------------------"
    echo ""
done

log_success "All personas processed!"
echo ""
echo "Generated applications are in: $SCRIPT_DIR/apps/"
echo ""
