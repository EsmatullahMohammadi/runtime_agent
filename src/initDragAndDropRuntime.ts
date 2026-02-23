export function initDragAndDropWrapperRuntime(): void {
  type WorkingMode = "preview" | "editing";

  let workingMode: WorkingMode = "preview";
  let projectId: string | null = null;

  let originRef = "";
  let projectRef = "";
  let visible = false;

  /* ---------------- SESSION RESTORE ---------------- */

  const restoreSession = () => {
    const storedProjectId = sessionStorage.getItem("active_project_id");

    if (!storedProjectId) return;

    const storedMode = sessionStorage.getItem(
      `working_mode_${storedProjectId}`,
    );

    if (storedMode === "editing" || storedMode === "preview") {
      workingMode = storedMode;
      projectId = storedProjectId;
    }
  };

  /* ---------------- REMOVE OVERLAY ---------------- */

  const removeResizeOverlay = () => {
    document?.querySelector(".resize-handles-overlay")?.remove();
  };

  /* ---------------- DASHBOARD OPEN ---------------- */

  const openDashboard = () => {
    if (!originRef || !projectRef) return;

    window.open(
      `${originRef}/dashboard/project/${projectRef}?tab=Preview&target=ai`,
      "_blank",
    );
  };

  /* ---------------- BADGE ---------------- */

  const createBadge = () => {
    if (!visible) return;
    if (document.getElementById("craft-runtime-badge")) return;

    const badge = document.createElement("div");
    badge.id = "craft-runtime-badge";

    badge.style.position = "fixed";
    badge.style.bottom = "16px";
    badge.style.right = "16px";
    badge.style.zIndex = "9999";
    badge.style.cursor = "pointer";

    badge.innerHTML = `
      <div style="
        display:flex;
        align-items:center;
        gap:6px;
        padding:6px 10px;
        border-radius:999px;
        background:rgba(17,17,17,0.9);
        backdrop-filter:blur(12px);
        border:1px solid rgba(255,255,255,0.1);
        box-shadow:0 10px 30px rgba(0,0,0,0.3);
        font-size:10px;
        font-weight:bold;
        color:#ddd;
      ">
        Built with CraftApp
      </div>
    `;

    badge.onclick = openDashboard;

    document.body.appendChild(badge);
  };

  /* ---------------- ENV DETECTION ---------------- */

  const detectEnvironment = () => {
    const { pathname } = window.parent.location;

    projectRef = pathname.split("/customer/")[1]?.split("/")[0];
    originRef = window.parent.origin;

    const isOutsideStudio = pathname.startsWith("/customer/");
    const builtBy = "craftapp-ai";

    if (isOutsideStudio && builtBy === "craftapp-ai") {
      visible = true;
      createBadge();
    }
  };

  /* ---------------- WORKING MODE ---------------- */

  const updateWorkingMode = (mode: "preview" | "editing", projId: string) => {
    workingMode = mode;
    projectId = projId;

    sessionStorage.setItem("active_project_id", projId);
    sessionStorage.setItem(`working_mode_${projId}`, mode);

    if (mode === "preview") {
      removeResizeOverlay();
    }

    if (mode === "editing") {
      loadDragAndDrop();
    }
  };

  const listenWorkingMode = () => {
    document.addEventListener("UPDATE_WORKING_MODE", (event: Event) => {
      const custom = event as CustomEvent<{
        mode: "preview" | "editing";
        projectId: string;
      }>;

      updateWorkingMode(custom.detail.mode, custom.detail.projectId);
    });
  };

  /* ---------------- LOAD CHILD RUNTIMES ---------------- */

  const loadDragAndDrop = () => {
    if ((window as any).DragAndDropRuntimeInit) {
      (window as any).DragAndDropRuntimeInit();
    }
  };

  const loadPathTracker = () => {
    if ((window as any).PathTrackerRuntimeInit) {
      (window as any).PathTrackerRuntimeInit();
    }
  };

  /* ---------------- INIT ---------------- */

  restoreSession();
  detectEnvironment();
  listenWorkingMode();
  loadPathTracker();

  if (workingMode === ("editing" as any)) {
    loadDragAndDrop();
  }
}
