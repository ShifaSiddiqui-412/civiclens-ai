
"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import {
  ArrowLeft,
  Camera,
  MapPin,
  Upload,
  X,
  FileText,
} from "lucide-react";


const karachiLocations = [
  "Airport",
  "Al-Hilal Society",
  "Bahadurabad",
  "Baldia Town",
  "Buffer Zone",
  "Clifton",
  "Civil Lines",
  "DHA Phase 1",
  "DHA Phase 2",
  "DHA Phase 5",
  "DHA Phase 6",
  "DHA Phase 7",
  "DHA Phase 8",
  "Defence View",
  "Federal B Area",
  "Gulistan-e-Jauhar",
  "Gulshan-e-Iqbal",
  "Gulshan-e-Maymar",
  "Garden East",
  "Garden West",
  "Gulberg",
  "Hawksbay",
  "Johar Town",
  "Jamshed Road",
  "KDA Scheme 1",
  "Korangi",
  "Landhi",
  "Liaquatabad",
  "Lyari",
  "Malir",
  "Model Colony",
  "Nazimabad",
  "North Karachi",
  "North Nazimabad",
  "Orangi Town",
  "Old Clifton",
  "PECHS",
  "Paposh Nagar",
  "Qaidabad",
  "Saddar",
  "Scheme 33",
  "Shah Faisal Colony",
  "Shahrah-e-Faisal",
  "Shershah",
  "Surjani Town",
  "Tariq Road",
  "Tipu Sultan Road",
  "University Road",
  "West Wharf",
  "Zamzama"
];


