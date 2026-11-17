import { FormEvent, ReactNode, useMemo, useState } from "react";

type Page = "dashboard" | "create" | "generator" | "library" | "review" | "templates" | "settings";
type IconName =
  | "grid"
  | "plus"
  | "library"
  | "review"
  | "sparkles"
  | "settings"
  | "search"
  | "bell"
  | "arrow"
  | "file"
  | "clock"
  | "check"
  | "copy"
  | "refresh"
  | "edit"
  | "filter"
  | "chevron"
  | "info"
  | "save"
  | "external"
  | "more"
  | "user";

const paths: Record<IconName, ReactNode> = {
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14M5 12h14" />
    </>
  ),
  library: (
    <>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
    </>
  ),
  review: (
    <>
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </>
  ),
  sparkles: (
    <>
      <path d="m12 3-1.2 3.3a3 3 0 0 1-1.8 1.8L5.7 9.3 9 10.5a3 3 0 0 1 1.8 1.8L12 15.6l1.2-3.3a3 3 0 0 1 1.8-1.8l3.3-1.2L15 8.1a3 3 0 0 1-1.8-1.8L12 3Z" />
      <path d="m19 16-.6 1.6a2 2 0 0 1-1.2 1.2l-1.6.6 1.6.6a2 2 0 0 1 1.2 1.2L19 23l.6-1.8a2 2 0 0 1 1.2-1.2l1.6-.6-1.6-.6a2 2 0 0 1-1.2-1.2L19 16Z" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V21h-4v-.08A1.7 1.7 0 0 0 9 19.37a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.63 15 1.7 1.7 0 0 0 3.08 14H3v-4h.08A1.7 1.7 0 0 0 4.63 9a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.63h.01A1.7 1.7 0 0 0 10 3.08V3h4v.08A1.7 1.7 0 0 0 15 4.63a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.37 9v.01A1.7 1.7 0 0 0 20.92 10H21v4h-.08A1.7 1.7 0 0 0 19.4 15Z" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
    </>
  ),
  arrow: (
    <>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </>
  ),
  file: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6M8 13h8M8 17h6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  check: (
    <>
      <path d="m5 12 4 4L19 6" />
    </>
  ),
  copy: (
    <>
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 7h-5V2" />
      <path d="M20 7a9 9 0 1 0 1 8" />
    </>
  ),
  edit: (
    <>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
    </>
  ),
  filter: (
    <>
      <path d="M4 5h16M7 12h10M10 19h4" />
    </>
  ),
  chevron: (
    <>
      <path d="m9 18 6-6-6-6" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  save: (
    <>
      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z" />
      <path d="M17 21v-8H7v8M7 3v5h8" />
    </>
  ),
  external: (
    <>
      <path d="M15 3h6v6M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </>
  ),
  more: (
    <>
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
};

function Icon({
  name,
  size = 18,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const navItems: { page: Page; label: string; icon: IconName }[] = [
  { page: "dashboard", label: "Dashboard", icon: "grid" },
  { page: "create", label: "Create New PK", icon: "plus" },
  { page: "library", label: "PK Library", icon: "library" },
  { page: "review", label: "PK Review", icon: "review" },
  { page: "templates", label: "Prompt Templates", icon: "sparkles" },
  { page: "settings", label: "Settings", icon: "settings" },
];

const libraryRows = [
  {
    name: "BuildPro Portland Cement Type I",
    category: "Cement",
    created: "May 12, 2025",
    updated: "Jun 18, 2025",
    status: "Completed",
  },
  {
    name: "LumiStone Porcelain Tile 60×60",
    category: "Ceramic",
    created: "Jun 02, 2025",
    updated: "Jun 17, 2025",
    status: "Pending Review",
  },
  {
    name: "AquaFlow PVC Pressure Pipe PN10",
    category: "Pipe",
    created: "Jun 11, 2025",
    updated: "Jun 16, 2025",
    status: "Draft",
  },
  {
    name: "Duracem Masonry Cement",
    category: "Cement",
    created: "Apr 24, 2025",
    updated: "Jun 12, 2025",
    status: "Completed",
  },
  {
    name: "TerraClay Roof Tile Classic",
    category: "Ceramic",
    created: "May 29, 2025",
    updated: "Jun 08, 2025",
    status: "Needs Revision",
  },
  {
    name: "HydroCore HDPE Pipe 110mm",
    category: "Pipe",
    created: "May 20, 2025",
    updated: "Jun 05, 2025",
    status: "Completed",
  },
];

const recent = libraryRows.slice(0, 4);
const templates = [
  {
    name: "Cement Product Knowledge – Standard",
    category: "Cement",
    desc: "Creates structured PK covering composition, strength, standards, applications, and handling guidance.",
    updated: "Jun 14, 2025",
  },
  {
    name: "Ceramic Product Knowledge – Standard",
    category: "Ceramic",
    desc: "Generates clear product knowledge for tiles, sanitary ware, finishes, and installation use cases.",
    updated: "Jun 08, 2025",
  },
  {
    name: "Pipe Product Knowledge – Technical",
    category: "Pipe",
    desc: "Focuses on dimensions, pressure ratings, connections, compliance, and installation environments.",
    updated: "May 30, 2025",
  },
];

const productDefaults = {
  name: "AquaFlow PVC Pressure Pipe PN10",
  category: "Pipe",
  brand: "AquaFlow",
  sku: "AFP-PVC-110-PN10",
  material: "Unplasticized Polyvinyl Chloride (uPVC)",
  dimensions: "110 mm OD × 4.2 mm wall, 6 m length",
  color: "Dark gray",
  weight: "8.7 kg per length",
  specs: "Nominal pressure: 10 bar\nStandard: ISO 1452\nConnection: Solvent cement socket",
  function:
    "Conveys potable water and pressurized fluids in residential, commercial, and agricultural systems.",
  benefits:
    "Corrosion resistant, lightweight, low maintenance, smooth internal surface for efficient flow.",
  applications:
    "Water distribution, irrigation networks, building services, and industrial process lines.",
  notes:
    "Store horizontally under cover. Follow local installation requirements and use compatible fittings.",
  source: "AquaFlow Technical Data Sheet AFP-PVC-PN10, Rev. 3 (2025)",
};

function Badge({ status }: { status: string }) {
  return (
    <span className={`badge badge-${status.toLowerCase().replaceAll(" ", "-")}`}>
      <span className="badge-dot" />
      {status}
    </span>
  );
}

function Button({
  children,
  variant = "primary",
  icon,
  onClick,
  type = "button",
  disabled = false,
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "danger" | "ghost";
  icon?: IconName;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  return (
    <button className={`btn btn-${variant}`} onClick={onClick} type={type} disabled={disabled}>
      {icon && <Icon name={icon} size={16} />} {children}
    </button>
  );
}

function PageHeading({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );
}

function Field({
  label,
  required,
  helper,
  children,
}: {
  label: string;
  required?: boolean;
  helper?: string;
  children: ReactNode;
}) {
  return (
    <label className="field">
      <span>
        {label}
        {required && <b> *</b>}
      </span>
      {children}
      {helper && <small>{helper}</small>}
    </label>
  );
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`card ${className}`}>{children}</section>;
}

function Dashboard({ go }: { go: (p: Page) => void }) {
  const stats = [
    {
      label: "Total Product Knowledge",
      value: "128",
      change: "+12 this month",
      icon: "file" as IconName,
      tone: "blue",
    },
    {
      label: "Draft PK",
      value: "18",
      change: "4 updated today",
      icon: "edit" as IconName,
      tone: "slate",
    },
    {
      label: "Completed PK",
      value: "96",
      change: "+8 this month",
      icon: "check" as IconName,
      tone: "green",
    },
    {
      label: "Pending Review",
      value: "14",
      change: "Needs your attention",
      icon: "clock" as IconName,
      tone: "amber",
    },
  ];
  return (
    <>
      <div className="welcome">
        <div>
          <span className="eyebrow">PRODUCT KNOWLEDGE WORKSPACE</span>
          <h1>Welcome to PK Studio!</h1>
          <p>Create, review, and manage Product Knowledge efficiently.</p>
        </div>
        <Button icon="plus" onClick={() => go("create")}>
          Create New PK
        </Button>
      </div>
      <div className="stats-grid">
        {stats.map((s) => (
          <Card key={s.label} className="stat-card">
            <div className={`stat-icon ${s.tone}`}>
              <Icon name={s.icon} />
            </div>
            <div>
              <p>{s.label}</p>
              <strong>{s.value}</strong>
              <small>{s.change}</small>
            </div>
          </Card>
        ))}
      </div>
      <Card>
        <div className="card-header">
          <div>
            <h2>Recent activity</h2>
            <p>Your most recently created and updated documents.</p>
          </div>
          <button className="text-button" onClick={() => go("library")}>
            View all PK <Icon name="arrow" size={15} />
          </button>
        </div>
        <DataTable rows={recent} go={go} />
      </Card>
      <div className="workflow-card">
        <div className="workflow-intro">
          <span>
            <Icon name="sparkles" />
          </span>
          <div>
            <h3>Your PK workflow</h3>
            <p>A guided process designed for quality and control.</p>
          </div>
        </div>
        {["Product input", "Generate prompt", "Use with AI", "Human review", "Save to library"].map(
          (x, i) => (
            <div className="workflow-step" key={x}>
              <b>{i + 1}</b>
              <span>{x}</span>
              {i < 4 && <Icon name="chevron" size={14} />}
            </div>
          ),
        )}
      </div>
    </>
  );
}

function DataTable({
  rows,
  go,
  showCreated = false,
}: {
  rows: typeof libraryRows;
  go: (p: Page) => void;
  showCreated?: boolean;
}) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Product name</th>
            <th>Category</th>
            {showCreated && <th>Created date</th>}
            <th>Last updated</th>
            <th>Status</th>
            <th className="align-right">Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <td>
                <div className="product-cell">
                  <span>
                    <Icon name="file" size={17} />
                  </span>
                  <strong>{r.name}</strong>
                </div>
              </td>
              <td>
                <span className="category">{r.category}</span>
              </td>
              {showCreated && <td>{r.created}</td>}
              <td>{r.updated}</td>
              <td>
                <Badge status={r.status} />
              </td>
              <td className="align-right">
                <button className="row-action" onClick={() => go("review")}>
                  {r.status === "Completed" ? "View" : "Edit"} <Icon name="chevron" size={14} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CreatePage({
  go,
  product,
  setProduct,
}: {
  go: (p: Page) => void;
  product: typeof productDefaults;
  setProduct: (p: typeof productDefaults) => void;
}) {
  const update = (key: keyof typeof productDefaults, value: string) =>
    setProduct({ ...product, [key]: value });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    go("generator");
  };
  return (
    <>
      <PageHeading
        title="Create New Product Knowledge"
        description="Add accurate product information to prepare a structured AI prompt."
        action={
          <div className="step-pill">
            <span>Step 1 of 3</span>
            <b>Product information</b>
          </div>
        }
      />
      <div className="notice">
        <Icon name="info" />
        <div>
          <strong>Start with verified product information</strong>
          <p>
            Complete as many fields as possible. The information below will be organized into a
            prompt—no data is sent to an AI service.
          </p>
        </div>
      </div>
      <form onSubmit={submit}>
        <FormSection
          number="01"
          title="Basic information"
          description="Identify the product and how it should be classified."
        >
          <div className="form-grid">
            <Field label="Product Name" required>
              <input
                value={product.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="e.g. BuildPro Portland Cement Type I"
              />
            </Field>
            <Field label="Product Category" required>
              <select value={product.category} onChange={(e) => update("category", e.target.value)}>
                <option>Cement</option>
                <option>Ceramic</option>
                <option>Pipe</option>
                <option>Other</option>
              </select>
            </Field>
            <Field label="Brand" helper="Use the customer-facing brand name.">
              <input
                value={product.brand}
                onChange={(e) => update("brand", e.target.value)}
                placeholder="e.g. BuildPro"
              />
            </Field>
            <Field label="Product Code / SKU">
              <input
                value={product.sku}
                onChange={(e) => update("sku", e.target.value)}
                placeholder="e.g. BP-PC-001"
              />
            </Field>
          </div>
        </FormSection>
        <FormSection
          number="02"
          title="Product specifications"
          description="Document measurable and technical product details."
        >
          <div className="form-grid">
            <Field label="Material">
              <input
                value={product.material}
                onChange={(e) => update("material", e.target.value)}
                placeholder="Main material or composition"
              />
            </Field>
            <Field label="Dimensions">
              <input
                value={product.dimensions}
                onChange={(e) => update("dimensions", e.target.value)}
                placeholder="Length × width × height"
              />
            </Field>
            <Field label="Color">
              <input
                value={product.color}
                onChange={(e) => update("color", e.target.value)}
                placeholder="Available color or finish"
              />
            </Field>
            <Field label="Weight">
              <input
                value={product.weight}
                onChange={(e) => update("weight", e.target.value)}
                placeholder="Weight and unit"
              />
            </Field>
            <Field
              label="Technical Specifications"
              helper="Include standards, ratings, tolerances, or performance data."
            >
              <textarea
                value={product.specs}
                onChange={(e) => update("specs", e.target.value)}
                placeholder="Add each specification on a new line"
                rows={4}
              />
            </Field>
          </div>
        </FormSection>
        <FormSection
          number="03"
          title="Product description"
          description="Explain what the product does, where it is used, and why it matters."
        >
          <div className="form-grid">
            <Field label="Product Function">
              <textarea
                value={product.function}
                onChange={(e) => update("function", e.target.value)}
                placeholder="What does this product do?"
                rows={3}
              />
            </Field>
            <Field label="Product Benefits">
              <textarea
                value={product.benefits}
                onChange={(e) => update("benefits", e.target.value)}
                placeholder="List the key customer benefits"
                rows={3}
              />
            </Field>
            <Field label="Product Applications">
              <textarea
                value={product.applications}
                onChange={(e) => update("applications", e.target.value)}
                placeholder="Where and how is it typically used?"
                rows={3}
              />
            </Field>
            <Field label="Additional Notes">
              <textarea
                value={product.notes}
                onChange={(e) => update("notes", e.target.value)}
                placeholder="Safety, storage, or handling notes"
                rows={3}
              />
            </Field>
            <Field
              label="Product Information Source"
              required
              helper="Cite a technical data sheet, catalog, or other verified source."
            >
              <input
                value={product.source}
                onChange={(e) => update("source", e.target.value)}
                placeholder="e.g. Technical Data Sheet, Rev. 2"
              />
            </Field>
          </div>
        </FormSection>
        <div className="form-actions">
          <Button variant="secondary" icon="save">
            Save as Draft
          </Button>
          <Button type="submit" icon="sparkles">
            Generate Prompt <Icon name="arrow" size={16} />
          </Button>
        </div>
      </form>
    </>
  );
}

function FormSection({
  number,
  title,
  description,
  children,
}: {
  number: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <Card className="form-section">
      <div className="section-heading">
        <span>{number}</span>
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </div>
      {children}
    </Card>
  );
}

function PromptGenerator({
  go,
  product,
}: {
  go: (p: Page) => void;
  product: typeof productDefaults;
}) {
  const makePrompt =
    () => `You are a product knowledge specialist. Create a clear, factual Product Knowledge document using only the verified information provided below. Do not invent missing claims, certifications, or performance data.

PRODUCT IDENTITY
Product: ${product.name}
Category: ${product.category}
Brand: ${product.brand}
SKU: ${product.sku}

SPECIFICATIONS
Material: ${product.material}
Dimensions: ${product.dimensions}
Color: ${product.color}
Weight: ${product.weight}
Technical details:
${product.specs}

PRODUCT CONTEXT
Function: ${product.function}
Benefits: ${product.benefits}
Applications: ${product.applications}
Additional notes: ${product.notes}
Source: ${product.source}

OUTPUT REQUIREMENTS
Use these headings: Product Overview, Key Features, Technical Specifications, Benefits, Applications, Handling Guidance, and Source. Use concise professional language. Flag any unclear or missing information for human review.`;
  const [prompt, setPrompt] = useState(makePrompt);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard?.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <>
      <PageHeading
        title="Prompt Generator"
        description="Review the structured prompt, then copy it to your preferred AI assistant."
        action={
          <div className="step-pill">
            <span>Step 2 of 3</span>
            <b>Generate prompt</b>
          </div>
        }
      />
      <div className="notice blue">
        <Icon name="info" />
        <div>
          <strong>Manual AI workflow</strong>
          <p>
            Review product information before using the generated prompt with an AI assistant. PK
            Studio is not connected to Gemini or any other AI service.
          </p>
        </div>
      </div>
      <div className="generator-grid">
        <div className="generator-side">
          <Card>
            <div className="card-header compact">
              <div>
                <h2>Product summary</h2>
                <p>Source information used in this prompt.</p>
              </div>
              <button className="icon-button" onClick={() => go("create")}>
                <Icon name="edit" size={16} />
              </button>
            </div>
            <div className="summary-list">
              {[
                ["Product", product.name],
                ["Category", product.category],
                ["Brand", product.brand],
                ["SKU", product.sku],
                ["Source", product.source],
              ].map(([k, v]) => (
                <div key={k}>
                  <span>{k}</span>
                  <strong>{v}</strong>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <h2>Selected template</h2>
            <div className="template-selected">
              <span>
                <Icon name="sparkles" />
              </span>
              <div>
                <strong>{product.category} Product Knowledge</strong>
                <p>Standard structured template</p>
              </div>
              <Icon name="check" className="selected-check" />
            </div>
            <button className="text-button">
              Change template <Icon name="chevron" size={14} />
            </button>
          </Card>
          <div className="mini-note">
            <Icon name="info" size={17} />
            <p>
              Generated prompts organize your input; they do not verify whether product facts are
              accurate.
            </p>
          </div>
        </div>
        <Card className="prompt-card">
          <div className="card-header compact">
            <div>
              <h2>Structured AI prompt</h2>
              <p>Edit the prompt if you need to add context or instructions.</p>
            </div>
            <span className="word-count">{prompt.length.toLocaleString()} characters</span>
          </div>
          <textarea
            className="prompt-area"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <div className="prompt-actions">
            <Button variant="secondary" icon="refresh" onClick={() => setPrompt(makePrompt())}>
              Regenerate Prompt
            </Button>
            <Button icon={copied ? "check" : "copy"} onClick={copy}>
              {copied ? "Copied!" : "Copy Prompt"}
            </Button>
          </div>
        </Card>
      </div>
      <div className="next-step">
        <div>
          <span>Next step</span>
          <h3>Use the prompt, then return for human review</h3>
          <p>
            Paste this prompt into your AI assistant, copy the generated response, and continue to
            the review workspace.
          </p>
        </div>
        <Button icon="arrow" onClick={() => go("review")}>
          Continue to PK Review
        </Button>
      </div>
    </>
  );
}

function ReviewPage({ go }: { go: (p: Page) => void }) {
  const [status, setStatus] = useState("Draft");
  const [content, setContent] = useState(`# AquaFlow PVC Pressure Pipe PN10

## Product Overview
AquaFlow PVC Pressure Pipe PN10 is a lightweight uPVC piping solution designed to convey potable water and pressurized fluids in residential, commercial, agricultural, and selected industrial systems.

## Key Features
• Corrosion-resistant unplasticized PVC construction
• Smooth internal surface supports efficient fluid flow
• Solvent cement socket connection
• Supplied in 6-meter lengths

## Technical Specifications
• Outside diameter: 110 mm
• Wall thickness: 4.2 mm
• Nominal pressure: 10 bar
• Product standard: ISO 1452
• Approximate weight: 8.7 kg per length

## Benefits and Applications
The product is lightweight, low maintenance, and suitable for water distribution, irrigation networks, building services, and compatible industrial process lines.

## Handling Guidance
Store pipes horizontally under cover. Use compatible fittings and follow applicable local installation requirements.`);
  const checks = [
    "Product identity available",
    "Specifications included",
    "Product description included",
    "Product applications included",
    "Source information provided",
  ];
  const [checked, setChecked] = useState([true, true, true, true, false]);
  return (
    <>
      <PageHeading
        title="Product Knowledge Review"
        description="Review, edit, and validate generated information before it enters the PK Library."
        action={
          <div className="step-pill">
            <span>Step 3 of 3</span>
            <b>Human review</b>
          </div>
        }
      />
      <div className="review-warning">
        <Icon name="review" />
        <div>
          <strong>Human review is required</strong>
          <p>
            AI-generated information may be incomplete or inaccurate. Verify all claims against the
            cited source before marking this document ready for approval.
          </p>
        </div>
      </div>
      <div className="review-meta">
        <div>
          <span className="doc-icon">
            <Icon name="file" />
          </span>
          <div>
            <span>PRODUCT KNOWLEDGE</span>
            <h2>AquaFlow PVC Pressure Pipe PN10</h2>
            <p>
              Pipe <i /> AFP-PVC-110-PN10 <i /> Last saved 8 minutes ago
            </p>
          </div>
        </div>
        <Badge status={status} />
      </div>
      <div className="review-grid">
        <Card className="editor-card">
          <div className="editor-toolbar">
            <select>
              <option>Paragraph</option>
              <option>Heading 2</option>
            </select>
            <span />
            <button>
              <b>B</b>
            </button>
            <button>
              <i>I</i>
            </button>
            <button>• List</button>
            <button>1. List</button>
            <span />
            <button>↶</button>
            <button>↷</button>
          </div>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} />
          <div className="editor-footer">
            <span>1,247 words</span>
            <span>Last edited by you</span>
          </div>
        </Card>
        <aside className="review-side">
          <Card>
            <div className="completion-head">
              <div>
                <h2>Completeness check</h2>
                <p>Confirm every required section.</p>
              </div>
              <strong>{checked.filter(Boolean).length}/5</strong>
            </div>
            <div className="progress">
              <i style={{ width: `${checked.filter(Boolean).length * 20}%` }} />
            </div>
            <div className="check-list">
              {checks.map((c, i) => (
                <label key={c}>
                  <input
                    type="checkbox"
                    checked={checked[i]}
                    onChange={() => setChecked(checked.map((x, n) => (n === i ? !x : x)))}
                  />
                  <span>
                    <Icon name="check" size={14} />
                  </span>
                  {c}
                </label>
              ))}
            </div>
          </Card>
          <Card>
            <h2>Review status</h2>
            <p className="muted">Set the document's current review state.</p>
            <div className="status-options">
              {["Draft", "Needs Revision", "Ready for Approval"].map((s) => (
                <label className={status === s ? "selected" : ""} key={s}>
                  <input
                    type="radio"
                    name="status"
                    checked={status === s}
                    onChange={() => setStatus(s)}
                  />
                  <span />
                  <div>
                    <strong>{s}</strong>
                    <small>
                      {s === "Draft"
                        ? "Work is still in progress"
                        : s === "Needs Revision"
                          ? "Changes are required"
                          : "All information is verified"}
                    </small>
                  </div>
                </label>
              ))}
            </div>
          </Card>
          <Card className="source-card">
            <h2>Source information</h2>
            <p>
              AquaFlow Technical Data Sheet
              <br />
              AFP-PVC-PN10, Rev. 3 (2025)
            </p>
            <button>
              <Icon name="external" size={15} /> View source reference
            </button>
          </Card>
        </aside>
      </div>
      <div className="sticky-actions">
        <Button variant="secondary" icon="save">
          Save Changes
        </Button>
        <div>
          <Button variant="danger" onClick={() => setStatus("Needs Revision")}>
            Mark as Needs Revision
          </Button>
          <Button
            icon="check"
            onClick={() => setStatus("Ready for Approval")}
            disabled={!checked.every(Boolean)}
          >
            Mark as Ready for Approval
          </Button>
        </div>
      </div>
    </>
  );
}

function LibraryPage({ go }: { go: (p: Page) => void }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All categories");
  const [status, setStatus] = useState("All statuses");
  const rows = useMemo(
    () =>
      libraryRows.filter(
        (r) =>
          r.name.toLowerCase().includes(search.toLowerCase()) &&
          (category === "All categories" || r.category === category) &&
          (status === "All statuses" || r.status === status),
      ),
    [search, category, status],
  );
  return (
    <>
      <PageHeading
        title="PK Library"
        description="Find, review, and manage all Product Knowledge documents."
        action={
          <Button icon="plus" onClick={() => go("create")}>
            Create New PK
          </Button>
        }
      />
      <Card className="library-card">
        <div className="filters">
          <label className="search">
            <Icon name="search" />
            <input
              placeholder="Search by product name, code, or brand..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <kbd>⌘ K</kbd>
          </label>
          <div className="select-wrap">
            <Icon name="filter" size={16} />
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>All categories</option>
              <option>Cement</option>
              <option>Ceramic</option>
              <option>Pipe</option>
            </select>
          </div>
          <div className="select-wrap">
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option>All statuses</option>
              <option>Draft</option>
              <option>Pending Review</option>
              <option>Needs Revision</option>
              <option>Completed</option>
            </select>
          </div>
        </div>
        <div className="results-bar">
          <span>
            <b>{rows.length}</b> product knowledge documents
          </span>
          <button>
            Last updated <Icon name="chevron" size={14} />
          </button>
        </div>
        <DataTable rows={rows as typeof libraryRows} go={go} showCreated />
        <div className="pagination">
          <span>
            Showing 1–{rows.length} of {rows.length}
          </span>
          <div>
            <button disabled>Previous</button>
            <button className="active">1</button>
            <button>2</button>
            <button>3</button>
            <button>Next</button>
          </div>
        </div>
      </Card>
    </>
  );
}

function TemplatesPage() {
  const [showNew, setShowNew] = useState(false);
  return (
    <>
      <PageHeading
        title="Prompt Templates"
        description="Manage reusable prompt structures for consistent Product Knowledge."
        action={
          <Button icon="plus" onClick={() => setShowNew(true)}>
            Create New Template
          </Button>
        }
      />
      <div className="notice">
        <Icon name="sparkles" />
        <div>
          <strong>Templates create consistency</strong>
          <p>
            Templates define how product information is structured for an AI assistant. You can
            review and edit every generated prompt before using it.
          </p>
        </div>
      </div>
      <div className="template-grid">
        {templates.map((t) => (
          <Card className="template-card" key={t.name}>
            <div className={`template-icon ${t.category.toLowerCase()}`}>
              <Icon
                name={
                  t.category === "Pipe" ? "settings" : t.category === "Ceramic" ? "grid" : "file"
                }
              />
            </div>
            <button className="more">
              <Icon name="more" />
            </button>
            <span className="category">{t.category}</span>
            <h2>{t.name}</h2>
            <p>{t.desc}</p>
            <div className="template-footer">
              <small>Updated {t.updated}</small>
              <Button variant="secondary" icon="edit">
                Edit Template
              </Button>
            </div>
          </Card>
        ))}
        <button className="new-template-card" onClick={() => setShowNew(true)}>
          <span>
            <Icon name="plus" />
          </span>
          <strong>Create a new template</strong>
          <p>Build a reusable structure for another product category.</p>
        </button>
      </div>
      <Card className="template-guide">
        <div>
          <span>
            <Icon name="info" />
          </span>
          <div>
            <h2>Template best practices</h2>
            <p>
              Use clear instructions, request source citations, and explicitly tell the AI assistant
              not to invent missing product details.
            </p>
          </div>
        </div>
        <button>
          Read prompt guidelines <Icon name="arrow" size={15} />
        </button>
      </Card>
      {showNew && (
        <div className="modal-backdrop" onClick={() => setShowNew(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="card-header">
              <div>
                <h2>Create new template</h2>
                <p>Set up a reusable prompt structure.</p>
              </div>
              <button className="icon-button" onClick={() => setShowNew(false)}>
                ×
              </button>
            </div>
            <Field label="Template Name">
              <input placeholder="e.g. Insulation Product Knowledge" />
            </Field>
            <Field label="Product Category">
              <select>
                <option>Select a category</option>
                <option>Cement</option>
                <option>Ceramic</option>
                <option>Pipe</option>
                <option>Other</option>
              </select>
            </Field>
            <Field label="Description">
              <textarea rows={3} placeholder="Describe when this template should be used." />
            </Field>
            <div className="form-actions">
              <Button variant="secondary" onClick={() => setShowNew(false)}>
                Cancel
              </Button>
              <Button onClick={() => setShowNew(false)}>Create Template</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function SettingsPage() {
  return (
    <>
      <PageHeading
        title="Settings"
        description="Manage workspace preferences and future integrations."
      />
      <div className="settings-grid">
        <Card>
          <div className="settings-title">
            <span>
              <Icon name="user" />
            </span>
            <div>
              <h2>Profile preferences</h2>
              <p>Personalize your PK Studio experience.</p>
            </div>
          </div>
          <div className="form-grid">
            <Field label="Display name">
              <input defaultValue="Alex Morgan" />
            </Field>
            <Field label="Work email">
              <input defaultValue="alex.morgan@company.com" />
            </Field>
            <Field label="Default product category">
              <select>
                <option>Ask every time</option>
                <option>Cement</option>
                <option>Ceramic</option>
                <option>Pipe</option>
              </select>
            </Field>
          </div>
          <div className="form-actions">
            <Button>Save Preferences</Button>
          </div>
        </Card>
        <Card>
          <div className="settings-title">
            <span>
              <Icon name="bell" />
            </span>
            <div>
              <h2>Notifications</h2>
              <p>Choose which workspace updates you receive.</p>
            </div>
          </div>
          {[
            "PK assigned to me for review",
            "Document status changes",
            "Weekly activity summary",
          ].map((x, i) => (
            <label className="toggle-row" key={x}>
              <div>
                <strong>{x}</strong>
                <p>
                  {i === 2
                    ? "A weekly digest of workspace activity."
                    : "Receive an in-app notification when this happens."}
                </p>
              </div>
              <input type="checkbox" defaultChecked={i < 2} />
              <span />
            </label>
          ))}
        </Card>
        <Card className="integration-card">
          <div className="settings-title">
            <span>
              <Icon name="external" />
            </span>
            <div>
              <h2>Integrations</h2>
              <p>Connect external tools to your workspace.</p>
            </div>
          </div>
          <div className="integration">
            <div className="drive-logo">G</div>
            <div>
              <strong>Google Drive</strong>
              <p>Save approved Product Knowledge directly to a shared Drive folder.</p>
            </div>
            <span>Future feature</span>
          </div>
          <div className="notice subtle">
            <Icon name="info" size={17} />
            <p>
              Google Drive is not currently connected. Documents remain within this UI prototype.
            </p>
          </div>
        </Card>
      </div>
    </>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>("dashboard");
  const [product, setProduct] = useState(productDefaults);
  const title =
    page === "generator"
      ? "Prompt Generator"
      : navItems.find((n) => n.page === page)?.label || "PK Studio";
  const go = (p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={() => go("dashboard")}>
          <span>
            <Icon name="sparkles" size={21} />
          </span>
          <div>
            <strong>PK Studio</strong>
            <small>Knowledge Assistant</small>
          </div>
        </button>
        <div className="nav-label">WORKSPACE</div>
        <nav>
          {navItems.slice(0, 5).map((n) => (
            <button
              key={n.page}
              className={
                page === n.page || (n.page === "create" && page === "generator") ? "active" : ""
              }
              onClick={() => go(n.page)}
            >
              <Icon name={n.icon} />
              <span>{n.label}</span>
              {n.page === "review" && <b>14</b>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className={page === "settings" ? "active" : ""} onClick={() => go("settings")}>
            <Icon name="settings" />
            <span>Settings</span>
          </button>
          <div className="help-card">
            <span>
              <Icon name="info" size={17} />
            </span>
            <strong>Need help?</strong>
            <p>Learn how to create high-quality Product Knowledge.</p>
            <button>
              View guide <Icon name="arrow" size={13} />
            </button>
          </div>
          <div className="sidebar-user">
            <span>AM</span>
            <div>
              <strong>Alex Morgan</strong>
              <small>Content Specialist</small>
            </div>
            <Icon name="more" size={18} />
          </div>
        </div>
      </aside>
      <div className="app-body">
        <header>
          <div className="breadcrumb">
            <span>PK Studio</span>
            <Icon name="chevron" size={13} />
            <strong>{title}</strong>
          </div>
          <div className="header-actions">
            <button className="header-search">
              <Icon name="search" size={17} />
              <span>Search</span>
              <kbd>⌘ K</kbd>
            </button>
            <button className="notification">
              <Icon name="bell" />
              <i />
            </button>
            <span className="header-divider" />
            <div className="header-avatar">AM</div>
          </div>
        </header>
        <main>
          {page === "dashboard" && <Dashboard go={go} />}
          {page === "create" && <CreatePage go={go} product={product} setProduct={setProduct} />}
          {page === "generator" && <PromptGenerator go={go} product={product} />}
          {page === "library" && <LibraryPage go={go} />}
          {page === "review" && <ReviewPage go={go} />}
          {page === "templates" && <TemplatesPage />}
          {page === "settings" && <SettingsPage />}
        </main>
      </div>
    </div>
  );
}
