import { useEffect, useMemo, useState } from "react";
import type { RawMaterial, RawMaterialRequest } from "../types/RawMaterialTypes";
import { listRawMaterials, createRawMaterial, updateRawMaterial, deleteRawMaterial } from "../api/rawMaterialsApi";

function toNumber(value: string): number {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

export function RawMaterialsPage() {
  const [items, setItems] = useState<RawMaterial[]>([]);
  const [selected, setSelected] = useState<RawMaterial | null>(null);

  const [form, setForm] = useState<RawMaterialRequest>({ code: "", name: "", stockQuantity: 0 });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isEditing = useMemo(() => !!selected, [selected]);

  async function load() {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await listRawMaterials();
      setItems(res);
    } catch (e: any) {
      setErrorMsg(e?.response?.data?.message ?? "Error loading raw materials");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function startCreate() {
    setSelected(null);
    setForm({ code: "", name: "", stockQuantity: 0 });
  }

  function startEdit(rm: RawMaterial) {
    setSelected(rm);
    setForm({ code: rm.code, name: rm.name, stockQuantity: rm.stockQuantity });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    try {
      if (isEditing && selected) {
        await updateRawMaterial(selected.id, form);
      } else {
        await createRawMaterial(form);
      }
      await load();
      startCreate();
    } catch (e: any) {
      setErrorMsg(e?.response?.data?.message ?? "Error saving raw material");
    }
  }

  async function remove(rm: RawMaterial) {
    const ok = confirm(`Delete raw material "${rm.name}"?`);
    if (!ok) return;

    setErrorMsg(null);
    try {
      await deleteRawMaterial(rm.id);
      await load();
      if (selected?.id === rm.id) startCreate();
    } catch (e: any) {
      setErrorMsg(e?.response?.data?.message ?? "Error deleting raw material");
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Raw Materials</h1>
          <p className="text-sm text-gray-600">CRUD for stock control.</p>
        </div>

        <button
          onClick={startCreate}
          className="px-4 py-2 rounded bg-gray-900 text-white hover:bg-black"
        >
          New Raw Material
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {errorMsg && (
        <div className="p-3 rounded bg-red-100 text-red-800 text-sm">{errorMsg}</div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* List */}
        <div className="bg-white border rounded">
          <div className="p-3 border-b font-semibold">Raw Material List</div>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-3 text-sm font-semibold">Code</th>
                  <th className="text-left p-3 text-sm font-semibold">Name</th>
                  <th className="text-left p-3 text-sm font-semibold">Stock</th>
                  <th className="text-right p-3 text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((rm) => (
                  <tr key={rm.id} className="border-t">
                    <td className="p-3">{rm.code}</td>
                    <td className="p-3">{rm.name}</td>
                    <td className="p-3">{rm.stockQuantity}</td>
                    <td className="p-3 text-right space-x-2">
                      <button
                        onClick={() => startEdit(rm)}
                        className="px-3 py-1 rounded border hover:bg-gray-100"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => remove(rm)}
                        className="px-3 py-1 rounded border border-red-300 text-red-700 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {items.length === 0 && (
                  <tr>
                    <td className="p-3 text-sm text-gray-500" colSpan={4}>
                      No raw materials found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white border rounded">
          <div className="p-3 border-b font-semibold">
            {isEditing ? `Edit Raw Material (ID ${selected?.id})` : "Create Raw Material"}
          </div>

          <form onSubmit={submit} className="p-4 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium">Code</label>
                <input
                  className="mt-1 w-full border rounded px-3 py-2"
                  value={form.code}
                  onChange={(e) => setForm((s) => ({ ...s, code: e.target.value }))}
                  placeholder="RM001"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-medium">Stock Quantity</label>
                <input
                  type="number"
                  min={0}
                  className="mt-1 w-full border rounded px-3 py-2"
                  value={form.stockQuantity}
                  onChange={(e) => setForm((s) => ({ ...s, stockQuantity: toNumber(e.target.value) }))}
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-medium">Name</label>
                <input
                  className="mt-1 w-full border rounded px-3 py-2"
                  value={form.name}
                  onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
                  placeholder="Wood"
                  required
                />
              </div>
            </div>

            <div className="flex gap-2">
              <button className="px-4 py-2 rounded bg-gray-900 text-white hover:bg-black">
                {isEditing ? "Update" : "Create"}
              </button>

              {isEditing && (
                <button
                  type="button"
                  onClick={startCreate}
                  className="px-4 py-2 rounded border hover:bg-gray-100"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}