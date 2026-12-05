const API_URL = "http://localhost:8080/api/aprendices";
const SEARCH_URL = `${API_URL}/buscar`;

const state = {
  aprendices: [],
  filtered: [],
  editingId: null,
};

const els = {
  alertBox: document.getElementById("alert-box"),
  loadingState: document.getElementById("loading-state"),
  emptyState: document.getElementById("empty-state"),
  table: document.getElementById("aprendices-table"),
  tableHead: document.getElementById("table-head"),
  tableBody: document.getElementById("table-body"),
  totalCount: document.getElementById("total-count"),
  searchInput: document.getElementById("search-input"),
  btnRefresh: document.getElementById("btn-refresh"),
  btnNew: document.getElementById("btn-new"),
  modalBackdrop: document.getElementById("modal-backdrop"),
  modalTitle: document.getElementById("modal-title"),
  btnCloseModal: document.getElementById("btn-close-modal"),
  btnCancel: document.getElementById("btn-cancel"),
  form: document.getElementById("aprendiz-form"),
  btnSave: document.getElementById("btn-save"),
  fields: {
    id: document.getElementById("field-id"),
    documento: document.getElementById("field-documento"),
    nombres: document.getElementById("field-nombres"),
    apellidos: document.getElementById("field-apellidos"),
    correo: document.getElementById("field-correo"),
    telefono: document.getElementById("field-telefono"),
    fechaNacimiento: document.getElementById("field-fechaNacimiento"),
    ciudad: document.getElementById("field-ciudad"),
    estado: document.getElementById("field-estado"),
  },
};

