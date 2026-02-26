import { useEffect, useMemo, useState } from "react";
import type { Product, ProductRequest } from "../types/ProductTypes";
import type { RawMaterial } from "../types/RawMaterialTypes";
import type { RecipeItem, RecipeCreateRequest } from "../types/RecipeTypes";

import {
  listProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../api/productsApi";
import { listRawMaterials } from "../api/rawMaterialsApi";
import {
  listRecipesByProduct,
  createRecipe,
  deleteRecipe,
} from "../api/recipesApi";

function toNumber(value: string): number {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

export function ProductsPage() {
  const [items, setItems] = useState<Product[]>([]);
  const [rawMaterials, setRawMaterials] = useState<RawMaterial[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [recipes, setRecipes] = useState<RecipeItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Product form
  const [form, setForm] = useState<ProductRequest>({
    code: "",
    name: "",
    price: 0,
  });
  const isEditing = useMemo(() => !!selectedProduct, [selectedProduct]);

  // Recipe form
  const [recipeForm, setRecipeForm] = useState<{
    rawMaterialId: number;
    quantityRequired: number;
  }>({
    rawMaterialId: 0,
    quantityRequired: 1,
  });

  async function load() {
    setLoading(true);
    setErrorMsg(null);
    try {
      const [p, rms] = await Promise.all([listProducts(), listRawMaterials()]);
      setItems(p);
      setRawMaterials(rms);
    } catch (e: any) {
      setErrorMsg(e?.response?.data?.message ?? "Error loading products");
    } finally {
      setLoading(false);
    }
  }

  async function loadRecipes(productId: number) {
    try {
      const res = await listRecipesByProduct(productId);
      setRecipes(res);
    } catch (e: any) {
      setErrorMsg(e?.response?.data?.message ?? "Error loading recipes");
    }
  }

  useEffect(() => {
    load();
  }, []);

  function startCreate() {
    setSelectedProduct(null);
    setForm({ code: "", name: "", price: 0 });
    setRecipes([]);
  }

  function startEdit(p: Product) {
    setSelectedProduct(p);
    setForm({ code: p.code, name: p.name, price: p.price });
    loadRecipes(p.id);
  }

  async function submitProduct(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    try {
      if (isEditing && selectedProduct) {
        await updateProduct(selectedProduct.id, form);
      } else {
        await createProduct(form);
      }
      await load();
      startCreate();
    } catch (e: any) {
      setErrorMsg(e?.response?.data?.message ?? "Error saving product");
    }
  }

  async function removeProduct(p: Product) {
    const ok = confirm(`Delete product "${p.name}"?`);
    if (!ok) return;

    setErrorMsg(null);
    try {
      await deleteProduct(p.id);
      await load();
      if (selectedProduct?.id === p.id) startCreate();
    } catch (e: any) {
      setErrorMsg(e?.response?.data?.message ?? "Error deleting product");
    }
  }

  async function submitRecipe(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedProduct) return;

    setErrorMsg(null);

    const payload: RecipeCreateRequest = {
      productId: selectedProduct.id,
      rawMaterialId: recipeForm.rawMaterialId,
      quantityRequired: recipeForm.quantityRequired,
    };

    try {
      await createRecipe(payload);
      await loadRecipes(selectedProduct.id);
    } catch (e: any) {
      setErrorMsg(e?.response?.data?.message ?? "Error creating recipe item");
    }
  }

  async function removeRecipe(recipeId: number) {
    const ok = confirm("Delete this recipe item?");
    if (!ok) return;

    setErrorMsg(null);
    try {
      await deleteRecipe(recipeId);
      if (selectedProduct) await loadRecipes(selectedProduct.id);
    } catch (e: any) {
      setErrorMsg(e?.response?.data?.message ?? "Error deleting recipe item");
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Products</h1>
          <p className="text-sm text-gray-600">
            CRUD + Raw Materials association (Recipe Items).
          </p>
        </div>

        <button
          onClick={startCreate}
          className="px-4 py-2 rounded bg-gray-900 text-white hover:bg-black"
        >
          New Product
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {errorMsg && (
        <div className="p-3 rounded bg-red-100 text-red-800 text-sm">
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* List */}
        <div className="bg-white border rounded">
          <div className="p-3 border-b font-semibold">Product List</div>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-3 text-sm font-semibold">Code</th>
                  <th className="text-left p-3 text-sm font-semibold">Name</th>
                  <th className="text-left p-3 text-sm font-semibold">Price</th>
                  <th className="text-right p-3 text-sm font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {items.map((p) => (
                  <tr key={p.id} className="border-t">
                    <td className="p-3">{p.code}</td>
                    <td className="p-3">{p.name}</td>
                    <td className="p-3">
                      {new Intl.NumberFormat("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      }).format(p.price)}
                    </td>
                    <td className="p-3 text-right space-x-2">
                      <button
                        onClick={() => startEdit(p)}
                        className="px-3 py-1 rounded border hover:bg-gray-100"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => removeProduct(p)}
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
                      No products found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Form + Association */}
        <div className="space-y-4">
          <div className="bg-white border rounded">
            <div className="p-3 border-b font-semibold">
              {isEditing
                ? `Edit Product (ID ${selectedProduct?.id})`
                : "Create Product"}
            </div>

            <form onSubmit={submitProduct} className="p-4 space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="text-sm font-medium">Code</label>
                  <input
                    className="mt-1 w-full border rounded px-3 py-2"
                    value={form.code}
                    onChange={(e) =>
                      setForm((s) => ({ ...s, code: e.target.value }))
                    }
                    placeholder="P001"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="text-sm font-medium">Name</label>
                  <input
                    className="mt-1 w-full border rounded px-3 py-2"
                    value={form.name}
                    onChange={(e) =>
                      setForm((s) => ({ ...s, name: e.target.value }))
                    }
                    placeholder="Desk"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Price</label>
                  <input
                    type="number"
                    step="0.01"
                    className="mt-1 w-full border rounded px-3 py-2"
                    value={form.price}
                    onChange={(e) =>
                      setForm((s) => ({
                        ...s,
                        price: toNumber(e.target.value),
                      }))
                    }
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

          {/* Association: only when editing */}
          <div
            className={`bg-white border rounded ${!isEditing ? "opacity-60" : ""}`}
          >
            <div className="p-3 border-b font-semibold">
              Recipe Items (Association)
            </div>

            {!isEditing ? (
              <div className="p-4 text-sm text-gray-600">
                Select a product (Edit) to manage raw materials association.
              </div>
            ) : (
              <div className="p-4 space-y-3">
                <form
                  onSubmit={submitRecipe}
                  className="grid grid-cols-1 md:grid-cols-3 gap-3"
                >
                  <div className="md:col-span-2">
                    <label className="text-sm font-medium">Raw Material</label>
                    <select
                      className="mt-1 w-full border rounded px-3 py-2"
                      value={recipeForm.rawMaterialId}
                      onChange={(e) =>
                        setRecipeForm((s) => ({
                          ...s,
                          rawMaterialId: toNumber(e.target.value),
                        }))
                      }
                      required
                    >
                      <option value={0} disabled>
                        Select raw material...
                      </option>
                      {rawMaterials.map((rm) => (
                        <option key={rm.id} value={rm.id}>
                          {rm.code} - {rm.name} (stock: {rm.stockQuantity})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium">
                      Quantity Required
                    </label>
                    <input
                      type="number"
                      min={1}
                      className="mt-1 w-full border rounded px-3 py-2"
                      value={recipeForm.quantityRequired}
                      onChange={(e) =>
                        setRecipeForm((s) => ({
                          ...s,
                          quantityRequired: toNumber(e.target.value),
                        }))
                      }
                      required
                    />
                  </div>

                  <div className="md:col-span-3">
                    <button className="px-4 py-2 rounded bg-gray-900 text-white hover:bg-black">
                      Add Recipe Item
                    </button>
                  </div>
                </form>

                <div className="overflow-x-auto border rounded">
                  <table className="min-w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="text-left p-3 text-sm font-semibold">
                          Raw Material
                        </th>
                        <th className="text-left p-3 text-sm font-semibold">
                          Qty Required
                        </th>
                        <th className="text-right p-3 text-sm font-semibold">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {recipes.map((r) => (
                        <tr key={r.id} className="border-t">
                          <td className="p-3">
                            {r.rawMaterialCode ? (
                              <div>
                                <div className="font-medium">
                                  {r.rawMaterialCode} - {r.rawMaterialName}
                                </div>
                              </div>
                            ) : (
                              <div className="text-sm text-gray-700">
                                RawMaterialId: {r.rawMaterialId}
                              </div>
                            )}
                          </td>
                          <td className="p-3">{r.quantityRequired}</td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => removeRecipe(r.id)}
                              className="px-3 py-1 rounded border border-red-300 text-red-700 hover:bg-red-50"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                      {recipes.length === 0 && (
                        <tr>
                          <td className="p-3 text-sm text-gray-500" colSpan={3}>
                            No recipe items for this product.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="text-xs text-gray-500">
                  Note: Backend enforces UNIQUE(productId, rawMaterialId).
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