export default function ReportPage() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const [location, setLocation] = useState("");
  const [showLocations, setShowLocations] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const [aiResult, setAiResult] = useState<{
    category: string;
    priority: string;
    summary: string;
  } | null>(null);

  const [isClassifying, setIsClassifying] = useState(false);

  const [duplicateResult, setDuplicateResult] = useState<{
    isDuplicate: boolean;
    duplicateOf: string | null;
    reason: string;
  } | null>(null);

  const [isCheckingDuplicate, setIsCheckingDuplicate] = useState(false);

  const filteredLocations = karachiLocations.filter((item) =>
    item.toLowerCase().includes(location.toLowerCase())
  );

  async function classifyIssue() {
    const descriptionInput = document.querySelector(
      'textarea[name="description"]'
    ) as HTMLTextAreaElement | null;

    const description = descriptionInput?.value.trim();

    if (!description) {
      alert("Please enter an issue description first.");
      return;
    }

    setIsClassifying(true);
    setAiResult(null);

    try {
      const response = await fetch("/api/classify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ description }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI classification failed.");
      }

      setAiResult(data);

    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setIsClassifying(false);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setIsSubmitting(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const form = e.currentTarget;
      const formData = new FormData(form);

      const category = formData.get("category") as string;
      const description = formData.get("description") as string;

      setIsCheckingDuplicate(true);
      setDuplicateResult(null);

      const duplicateResponse = await fetch("/api/duplicates", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          description,
          location,
        }),
      });

      const duplicateData = await duplicateResponse.json();

      if (!duplicateResponse.ok) {
        throw new Error(
          duplicateData.error || "Duplicate checking failed."
        );
      }

      setDuplicateResult(duplicateData);
      setIsCheckingDuplicate(false);

      let imageUrl = null;

      if (image) {
        const fileName = `${Date.now()}-${image.name.replace(/[^a-zA-Z0-9.-]/g, "-")}`;

        const { data: uploadData, error: uploadError } = await supabase.storage
          .from("civic-reports")
          .upload(fileName, image);

        if (uploadError) throw uploadError;

        imageUrl = uploadData.path;
      }

      const { error: insertError } = await supabase
        .from("reports")
        .insert({
          category,
          description,
          location,
          image_url: imageUrl,
          ai_category: aiResult?.category || null,
          ai_priority: aiResult?.priority || null,
          ai_summary: aiResult?.summary || null,

          is_duplicate: duplicateData?.isDuplicate || false,
          duplicate_of: duplicateData?.duplicateOf || null,
        });

      if (insertError) throw insertError;

      setSuccessMessage("Your civic report has been submitted successfully!");

      form.reset();
      setLocation("");
      setShowLocations(false);
      removeImage();


    } catch (error) {
      console.error("Report submission error:", JSON.stringify(error, Object.getOwnPropertyNames(error)));

      setErrorMessage(
        error instanceof Error
          ? error.message
          : JSON.stringify(error)
      );
    } finally {
      setIsSubmitting(false);
      setIsCheckingDuplicate(false);
    }

  }

  function handleImage(file: File | undefined) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be smaller than 5 MB.");
      return;
    }

    if (preview) URL.revokeObjectURL(preview);

    setImage(file);
    setPreview(URL.createObjectURL(file));
  }

  function removeImage() {
    if (preview) URL.revokeObjectURL(preview);
    setImage(null);
    setPreview(null);
  }

  return (
    <main className="min-h-screen bg-[#F6F4EC] text-[#292D29]">

      {/* Navbar */}
      <nav className="border-b border-[#193D32]/15">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-serif text-2xl font-bold text-[#193D32]">
            civic<span className="font-normal">lens.</span>
          </Link>

          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-[#193D32] hover:text-[#C66B45]"
          >
            <ArrowLeft size={17} />
            Back to home
          </Link>
        </div>
      </nav>

      {/* Page heading */}
      <section className="mx-auto max-w-3xl px-6 pb-8 pt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C66B45]">
          Make your community heard
        </p>

        <h1 className="mt-5 font-serif text-4xl leading-tight text-[#193D32] md:text-5xl">
          Report a civic issue.
        </h1>

        <p className="mt-5 max-w-xl text-sm leading-7 text-[#77796F]">
          Notice something that needs attention in your neighbourhood?
          Share the details and help make community problems visible.
        </p>
      </section>

      {/* Form */}
      <section className="mx-auto max-w-3xl px-6 pb-24">

        <form
          onSubmit={handleSubmit}
          className="border border-[#193D32]/15 bg-white/50 p-6 md:p-10"
        >

          {/* Category */}
          <div>
            <label className="mb-3 block text-sm font-semibold text-[#193D32]">
              What type of issue are you reporting?
              <span className="text-[#C66B45]"> *</span>
            </label>

            <select
              required
              defaultValue=""
              name="category"
              className="w-full border border-[#193D32]/20 bg-[#F6F4EC] px-4 py-4 text-sm outline-none focus:border-[#193D32]"
            >
              <option value="" disabled>Select an issue category</option>
              <option value="road">Road damage / Potholes</option>
              <option value="waste">Waste management</option>
              <option value="lighting">Street lighting</option>
              <option value="water">Water leakage</option>
              <option value="drainage">Drainage / Sewage</option>
              <option value="other">Other civic issue</option>
            </select>
          </div>

          {/* Description */}
          <div className="mt-8">
            <label className="mb-3 block text-sm font-semibold text-[#193D32]">
              Describe the problem
              <span className="text-[#C66B45]"> *</span>
            </label>

            <textarea
              required
              name="description"
              rows={5}
              minLength={10}
              maxLength={1000}
              placeholder="Tell us what happened, where you noticed it and how it affects the community..."
              className="w-full resize-y border border-[#193D32]/20 bg-[#F6F4EC] px-4 py-4 text-sm leading-7 outline-none placeholder:text-[#99998F] focus:border-[#193D32]"
            />

            <button
              type="button"
              onClick={classifyIssue}
              disabled={isClassifying}
              className="mt-3 bg-[#193D32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#C66B45] disabled:opacity-60"
            >
              {isClassifying ? "Analysing with AI..." : "Analyse Issue with AI"}
            </button>

            {aiResult && (
              <div className="mt-5 border border-[#193D32]/20 bg-white p-5">
                <p className="text-sm font-semibold text-[#193D32]">
                  AI Analysis Result
                </p>

                <div className="mt-4 space-y-3 text-sm">
                  <p>
                    <strong>Suggested Category:</strong>{" "}
                    {aiResult.category}
                  </p>

                  <p>
                    <strong>Priority:</strong>{" "}
                    {aiResult.priority.toUpperCase()}
                  </p>

                  <p>
                    <strong>Summary:</strong>{" "}
                    {aiResult.summary}
                  </p>
                </div>
              </div>
            )}

            <p className="mt-2 text-xs text-[#99998F]">
              Please provide clear and accurate information.
            </p>
          </div>

          {/* Location */}
          <div className="mt-8">
            <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#193D32]">
              <MapPin size={17} />
              Where is the issue located?
              <span className="text-[#C66B45]"> *</span>
            </label>

            <input
              required
              name="location"
              type="text"
              value={location}
              onChange={(e) => {
                const value = e.target.value;
                setLocation(value);
                setShowLocations(value.trim().length > 0);
              }}
              onFocus={() => setShowLocations(true)}
              placeholder="e.g. Gulshan-e-Iqbal, Block 13, Karachi"
              className="w-full border border-[#193D32]/20 bg-[#F6F4EC] px-4 py-4 text-sm outline-none placeholder:text-[#99998F] focus:border-[#193D32]"
            />
          </div>

          {showLocations && location.trim() !== "" && (
            <div className="mt-2 border border-[#193D32]/20 bg-white shadow-sm">
              {filteredLocations.length > 0 ? (
                filteredLocations.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setLocation(`${item}, Karachi`);
                      setShowLocations(false);
                    }}
                    className="block w-full px-4 py-3 text-left text-sm text-[#193D32] transition hover:bg-[#F6F4EC]"
                  >
                    {item}, Karachi
                  </button>
                ))
              ) : (
                <p className="px-4 py-3 text-sm text-[#99998F]">
                  No matching Karachi area found.
                </p>
              )}
            </div>
          )}

          {/* Image upload */}
          <div className="mt-8">
            <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#193D32]">
              <Camera size={17} />
              Add a photograph
              <span className="text-xs font-normal text-[#99998F]">
                (Optional)
              </span>
            </label>

            {!preview ? (
              <label className="flex cursor-pointer flex-col items-center justify-center border border-dashed border-[#193D32]/30 bg-[#F6F4EC] px-5 py-12 text-center transition hover:border-[#C66B45]">
                <Upload size={28} className="text-[#C66B45]" />

                <span className="mt-4 text-sm font-semibold text-[#193D32]">
                  Choose a photograph
                </span>

                <span className="mt-2 text-xs text-[#99998F]">
                  PNG, JPG or WEBP · Maximum 5 MB
                </span>

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={(e) => handleImage(e.target.files?.[0])}
                />
              </label>
            ) : (
              <div className="relative border border-[#193D32]/20 p-3">
                <img
                  src={preview}
                  alt="Selected civic issue"
                  className="max-h-72 w-full object-cover"
                />

                <div className="mt-3 flex items-center justify-between gap-3">
                  <p className="truncate text-xs text-[#77796F]">
                    {image?.name}
                  </p>

                  <button
                    type="button"
                    onClick={removeImage}
                    className="flex items-center gap-1 text-xs text-[#C66B45]"
                  >
                    <X size={15} /> Remove
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Information */}
          <div className="mt-9 flex gap-3 border-l-2 border-[#C66B45] bg-[#E9E9DF] p-4">
            <FileText size={19} className="shrink-0 text-[#193D32]" />
            <p className="text-xs leading-6 text-[#64685F]">
              Please submit genuine civic concerns. Avoid including
              private or sensitive personal information in your report.
            </p>
          </div>

          {/* Success Message */}
          {successMessage && (
            <p className="mt-5 border border-green-700/20 bg-green-50 px-4 py-3 text-sm text-green-800">
              {successMessage}
            </p>
          )}

          {/* Error Message */}
          {errorMessage && (
            <p className="mt-5 border border-red-700/20 bg-red-50 px-4 py-3 text-sm text-red-800">
              {errorMessage}
            </p>
          )}

          {/* Submit */}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-9 flex w-full items-center justify-center gap-3 bg-[#193D32] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#C66B45] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Submitting..." : "Submit your report"}
            <ArrowLeft size={17} className="rotate-180" />
          </button>


          <p className="mt-4 text-center text-xs text-[#99998F]">
            Your report will be processed through CivicLens AI.
          </p>

        </form>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#193D32]/15 px-6 py-7">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3">
          <p className="font-serif text-xl text-[#193D32]">civiclens.</p>
          <p className="text-xs text-[#77796F]">
            Better information. Better communities.
          </p>
        </div>
      </footer>

    </main>
  );
}
