"use client";

import { useState } from "react";
import {
  addEdge,
  Background,
  Controls,
  Handle,
  MarkerType,
  MiniMap,
  Position,
  ReactFlow,
  useEdgesState,
  useNodesState,
  type Connection,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import {
  Bell,
  Bot,
  Box,
  Check,
  ChevronDown,
  ChevronUp,
  CircleHelp,
  Code2,
  Database,
  FileText,
  FlaskConical,
  Folder,
  House,
  Play,
  Rocket,
  Save,
  Search,
  Settings,
  Share2,
  Sparkles,
  Table2,
  Workflow,
  Zap,
} from "lucide-react";

import "@xyflow/react/dist/style.css";
import "./page.css";

type PipelineData = {
  title: string;
  description: string;
  shortLabel: string;
  color: string;
};

type PipelineNode = Node<PipelineData, "pipeline">;

const initialNodes: PipelineNode[] = [
  {
    id: "ingestion",
    type: "pipeline",
    position: { x: 15, y: 180 },
    data: {
      title: "Data Ingestion",
      description: "telco_churn.csv",
      shortLabel: "DATA",
      color: "blue",
    },
  },
  {
    id: "eda",
    type: "pipeline",
    position: { x: 230, y: 180 },
    data: {
      title: "EDA",
      description: "Explore and analyze data",
      shortLabel: "EDA",
      color: "purple",
    },
  },
  {
    id: "preprocessing",
    type: "pipeline",
    position: { x: 445, y: 180 },
    data: {
      title: "Preprocessing",
      description: "Missing values, encoding, scaling",
      shortLabel: "PRE",
      color: "blue",
    },
  },
  {
    id: "features",
    type: "pipeline",
    position: { x: 660, y: 180 },
    data: {
      title: "Feature Engineering",
      description: "Create, transform, select",
      shortLabel: "FE",
      color: "green",
    },
  },
  {
    id: "automl",
    type: "pipeline",
    position: { x: 875, y: 180 },
    data: {
      title: "AutoML",
      description: "Train and compare models",
      shortLabel: "ML",
      color: "violet",
    },
  },
];

const initialEdges: Edge[] = [
  {
    id: "ingestion-eda",
    source: "ingestion",
    target: "eda",
    type: "smoothstep",
    markerEnd: { type: MarkerType.ArrowClosed, color: "#6749e8" },
    style: { stroke: "#6749e8", strokeWidth: 2 },
  },
  {
    id: "eda-preprocessing",
    source: "eda",
    target: "preprocessing",
    type: "smoothstep",
    markerEnd: { type: MarkerType.ArrowClosed, color: "#6749e8" },
    style: { stroke: "#6749e8", strokeWidth: 2 },
  },
  {
    id: "preprocessing-features",
    source: "preprocessing",
    target: "features",
    type: "smoothstep",
    markerEnd: { type: MarkerType.ArrowClosed, color: "#6749e8" },
    style: { stroke: "#6749e8", strokeWidth: 2 },
  },
  {
    id: "features-automl",
    source: "features",
    target: "automl",
    type: "smoothstep",
    markerEnd: { type: MarkerType.ArrowClosed, color: "#6749e8" },
    style: { stroke: "#6749e8", strokeWidth: 2 },
  },
];

function PipelineCard({ data }: NodeProps<PipelineNode>) {
  return (
    <div className="pipelineNode">
      <Handle type="target" position={Position.Left} />

      <div className={`pipelineIcon ${data.color}`}>
        {data.shortLabel === "ML" ? <Zap size={20} /> : data.shortLabel}
      </div>

      <div className="pipelineText">
        <span className="stepLabel">WORKFLOW STEP</span>
        <strong>{data.title}</strong>
        <span className="pipelineDescription">{data.description}</span>
      </div>

      <div className="nodeComplete">
        <Check size={12} />
      </div>

      <Handle type="source" position={Position.Right} />
    </div>
  );
}

const nodeTypes = { pipeline: PipelineCard };

type SectionName = "dataEngineering" | "mlStudio" | "data";

export default function Home() {
  const [openSections, setOpenSections] = useState({
    dataEngineering: false,
    mlStudio: true,
    data: false,
  });

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  function toggleSection(section: SectionName) {
    setOpenSections((current) => ({
      ...current,
      [section]: !current[section],
    }));
  }

  function connectNodes(connection: Connection) {
    setEdges((currentEdges) => addEdge(connection, currentEdges));
  }

  return (
    <div className="studio">
      <aside className="sidebar">
        <div className="brand">
          <div className="brandMark">
            <Box size={23} />
          </div>
          <strong>Unified ML Studio</strong>
        </div>

        <nav className="appNavigation" aria-label="Main navigation">
          <button className="appNavItem">
            <House />
            <span>Home</span>
          </button>

          <button className="appNavItem">
            <Folder />
            <span>Projects</span>
          </button>

          <button
            className="appNavItem navGroupButton"
            aria-expanded={openSections.dataEngineering}
            onClick={() => toggleSection("dataEngineering")}
          >
            <Database />
            <span>Data Engineering Studio</span>
            {openSections.dataEngineering ? <ChevronUp /> : <ChevronDown />}
          </button>

          {openSections.dataEngineering && (
            <div className="appSubNav">
              <button>Data Ingestion</button>
              <button>Data Validation</button>
              <button>Data Preprocessing</button>
              <button>Feature Engineering</button>
            </div>
          )}

          <button
            className="appNavItem navGroupButton"
            aria-expanded={openSections.mlStudio}
            onClick={() => toggleSection("mlStudio")}
          >
            <Workflow />
            <span>ML Studio</span>
            {openSections.mlStudio ? <ChevronUp /> : <ChevronDown />}
          </button>

          {openSections.mlStudio && (
            <div className="appSubNav">
              <button className="activeSubNav">
                <Workflow />
                <span>Workflows</span>
              </button>
              <button>
                <FlaskConical />
                <span>Experiments</span>
              </button>
              <button>
                <Box />
                <span>Models</span>
              </button>
              <button>
                <Rocket />
                <span>Deployments</span>
              </button>
            </div>
          )}

          <button className="appNavItem">
            <Bot />
            <span>AI Agents</span>
          </button>

          <button
            className="appNavItem navGroupButton"
            aria-expanded={openSections.data}
            onClick={() => toggleSection("data")}
          >
            <Database />
            <span>Data</span>
            {openSections.data ? <ChevronUp /> : <ChevronDown />}
          </button>

          {openSections.data && (
            <div className="appSubNav">
              <button>Datasets</button>
              <button>Data Sources</button>
            </div>
          )}

          <button className="appNavItem">
            <Code2 />
            <span>Code Export</span>
          </button>

          <button className="appNavItem">
            <Settings />
            <span>Settings</span>
          </button>
        </nav>

        <div className="promoCard">
          <Sparkles size={30} />
          <strong>
            Build end-to-end
            <br />
            ML solutions
            <br />
            with minimal coding.
          </strong>
          <div className="promoWave" />
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="topbarBrandText">
            Low-code platform for data, AI, and machine learning
          </div>

          <div className="topbarRight">
            <button className="topbarIcon" aria-label="Help">
              <CircleHelp />
            </button>
            <button className="topbarIcon" aria-label="Notifications">
              <Bell />
            </button>
            <div className="avatar">Y</div>
            <button className="workspaceButton">
              My Workspace <ChevronDown size={15} />
            </button>
          </div>
        </header>

        <div className="content">
          <div className="workflowHeader">
            <div className="workflowTitleArea">
              <div className="breadcrumb">
                ML Studio <span>›</span> Workflows
              </div>

              <h1>Customer Churn Prediction</h1>

              <p className="subtitle">
                End-to-end workflow from data to model deployment
              </p>

              <div className="workflowBadges">
                <span className="savedBadge">
                  <Check size={14} /> Saved
                </span>
                <span className="readyBadge">
                  <span /> Ready to Run
                </span>
              </div>
            </div>

            <div className="headerActions">
              <button className="outlineButton">＋ New Workflow</button>
              <button className="outlineButton">
                <Save size={15} /> Save
              </button>
              <button className="primaryButton">
                <Play size={15} /> Run
              </button>
              <button className="moreButton" aria-label="More options">
                ⋮
              </button>
            </div>
          </div>

          <section className="builderGrid">
            <aside className="nodeLibrary">
              <h2>Nodes</h2>

              <label className="searchBox">
                <Search size={15} />
                <input placeholder="Search nodes..." />
              </label>

              <div className="libraryGroup">
                <strong><Database size={15} /> Data</strong>
                <button>▤　Data Ingestion</button>
                <button>◇　Data Validation</button>
              </div>

              <div className="libraryGroup">
                <strong>▱　Data Preparation</strong>
                <button>▥　EDA (Auto)</button>
                <button>☷　Preprocessing</button>
                <button>✧　Feature Engineering</button>
              </div>

              <div className="libraryGroup">
                <strong><Box size={15} /> Modeling</strong>
                <button><Zap size={14} /> AutoML</button>
                <button><Play size={14} /> Train Model</button>
                <button>▥　Evaluate Model</button>
              </div>

              <div className="libraryGroup">
                <strong><Rocket size={15} /> Deployment</strong>
                <button>♧　Deploy Model</button>
              </div>
            </aside>

            <section className="canvasPanel">
              <div className="canvasToolbar">
                <div>
                  <strong>Workflow canvas</strong>
                  <span>Drag cards to move them. Drag empty space to pan.</span>
                </div>
                <button className="addStepButton">＋ Add step</button>
              </div>

              <div className="canvas">
                <div className="savedNote">
                  <span /> All changes saved
                </div>

                <ReactFlow
                  nodes={nodes}
                  edges={edges}
                  nodeTypes={nodeTypes}
                  onNodesChange={onNodesChange}
                  onEdgesChange={onEdgesChange}
                  onConnect={connectNodes}
                  nodesDraggable
                  nodesConnectable
                  elementsSelectable
                  panOnDrag
                  zoomOnScroll
                  zoomOnPinch
                  fitView
                  fitViewOptions={{ padding: 0.12 }}
                  minZoom={0.35}
                  maxZoom={1.7}
                >
                  <Background color="#e5eaf4" gap={19} size={1} />

                  <Controls
                    position="bottom-left"
                    showZoom
                    showFitView
                    showInteractive
                  />

                  <MiniMap
                    position="bottom-right"
                    pannable
                    zoomable
                    nodeColor="#b8a8f5"
                    maskColor="rgba(245, 246, 252, 0.65)"
                  />
                </ReactFlow>
              </div>
            </section>

            <aside className="inspector">
              <div className="inspectorHeading">
                <h2><Zap size={19} /> AutoML</h2>
                <button aria-label="Close panel">×</button>
              </div>

              <p>
                Automatically train and compare multiple ML models, then
                recommend the best one.
              </p>

              <label>Task Type</label>
              <div className="segmentedControl">
                <button className="selectedOption">Classification</button>
                <button>Regression</button>
              </div>

              <label htmlFor="targetColumn">Target Column</label>
              <select id="targetColumn">
                <option>Churn</option>
              </select>

              <label htmlFor="modelSearch">Model Search</label>
              <select id="modelSearch">
                <option>Balanced (Recommended)</option>
                <option>Fast</option>
                <option>Thorough</option>
              </select>

              <details className="advancedOptions">
                <summary>Advanced Options</summary>
                <p>Additional model settings will appear here.</p>
              </details>
            </aside>
          </section>

          <section className="lowerGrid">
            <div className="edaPanel">
              <div className="tabs">
                <button className="activeTab">▥　EDA Insights</button>
                <button><Table2 size={15} /> Data Preview</button>
                <button><FileText size={15} /> Pipeline Logs</button>
              </div>

              <div className="metricCards">
                <div className="metricCard">
                  <Database />
                  <strong>7,043</strong>
                  <span>Rows</span>
                </div>
                <div className="metricCard">
                  <Box />
                  <strong>21</strong>
                  <span>Columns</span>
                </div>
                <div className="metricCard warningMetric">
                  <span className="warningIcon">!</span>
                  <strong>0.26%</strong>
                  <span>Missing Values</span>
                </div>
                <div className="metricCard">
                  <span className="duplicateIcon">▣</span>
                  <strong>0</strong>
                  <span>Duplicates</span>
                </div>
              </div>

              <div className="chartCards">
                <div className="chartCard">
                  <strong>Target Distribution (Churn)</strong>
                  <div className="donutChart">
                    <span>26.5%<small>Churn</small></span>
                  </div>
                  <div className="chartLegend">
                    <span><i className="legendPurple" /> Churn</span>
                    <span><i className="legendLavender" /> No Churn</span>
                  </div>
                </div>

                <div className="chartCard">
                  <strong>Age Distribution</strong>
                  <div className="barChart">
                    {[35, 58, 82, 72, 64, 50, 31, 17, 10].map((height, index) => (
                      <i key={index} style={{ height: `${height}%` }} />
                    ))}
                  </div>
                  <div className="chartAxis">20　30　40　50　60　70</div>
                </div>

                <div className="chartCard">
                  <strong>Monthly Charges vs. Churn</strong>
                  <div className="comparisonChart">
                    <div className="boxPlot noChurn"><i /></div>
                    <div className="boxPlot churn"><i /></div>
                  </div>
                  <div className="chartAxis">No Churn　　　　　　 Churn</div>
                </div>
              </div>
            </div>

            <aside className="runResults">
              <div className="resultsHeader">
                <h2><Check size={18} /> Run Results</h2>
                <span>Not run yet</span>
              </div>

              <div className="resultNotice">
                <Check size={15} />
                Sample results shown for the design
              </div>

              <div className="bestModel">
                <strong>Best Model</strong>
                <div className="modelName">
                  <span className="trophy">♕</span>
                  <b>XGBoost</b>
                  <span className="recommended">Recommended</span>
                </div>

                <div className="scoreGrid">
                  <div>Accuracy<strong>0.87</strong></div>
                  <div>F1 Score<strong>0.85</strong></div>
                  <div>ROC-AUC<strong>0.91</strong></div>
                </div>
              </div>

              <div className="resultActions">
                <button>▥　View Details</button>
                <button className="deployButton">
                  <Rocket size={14} /> Deploy Model
                </button>
                <button><Code2 size={14} /> Export Code</button>
              </div>
            </aside>
          </section>
        </div>
      </main>
    </div>
  );
}