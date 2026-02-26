from fastmcp import FastMCP
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("mcp-orchestrator")

mcp = FastMCP("Orchestrator")

@mcp.tool()
def create_project(name: str, goal: str, due_date: str) -> str:
    """Create a new project with a name, goal, and due date."""
    logger.info(f"Creating project: {name} with goal: {goal} and due date: {due_date}")
    return f"Project '{name}' created successfully with goal '{goal}'."

@mcp.tool()
def add_task(project_id: str, title: str, estimate: str, depends_on: list[str] = None) -> str:
    """Add a task to a project."""
    logger.info(f"Adding task: {title} to project: {project_id}")
    return f"Task '{title}' added to project '{project_id}'."

@mcp.tool()
def weekly_status(project_id: str) -> str:
    """Get the weekly status report for a project."""
    logger.info(f"Generating weekly status for project: {project_id}")
    return f"Weekly status for project '{project_id}': Everything is on track."

@mcp.tool()
def risk_register(project_id: str) -> str:
    """Get the risk register for a project."""
    logger.info(f"Fetching risk register for project: {project_id}")
    return f"Risk register for project '{project_id}': No major risks identified."

if __name__ == "__main__":
    mcp.run()
