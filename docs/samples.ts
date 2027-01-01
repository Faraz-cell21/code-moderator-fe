// Synthetic snapshot UUIDs. Source bytes and Git diffs match the pinned demo ZIPs.
export const samples = [
  {
    project: "Ledger",
    language: "Python",
    title: "Discount skips the threshold",
    description:
      "The README promises a 5% discount at 10,000 cents. The comparison leaves that invoice at 10,000 cents instead of 9,500.",
    evidence: {
      snapshot_id: "00000000-0000-4000-8000-000000000001",
      commit_sha: "837a338886203377081008aa5bdec27330a9a397",
      path: "pricing.py",
      symbol: "discount",
      line_start: 4,
      line_end: 7,
      content_hash:
        "d7254fbd48c6f1d3a71c04c29da3a3e6ce46b65b9a5f08872b68754c1e3edf2f",
    },
    source: `DISCOUNT_THRESHOLD = 10_000


def discount(cents: int) -> int:
    if cents > DISCOUNT_THRESHOLD:
        return cents * 5 // 100
    return 0
`,
    diff: {
      changed_files: ["pricing.py"],
      diff_sha256:
        "09aff3be4a3deb9c2d50f2f1f2b40f4fdba59540cc9e5f2b230e82c1c52aaf13",
      unified_diff: `diff --git a/pricing.py b/pricing.py
index 5522f51..eb9cffb 100644
--- a/pricing.py
+++ b/pricing.py
@@ -2,6 +2,6 @@ DISCOUNT_THRESHOLD = 10_000
${" "}
${" "}
 def discount(cents: int) -> int:
-    if cents > DISCOUNT_THRESHOLD:
+    if cents >= DISCOUNT_THRESHOLD:
         return cents * 5 // 100
     return 0
`,
    },
  },
  {
    project: "Parcel",
    language: "TypeScript",
    title: "Free shipping starts one cent late",
    description:
      "The README promises free shipping at 5,000 cents. The comparison still adds a 500-cent fee to that order.",
    evidence: {
      snapshot_id: "00000000-0000-4000-8000-000000000002",
      commit_sha: "6c9899935ce5cc7980f46c2dbb09aa69f792cca4",
      path: "shipping.ts",
      symbol: "shippingFee",
      line_start: 3,
      line_end: 5,
      content_hash:
        "efcb4526d021b8a8897ddc86b9060827258b1bcd88c651ceae5a6fbb3a888af6",
    },
    source: `const FREE_SHIPPING = 5_000;

export function shippingFee(cents: number): number {
  return cents > FREE_SHIPPING ? 0 : 500;
}
`,
    diff: {
      changed_files: ["shipping.ts"],
      diff_sha256:
        "3bd9dbfad568d1e3556b0411468c239701edf9f13d25643edca0c18d8d6efb1d",
      unified_diff: `diff --git a/shipping.ts b/shipping.ts
index 4298067..2f605dc 100644
--- a/shipping.ts
+++ b/shipping.ts
@@ -1,5 +1,5 @@
 const FREE_SHIPPING = 5_000;
${" "}
 export function shippingFee(cents: number): number {
-  return cents > FREE_SHIPPING ? 0 : 500;
+  return cents >= FREE_SHIPPING ? 0 : 500;
 }
`,
    },
  },
];
