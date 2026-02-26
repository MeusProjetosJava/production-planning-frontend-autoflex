import { useEffect, useState } from "react";
import { getProductionPlan } from "../api/productionApi";
import type { ProductionResponse } from "../types/ProductionTypes";

export function ProductionPlanningPage() {
  const [data, setData] = useState<ProductionResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await getProductionPlan();
      setData(res);
    } catch (e: any) {
      setErrorMsg(
        e?.response?.data?.message ?? "Error fetching production plan",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Production Plan</h1>
          <p className="text-sm text-gray-600">
            Products are prioritized by unit price (DESC). Stock is virtual
            (simulation).
          </p>
        </div>

        <button
          onClick={load}
          className="px-4 py-2 rounded bg-gray-900 text-white hover:bg-black"
        >
          Refresh
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {errorMsg && (
        <div className="p-3 rounded bg-red-100 text-red-800 text-sm">
          {errorMsg}
        </div>
      )}

      {data && (
        <>
          <div className="p-4 rounded bg-green-100">
            <div className="text-sm font-semibold">Total Potential Revenue</div>
            <div className="text-2xl font-bold">
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(data.overallTotalValue)}
            </div>
          </div>

          <div className="overflow-x-auto bg-white rounded border">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-3 text-sm font-semibold">
                    Product
                  </th>
                  <th className="text-left p-3 text-sm font-semibold">
                    Unit Price
                  </th>
                  <th className="text-center p-3 text-sm font-semibold">
                    Quantity
                  </th>
                  <th className="text-left p-3 text-sm font-semibold">
                    Total Value
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((item) => (
                  <tr
                    key={item.productId}
                    className={`border-t ${item.quantityToProduce === 0 ? "bg-gray-100 text-gray-500" : ""}`}
                  >
                    <td className="p-3">
                      <div className="font-medium">{item.productName}</div>
                      <div className="text-xs text-gray-500">
                        {item.productCode}
                      </div>
                    </td>
                    <td className="p-3">
                      {new Intl.NumberFormat("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      }).format(item.unitPrice)}
                    </td>
                    <td className="p-3 text-center font-semibold">
                      {item.quantityToProduce}
                    </td>
                    <td className="p-3">
                      {new Intl.NumberFormat("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      }).format(item.totalValue)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
