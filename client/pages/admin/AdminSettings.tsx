import { useState } from "react";
import { RotateCcw, Download, Upload, Store, Phone, MapPin, Check, AlertCircle } from "lucide-react";
import { useCatalogue } from "@/context/CatalogueContext";
import { CatalogueBackupSchema } from "@/lib/security";

export default function AdminSettings() {
  const { products, resetToDefault } = useCatalogue();
  const [resetSuccess, setResetSuccess] = useState(false);
  const [importMessage, setImportMessage] = useState<string | null>(null);

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset all catalogue products back to initial defaults? Custom added items will be replaced.")) {
      resetToDefault();
      setResetSuccess(true);
      setTimeout(() => setResetSuccess(false), 4000);
    }
  };

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(products, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `sasya_catalogue_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        const parseResult = CatalogueBackupSchema.safeParse(json);
        
        if (parseResult.success && parseResult.data.length > 0) {
          localStorage.setItem("sasya_catalogue_products_v1", JSON.stringify(parseResult.data));
          window.location.reload();
        } else {
          setImportMessage("Invalid backup file format. Products schema validation failed.");
        }
      } catch (err) {
        setImportMessage("Failed to parse JSON file. Ensure the file contains valid JSON.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Admin Settings & Data
        </h1>
        <p className="mt-1 text-sm text-ink/60">
          Manage catalogue data persistence, backups, export/import and store settings.
        </p>
      </div>

      {resetSuccess && (
        <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-bold text-emerald-800">
          <Check size={18} />
          Catalogue successfully reset to original product list with updated fertilizer images!
        </div>
      )}

      {importMessage && (
        <div className="flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-xs font-bold text-red-800">
          <AlertCircle size={18} />
          {importMessage}
        </div>
      )}

      {/* Catalogue Data Management */}
      <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-card space-y-6">
        <div>
          <h2 className="font-display text-lg font-bold text-ink">Catalogue Data Management</h2>
          <p className="text-xs text-ink/60">
            Export a backup of your catalogue or restore original factory defaults anytime.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {/* Export JSON */}
          <div className="rounded-2xl border border-primary/15 bg-cream/50 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-moss">
                <Download size={16} /> Backup Catalogue
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-ink">Export Catalogue JSON</h3>
              <p className="mt-1 text-xs text-ink/60">
                Download a JSON file containing all {products.length} products, variants, prices and offer tags.
              </p>
            </div>
            <button
              type="button"
              onClick={handleExport}
              className="mt-5 inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-primary px-5 text-xs font-bold text-cream hover:bg-deep transition shadow-xs"
            >
              <Download size={14} /> Download Backup (.json)
            </button>
          </div>

          {/* Import JSON */}
          <div className="rounded-2xl border border-primary/15 bg-cream/50 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-moss">
                <Upload size={16} /> Restore from File
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-ink">Import Catalogue JSON</h3>
              <p className="mt-1 text-xs text-ink/60">
                Upload a previously exported JSON backup to replace the current inventory.
              </p>
            </div>
            <label className="mt-5 inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-full border border-primary/25 bg-white px-5 text-xs font-bold text-primary hover:bg-sage/20 transition shadow-xs">
              <Upload size={14} /> Choose JSON File
              <input type="file" accept=".json" onChange={handleImportFile} className="hidden" />
            </label>
          </div>
        </div>

        {/* Reset Defaults */}
        <div className="border-t border-primary/10 pt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-red-800">Reset to Defaults</h3>
            <p className="text-xs text-ink/60">
              Restore the factory default catalogue items with high-res fertilizer images and pricing.
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-red-200 bg-red-50 px-5 text-xs font-bold text-red-700 hover:bg-red-100 transition shadow-2xs"
          >
            <RotateCcw size={14} /> Reset Catalogue
          </button>
        </div>
      </div>

      {/* Shop Information Reference */}
      <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-card space-y-4">
        <div>
          <h2 className="font-display text-lg font-bold text-ink">Store Reference & Contact</h2>
          <p className="text-xs text-ink/60">
            This contact information is used across the public website and for direct WhatsApp enquiry triggers.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-cream/70 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-moss">
              <Phone size={15} /> Store Phone / WhatsApp
            </div>
            <p className="mt-2 font-display text-lg font-bold text-ink">82965 99392</p>
            <p className="text-[11px] text-ink/50">Used for "Call now" buttons and WhatsApp catalogue enquiries.</p>
          </div>

          <div className="rounded-2xl bg-cream/70 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-clay">
              <MapPin size={15} /> Physical Location
            </div>
            <p className="mt-1 text-xs font-medium text-ink leading-5">
              67, Ground Floor, Kanaka Complex, Kabir Mutt Road, Near Ganesh Bavana, Hanumantha Nagar, Bangalore - 560 019.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