function escapeHtml(value) {
  if (value === null || value === undefined) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatDateCO(value) {
  if (!value) return "";
  const match = String(value).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return value;
  return `${match[3]}/${match[2]}/${match[1]}`;
}

function getRecordId(item) {
  return item.id ?? item._id;
}

function showAlert(message, type = "error") {
  els.alertBox.textContent = message;
  els.alertBox.className = `alert alert-${type}`;
  if (type === "success") {
    setTimeout(() => {
      els.alertBox.classList.add("hidden");
    }, 3500);
  }
}

function hideAlert() {
  els.alertBox.classList.add("hidden");
}

function setLoading(isLoading) {
  els.loadingState.classList.toggle("hidden", !isLoading);
  if (isLoading) {
    els.table.classList.add("hidden");
    els.emptyState.classList.add("hidden");
  }
}

function extractList(payload) {
  if (Array.isArray(payload)) return payload;
  if (payload && Array.isArray(payload.data)) return payload.data;
  if (payload && Array.isArray(payload.aprendices)) return payload.aprendices;
  return [];
}

async function fetchAprendices() {
  hideAlert();
  setLoading(true);
  try {
    const res = await fetch(API_URL);
    if (!res.ok) {
      throw new Error(`Error HTTP ${res.status} al consultar aprendices`);
    }
    const data = await res.json();
    state.aprendices = extractList(data);
    applyFilter();
  } catch (err) {
    state.aprendices = [];
    state.filtered = [];
    renderTable();
    showAlert(
      `No se pudo conectar con ${API_URL}. Verifica que el servidor esté encendido y tenga CORS habilitado. (${err.message})`
    );
  } finally {
    setLoading(false);
  }
}

async function applyFilter() {
  const q = els.searchInput.value.trim();
  if (!q) {
    state.filtered = [...state.aprendices];
    renderTable();
    return;
  }

  try {
    const res = await fetch(`${SEARCH_URL}?texto=${encodeURIComponent(q)}`);
    if (!res.ok) {
      throw new Error(`Error HTTP ${res.status} al buscar aprendices`);
    }
    const data = await res.json();
    state.filtered = extractList(data);
    renderTable();
  } catch (err) {
    showAlert(`No se pudo completar la búsqueda en ${SEARCH_URL}: ${err.message}`);
  }
}

function getDisplayColumns(items) {
  const defaultCols = [
    "id",
    "documento",
    "nombres",
    "apellidos",
    "correo",
    "telefono",
    "fechaNacimiento",
    "ciudad",
    "estado",
  ];
  if (!items.length) return defaultCols;

  const keys = new Set();
  items.forEach((item) => {
    Object.keys(item).forEach((k) => {
      if (k !== "__v") keys.add(k);
    });
  });

  const ordered = defaultCols.filter((c) => keys.has(c));
  keys.forEach((k) => {
    if (!ordered.includes(k)) ordered.push(k);
  });
  return ordered;
}

function renderTable() {
  els.totalCount.textContent = state.filtered.length;

  if (state.filtered.length === 0) {
    els.table.classList.add("hidden");
    els.emptyState.classList.remove("hidden");
    return;
  }

  els.emptyState.classList.add("hidden");
  els.table.classList.remove("hidden");

  const columns = getDisplayColumns(state.filtered);

  els.tableHead.innerHTML = `
    <tr>
      ${columns.map((col) => `<th>${escapeHtml(col)}</th>`).join("")}
      <th>Acciones</th>
    </tr>
  `;

  els.tableBody.innerHTML = state.filtered
    .map((item) => {
      const id = getRecordId(item);
      const cells = columns
        .map((col) => {
          const val = col === "fechaNacimiento" ? formatDateCO(item[col]) : item[col];
          return `<td>${escapeHtml(val ?? "")}</td>`;
        })
        .join("");

      return `
        <tr>
          ${cells}
          <td>
            <div class="actions-cell">
              <button class="btn btn-secondary btn-sm" data-action="edit" data-id="${escapeHtml(id)}">
                Editar
              </button>
              <button class="btn btn-danger btn-sm" data-action="delete" data-id="${escapeHtml(id)}">
                Eliminar
              </button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

function openModal(item = null) {
  state.editingId = item ? getRecordId(item) : null;
  els.modalTitle.textContent = item ? "Editar Aprendiz" : "Nuevo Aprendiz";

  els.fields.id.value = state.editingId ?? "";
  els.fields.documento.value = item?.documento ?? "";
  els.fields.nombres.value = item?.nombres ?? "";
  els.fields.apellidos.value = item?.apellidos ?? "";
  els.fields.correo.value = item?.correo ?? "";
  els.fields.telefono.value = item?.telefono ?? "";
  els.fields.fechaNacimiento.value = item?.fechaNacimiento ?? "";
  els.fields.ciudad.value = item?.ciudad ?? "";
  els.fields.estado.value = item?.estado ?? "Activo";

  els.modalBackdrop.classList.remove("hidden");
  els.modalBackdrop.setAttribute("aria-hidden", "false");
  els.fields.documento.focus();
}

function closeModal() {
  els.modalBackdrop.classList.add("hidden");
  els.modalBackdrop.setAttribute("aria-hidden", "true");
  els.form.reset();
  state.editingId = null;
}

async function saveAprendiz(event) {
  event.preventDefault();
  hideAlert();

  const payload = {
    documento: els.fields.documento.value.trim(),
    nombres: els.fields.nombres.value.trim(),
    apellidos: els.fields.apellidos.value.trim(),
    correo: els.fields.correo.value.trim(),
    telefono: els.fields.telefono.value.trim(),
    fechaNacimiento: els.fields.fechaNacimiento.value,
    ciudad: els.fields.ciudad.value.trim(),
    estado: els.fields.estado.value,
  };

  const isEdit = Boolean(state.editingId);
  const url = isEdit
    ? `${API_URL}/${encodeURIComponent(state.editingId)}`
    : API_URL;
  const method = isEdit ? "PUT" : "POST";

  els.btnSave.disabled = true;
  els.btnSave.textContent = "Guardando...";

  try {
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(errText || `Error HTTP ${res.status}`);
    }

    closeModal();
    showAlert(
      isEdit ? "Aprendiz actualizado correctamente." : "Aprendiz creado correctamente.",
      "success"
    );
    await fetchAprendices();
  } catch (err) {
    showAlert(`No se pudo guardar el aprendiz: ${err.message}`);
  } finally {
    els.btnSave.disabled = false;
    els.btnSave.textContent = "Guardar";
  }
}

async function deleteAprendiz(id) {
  if (!confirm("¿Estás seguro de que deseas eliminar este aprendiz?")) return;
  hideAlert();

  try {
    const res = await fetch(`${API_URL}/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(errText || `Error HTTP ${res.status}`);
    }

    showAlert("Aprendiz eliminado correctamente.", "success");
    await fetchAprendices();
  } catch (err) {
    showAlert(`No se pudo eliminar el aprendiz: ${err.message}`);
  }
}

// Event Listeners
els.btnRefresh.addEventListener("click", fetchAprendices);
els.btnNew.addEventListener("click", () => openModal());
els.btnCloseModal.addEventListener("click", closeModal);
els.btnCancel.addEventListener("click", closeModal);
els.modalBackdrop.addEventListener("click", (e) => {
  if (e.target === els.modalBackdrop) closeModal();
});
els.searchInput.addEventListener("input", applyFilter);
els.form.addEventListener("submit", saveAprendiz);

els.tableBody.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;

  const { action, id } = btn.dataset;
  if (action === "edit") {
    const item = state.aprendices.find((a) => String(getRecordId(a)) === String(id));
    if (item) openModal(item);
  } else if (action === "delete") {
    deleteAprendiz(id);
  }
});

// Inicializar
fetchAprendices();
