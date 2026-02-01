import { useEffect, useState } from "react";
import { DataTable } from "primereact/datatable";
import type { DataTablePageEvent } from "primereact/datatable";
import { Column } from "primereact/column";
import { Paginator } from "primereact/paginator";
import { getArtworks } from "../api/artworksApi";
import type { Artwork } from "../types/artwork";
import "../styles/ArtworkTable.css";

export default function ArtworkTable() {
    const [rows, setRows] = useState<Artwork[]>([]);
    const [busy, setBusy] = useState(false);
    const [pageIndex, setPageIndex] = useState(0);
    const [total, setTotal] = useState(0);
    const pageSize = 12;
    const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

    useEffect(() => {
        async function loadPage() {
            setBusy(true);
            try {
                const result = await getArtworks(pageIndex + 1);
                setRows(result.data);
                setTotal(result.pagination.total);
            } catch (err) {
                console.error("Failed loading artworks:", err);
            }
            setBusy(false);
        }
        loadPage();
    }, [pageIndex]);

    function handleSelectionChange(selectedOnPage: Artwork[]) {
        const next = new Set(selectedIds);
        rows.forEach((r) => next.delete(r.id));
        selectedOnPage.forEach((r) => next.add(r.id));
        setSelectedIds(next);
    }

    const selectedRows = rows.filter((r) => selectedIds.has(r.id));

    const firstRow = pageIndex * pageSize + 1;
    const lastRow = Math.min((pageIndex + 1) * pageSize, total);

    return (
        <div className="table-wrapper">
            <div className="table-info">
                <span> Selected: <b>{selectedIds.size}</b> </span>
            </div>

            <div className="table-scroll-area">
                <DataTable value={rows} loading={busy} dataKey="id" selectionMode="checkbox" selection={selectedRows} onSelectionChange={(e) => handleSelectionChange(e.value)} >
                    <Column selectionMode="multiple" className="checkbox-col" />
                    <Column field="title" header="Title" style={{ minWidth: "250px" }} />
                    <Column field="place_of_origin" header="Place of Origin" style={{ minWidth: "180px" }} />
                    <Column field="artist_display" header="Artist" style={{ minWidth: "220px" }} />
                    <Column field="inscriptions" header="Inscriptions" style={{ minWidth: "250px" }}  />
                    <Column field="date_start" header="Start Date" style={{ width: "120px" }} />
                    <Column field="date_end" header="End Date" style={{ width: "120px" }} />
                </DataTable>

            </div>

            <div className="fixed-footer">
                <span className="footer-text">
                    Showing {firstRow} to {lastRow} of {total} entries
                </span>

                <Paginator
                    first={pageIndex * pageSize}
                    rows={pageSize}
                    totalRecords={total}
                    onPageChange={(e: DataTablePageEvent) =>
                    setPageIndex(e.page ?? 0)
                    }/>
            </div>
        </div>
    );
}
